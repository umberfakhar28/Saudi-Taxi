/**
 * The invoice / quotation as an image: the same pages as the PDF, drawn on a
 * canvas.
 *
 * Text is drawn from the glyph outlines of the same font files the PDF
 * embeds (lib/invoiceText.ts), with the same features and the same advance
 * widths, rather than handed to the browser's text engine. So the image is
 * the PDF, pixel for pixel in layout: same wrapping, same tabular figures,
 * same Arabic shaping — and it does not depend on which web fonts the admin
 * page happens to have loaded.
 *
 * Loaded on demand (lib/invoicePng.ts), so fontkit stays out of the admin
 * pages' first load.
 */
import { BRAND_GOLD, BRAND_IVORY, PIN_DOT, PIN_PATH, WAVE_PATHS } from './brandMark';
import { exportDocument, type InvoiceDocument, type InvoiceExportData } from './invoiceDocument';
import { buildBlocks, drawPage, paginate, PAGE_H, PAGE_W, type Align, type Surface } from './invoiceLayout';
import { glyphsOf, loadFontBook, runsFor, runWidth, type FontBook, type TextStyle } from './invoiceText';

/** Pixels per point: 4 → a 2381 × 3368 px A4 page, sharp on any phone. */
const SCALE = 4;
/** Grey gap between pages when a long document has more than one. */
const PAGE_GAP = 16;

class CanvasSurface implements Surface {
    private paths = new Map<string, Path2D>();
    constructor(private ctx: CanvasRenderingContext2D, private book: FontBook) {}

    text(value: string, x: number, y: number, style: TextStyle, align: Align = 'left') {
        if (!value) return;
        const runs = runsFor(String(value), this.book, style);
        const widths = runs.map((r) => runWidth(this.book, r, style.size));
        const total = widths.reduce((a, b) => a + b, 0);
        let cx = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
        const c = this.ctx;
        c.fillStyle = style.color;
        runs.forEach((r, i) => {
            const font = this.book.fk[r.key];
            const k = style.size / font.unitsPerEm;
            let gx = cx;
            for (const g of glyphsOf(this.book, r)) {
                const id = `${r.key}:${g.id}`;
                let p = this.paths.get(id);
                if (!p) { p = new Path2D(g.path.toSVG()); this.paths.set(id, p); }
                c.save();
                c.translate(gx, y);
                c.scale(k, -k);
                c.fill(p);
                c.restore();
                gx += g.advanceWidth * k;
            }
            cx += widths[i];
        });
    }

    rect(x: number, y: number, w: number, h: number, o: { fill?: string; stroke?: string; lineWidth?: number; radius?: number }) {
        const c = this.ctx;
        c.beginPath();
        const r = Math.max(0, Math.min(o.radius ?? 0, w / 2, h / 2));
        if (r && typeof c.roundRect === 'function') c.roundRect(x, y, w, h, r);
        else c.rect(x, y, w, h);
        if (o.fill) { c.fillStyle = o.fill; c.fill(); }
        if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.lineWidth ?? 1; c.stroke(); }
    }

    line(x1: number, y1: number, x2: number, y2: number, color: string, width: number) {
        const c = this.ctx;
        c.beginPath();
        c.moveTo(x1, y1);
        c.lineTo(x2, y2);
        c.strokeStyle = color;
        c.lineWidth = width;
        c.stroke();
    }

    circle(cx: number, cy: number, r: number, color: string) {
        const c = this.ctx;
        c.beginPath();
        c.arc(cx, cy, r, 0, Math.PI * 2);
        c.fillStyle = color;
        c.fill();
    }

    logo(x: number, y: number, size: number) {
        const c = this.ctx;
        const s = size / 100;
        c.save();
        c.beginPath();
        c.rect(x, y, size, size);
        c.clip();
        c.translate(x, y);
        c.scale(s, s);
        c.fillStyle = BRAND_IVORY;
        for (const wave of WAVE_PATHS) {
            c.globalAlpha = wave.whiteOpacity;
            c.fill(new Path2D(wave.d));
        }
        c.globalAlpha = 1;
        c.restore();
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        c.fillStyle = '#FFFFFF';
        c.fill(new Path2D(PIN_PATH));
        c.beginPath();
        c.arc(PIN_DOT.cx, PIN_DOT.cy, PIN_DOT.r, 0, Math.PI * 2);
        c.fillStyle = BRAND_GOLD;
        c.fill();
        c.restore();
    }
}

/** Every page of the document, stacked on one canvas. */
export async function renderInvoiceCanvas(inv: InvoiceExportData): Promise<{ canvas: HTMLCanvasElement; doc: InvoiceDocument; pages: number }> {
    const book = await loadFontBook();
    const doc = exportDocument(inv);
    const pages = paginate(buildBlocks(book, doc));
    const height = pages.length * PAGE_H + (pages.length - 1) * PAGE_GAP;

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(PAGE_W * SCALE);
    canvas.height = Math.round(height * SCALE);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is unavailable in this browser.');
    ctx.scale(SCALE, SCALE);
    ctx.fillStyle = '#E5E7EB';
    ctx.fillRect(0, 0, PAGE_W, height);

    const surface = new CanvasSurface(ctx, book);
    pages.forEach((list, i) => {
        ctx.save();
        ctx.translate(0, i * (PAGE_H + PAGE_GAP));
        ctx.beginPath();
        ctx.rect(0, 0, PAGE_W, PAGE_H);
        ctx.clip();
        drawPage(surface, book, doc, list, i, pages.length);
        ctx.restore();
    });
    return { canvas, doc, pages: pages.length };
}
