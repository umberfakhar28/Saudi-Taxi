/**
 * The invoice / quotation PDF as real, selectable text (owner's request,
 * 14 Nov 2026) — not a picture of the page.
 *
 * The layout is not repeated here: lib/invoiceLayout.ts lays the page out
 * once, and this file supplies a Surface that writes PDF (pdf-lib). The PNG
 * (lib/invoicePng.ts) draws the same blocks onto a canvas, from the same font
 * files, so the two exports match.
 *
 * Fonts are embedded (subset) with tabular figures switched on, so the file
 * looks the same wherever it is opened: Inter for text, Manrope for headings
 * and key amounts, Noto Sans Arabic for Arabic. Arabic is shaped (joined
 * letter forms) by fontkit; mixed Arabic/Latin lines are split into runs and
 * ordered in lib/invoiceText.ts.
 *
 * Runs in the browser (fonts fetched from /fonts/pdf/) and in Node (fonts
 * read from disk via the loader argument).
 */
import { PDFDocument, rgb, pushGraphicsState, popGraphicsState, rectangle, clip, endPath, type PDFFont, type PDFPage } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { PIN_DOT, PIN_PATH, WAVE_PATHS, BRAND_GOLD, BRAND_IVORY } from './brandMark';
import { COMPANY_NAME } from './contact';
import { exportDocument, type InvoiceExportData } from './invoiceDocument';
import { buildBlocks, drawPage, paginate, PAGE_H, PAGE_W, type Align, type Surface } from './invoiceLayout';
import {
    FONT_FEATURES, loadFontBook, runsFor, runWidth,
    type FontBook, type FontKey, type FontLoader, type TextStyle,
} from './invoiceText';

export { browserFontLoader, PDF_FONT_FILES, type FontLoader } from './invoiceText';
export { exportDocument, type InvoiceExportData } from './invoiceDocument';

/* ── Colours ──────────────────────────────────────────────────────── */

function parseColor(value: string): { color: ReturnType<typeof rgb>; opacity: number } {
    const v = String(value).trim();
    let m = /^#([0-9a-f]{6})$/i.exec(v);
    if (m) {
        const n = parseInt(m[1], 16);
        return { color: rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255), opacity: 1 };
    }
    m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(v);
    if (m) return { color: rgb(+m[1] / 255, +m[2] / 255, +m[3] / 255), opacity: m[4] === undefined ? 1 : +m[4] };
    return { color: rgb(0, 0, 0), opacity: 1 };
}

function roundRectPath(x: number, y: number, w: number, h: number, r: number): string {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    if (!rr) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
    return `M${x + rr} ${y}H${x + w - rr}A${rr} ${rr} 0 0 1 ${x + w} ${y + rr}V${y + h - rr}A${rr} ${rr} 0 0 1 ${x + w - rr} ${y + h}`
        + `H${x + rr}A${rr} ${rr} 0 0 1 ${x} ${y + h - rr}V${y + rr}A${rr} ${rr} 0 0 1 ${x + rr} ${y}Z`;
}

/* ── A Surface that writes PDF ────────────────────────────────────── */

class PdfSurface implements Surface {
    page: PDFPage | null = null;
    constructor(private book: FontBook, private fonts: Record<FontKey, PDFFont>) {}

    text(value: string, x: number, y: number, style: TextStyle, align: Align = 'left') {
        if (!this.page || !value) return;
        const runs = runsFor(String(value), this.book, style);
        const widths = runs.map((r) => runWidth(this.book, r, style.size));
        const total = widths.reduce((a, b) => a + b, 0);
        let cx = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
        const { color, opacity } = parseColor(style.color);
        runs.forEach((r, i) => {
            this.page!.drawText(r.text, { x: cx, y: PAGE_H - y, size: style.size, font: this.fonts[r.key], color, opacity });
            cx += widths[i];
        });
    }

    rect(x: number, y: number, w: number, h: number, o: { fill?: string; stroke?: string; lineWidth?: number; radius?: number }) {
        if (!this.page) return;
        const d = roundRectPath(x, y, w, h, o.radius ?? 0);
        if (o.fill) {
            const { color, opacity } = parseColor(o.fill);
            this.page.drawSvgPath(d, { x: 0, y: PAGE_H, color, opacity });
        }
        if (o.stroke) {
            const { color, opacity } = parseColor(o.stroke);
            this.page.drawSvgPath(d, { x: 0, y: PAGE_H, borderColor: color, borderOpacity: opacity, borderWidth: o.lineWidth ?? 1 });
        }
    }

    line(x1: number, y1: number, x2: number, y2: number, color: string, width: number) {
        if (!this.page) return;
        const c = parseColor(color);
        this.page.drawLine({ start: { x: x1, y: PAGE_H - y1 }, end: { x: x2, y: PAGE_H - y2 }, thickness: width, color: c.color, opacity: c.opacity });
    }

    circle(cx: number, cy: number, r: number, color: string) {
        if (!this.page) return;
        const c = parseColor(color);
        this.page.drawCircle({ x: cx, y: PAGE_H - cy, size: r, color: c.color, opacity: c.opacity });
    }

    /** The brand mark, drawn as vectors. */
    logo(x: number, y: number, size: number) {
        if (!this.page) return;
        const s = size / 100;
        const at = { x, y: PAGE_H - y, scale: s };
        const ivory = parseColor(BRAND_IVORY).color;
        // The waves overhang the 100×100 mark by 4 units, as in the SVG,
        // whose viewBox crops them; a clip does the same here.
        this.page.pushOperators(pushGraphicsState(), rectangle(x, PAGE_H - y - size, size, size), clip(), endPath());
        for (const wave of WAVE_PATHS) this.page.drawSvgPath(wave.d, { ...at, color: ivory, opacity: wave.whiteOpacity });
        this.page.pushOperators(popGraphicsState());
        this.page.drawSvgPath(PIN_PATH, { ...at, color: rgb(1, 1, 1) });
        this.page.drawCircle({ x: x + PIN_DOT.cx * s, y: PAGE_H - y - PIN_DOT.cy * s, size: PIN_DOT.r * s, color: parseColor(BRAND_GOLD).color });
    }
}

/** Renders the document as PDF bytes. */
export async function renderInvoicePdfBytes(inv: InvoiceExportData, loadFont?: FontLoader): Promise<Uint8Array> {
    const book = await loadFontBook(loadFont);
    const pdf = await PDFDocument.create();
    pdf.registerFontkit(fontkit);
    const fonts = Object.fromEntries(await Promise.all(
        (Object.keys(book.bytes) as FontKey[]).map(async (k) =>
            [k, await pdf.embedFont(book.bytes[k], { subset: true, features: { ...FONT_FEATURES } })] as const),
    )) as Record<FontKey, PDFFont>;

    const doc = exportDocument(inv);
    pdf.setTitle(`${doc.title.charAt(0)}${doc.title.slice(1).toLowerCase()} ${doc.number}`.trim());
    pdf.setAuthor(COMPANY_NAME);
    pdf.setCreator(COMPANY_NAME);
    pdf.setProducer(COMPANY_NAME);
    pdf.setSubject(`${doc.title} for ${doc.billToName}`);

    const surface = new PdfSurface(book, fonts);
    const pages = paginate(buildBlocks(book, doc));
    pages.forEach((list, i) => {
        surface.page = pdf.addPage([PAGE_W, PAGE_H]);
        drawPage(surface, book, doc, list, i, pages.length);
    });
    return pdf.save();
}
