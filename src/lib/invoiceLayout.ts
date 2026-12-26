/**
 * The invoice / quotation page, laid out once for both exports.
 *
 * lib/invoicePdf.ts and lib/invoicePng.ts each supply a Surface (PDF page or
 * canvas) and draw exactly these blocks, so the PDF and the PNG cannot drift
 * apart. WHAT the document says comes from lib/invoiceDocument.ts; this file
 * only decides where it goes.
 *
 * Units are PDF points on an A4 page (595.28 × 841.89), so the type scale is
 * literal. Dec 2026 brief:
 *   · five sizes only: 28 title · 13 headings · 11 body · 9.5 small labels ·
 *     20 key amounts; labels are small uppercase, values medium, totals bold;
 *   · one grid: a 60 / 40 split, used by Bill To, Trip details, the item
 *     table's money columns, the totals and the closing section;
 *   · the closing section sits at the foot of the last page.
 */
import { COMPANY_LOCALITY, COMPANY_NAME, EMAIL, PHONE_DISPLAY } from './contact';
import { INVOICE_BADGE_COLORS, type InvoiceDocument } from './invoiceDocument';
import { measure as measureWith, wrap as wrapWith, type FontBook, type TextStyle } from './invoiceText';

/* ── Page geometry ────────────────────────────────────────────────── */
export const PAGE_W = 595.28;
export const PAGE_H = 841.89;
const M = 40;                          // side margin
const CONTENT = PAGE_W - M * 2;
const SPLIT = M + CONTENT * 0.6;       // the 60 / 40 grid line
const PAD = 16;                        // inner padding of panels
const L_X = M + PAD;                   // left column, inside a panel
const L_W = SPLIT - PAD - L_X;
const R_X = SPLIT + PAD;               // right column, inside a panel
const R_END = PAGE_W - M - PAD;
const R_W = R_END - R_X;
const BOTTOM = PAGE_H - 22;            // lowest ink on a page

/* ── The type scale: five sizes, nothing else ───────────────────────── */
export const TYPE = { title: 28, heading: 13, body: 11, small: 9.5, amount: 20 } as const;
const LH = { heading: 16, body: 14.5, small: 12 } as const;

/* ── Brand palette ────────────────────────────────────────────────── */
const NAVY = '#081827';
const GOLD = '#B8945B';
const GOLD_INK = '#7A5C2E';
const IVORY = '#F5F2EA';
const ACCENT_TINT = '#F6EFE2';
const LINE = '#E4DFD2';
const INK = '#1C2528';
const TEXT = '#3A4447';
const MUTED = '#5A6569';
const FAINT = '#6B7280';
const GREEN = '#15803D';
const RED = '#B91C1C';
const WHITE = '#FFFFFF';
const IVORY_SOFT = 'rgba(245,242,234,0.80)';

/* Named styles, so every element of a kind looks the same. */
const S = {
    title: { face: 'head', size: TYPE.title, color: WHITE },
    heading: { face: 'head', size: TYPE.heading, color: NAVY },
    label: { weight: 600, size: TYPE.small, color: MUTED },
    body: { weight: 400, size: TYPE.body, color: TEXT },
    value: { weight: 500, size: TYPE.body, color: INK },
    strong: { weight: 700, size: TYPE.body, color: INK },
    small: { weight: 400, size: TYPE.small, color: TEXT },
    amount: { face: 'head', size: TYPE.amount, color: GOLD },
} satisfies Record<string, TextStyle>;

const st = (base: TextStyle, over: Partial<TextStyle>): TextStyle => ({ ...base, ...over });

/* ── The drawing surface each exporter provides ───────────────────── */
export type Align = 'left' | 'right' | 'center';
export interface Surface {
    text(value: string, x: number, y: number, style: TextStyle, align?: Align): void;
    rect(x: number, y: number, w: number, h: number, o: { fill?: string; stroke?: string; lineWidth?: number; radius?: number }): void;
    line(x1: number, y1: number, x2: number, y2: number, color: string, width: number): void;
    circle(cx: number, cy: number, r: number, color: string): void;
    /** The brand mark, white on navy, in a size × size square. */
    logo(x: number, y: number, size: number): void;
}

export interface Block {
    h: number;
    /** Space above the block. Dropped at the top of a continuation page. */
    gap: number;
    /** Placed at the foot of its page instead of after the block above. */
    anchorBottom?: boolean;
    draw: (s: Surface, y: number) => void;
}

/* ── Blocks ───────────────────────────────────────────────────────── */

export function buildBlocks(book: FontBook, doc: InvoiceDocument): Block[] {
    const measure = (v: string, s: TextStyle) => measureWith(book, v, s);
    const wrap = (v: string, s: TextStyle, w: number) => wrapWith(book, v, s, w);
    const blocks: Block[] = [];
    const isQuote = doc.isQuote;

    // ── 1. Header band ────────────────────────────────────────────────
    blocks.push({
        h: 74, gap: 0,
        draw: (s, y) => {
            s.rect(0, y, PAGE_W, 71, { fill: NAVY });
            s.rect(0, y + 71, PAGE_W, 3, { fill: GOLD });
            s.text(doc.title, M, y + 46, S.title);
            const nameStyle = st(S.heading, { color: WHITE });
            const logo = 26;
            s.logo(PAGE_W - M - measure(COMPANY_NAME, nameStyle) - 6 - logo, y + 22, logo);
            s.text(COMPANY_NAME, PAGE_W - M, y + 46, nameStyle, 'right');
            s.text(`${COMPANY_LOCALITY}  ·  ${PHONE_DISPLAY}  ·  ${EMAIL}`, PAGE_W - M, y + 60, st(S.small, { color: IVORY_SOFT }), 'right');
        },
    });

    // ── 2. Bill To (60%) | invoice details (40%) ──────────────────────
    // A company invoice's name runs the full width of the panel under
    // BILL TO: up to 125 characters always fit in two lines there at the
    // heading size, which no 60% column could offer. The two columns then
    // start on one shared baseline.
    {
        type Line = { text: string; style: TextStyle; lh: number; before?: number };
        const company = doc.billToCompany;
        const nameStyle = st(S.heading, { color: INK });
        const companyName = company?.name ? wrap(company.name, nameStyle, CONTENT - PAD * 2).slice(0, 2) : [];

        const left: Line[] = [];
        if (company) {
            for (const l of company.lines) {
                wrap(l, S.body, L_W).forEach((t) => left.push({ text: t, style: S.body, lh: LH.body }));
            }
            const contactStyle = st(S.value, { weight: 600 });
            wrap(doc.billToName, contactStyle, L_W).slice(0, 2)
                .forEach((t, i) => left.push({ text: t, style: contactStyle, lh: LH.body, before: i === 0 && left.length ? 6 : 0 }));
        } else {
            wrap(doc.billToName, nameStyle, L_W).slice(0, 2)
                .forEach((t) => left.push({ text: t, style: nameStyle, lh: LH.heading }));
        }
        // Phone and email share a line when they fit; the address follows.
        const [phone, email, ...rest] = doc.billToLines;
        const reach = [phone, email].filter(Boolean).join('  ·  ');
        for (const l of [reach, ...rest].filter(Boolean)) {
            wrap(l, S.body, L_W).slice(0, 3).forEach((t) => left.push({ text: t, style: S.body, lh: LH.body }));
        }

        type Row = { label: string; value: string; style?: TextStyle; pill?: boolean };
        const right: Row[] = [];
        if (doc.number) right.push({ label: isQuote ? 'Quotation No.' : 'Invoice No.', value: doc.number, style: S.strong });
        if (!isQuote) right.push({ label: 'Status', value: doc.badge.label, pill: true });
        for (const c of doc.metaCells) {
            right.push({
                label: c.label === 'Issued' ? 'Date' : c.label,
                value: c.value,
                style: c.strong ? st(S.strong, { color: GOLD_INK }) : S.value,
            });
        }

        const LABEL_Y = 22;
        const nameTop = LABEL_Y + 19;
        const colTop = companyName.length ? nameTop + (companyName.length - 1) * LH.heading + 22 : nameTop;
        let leftEnd = colTop;
        left.forEach((l, i) => { if (i > 0) leftEnd += l.lh + (l.before ?? 0); });
        const ROW = 20;
        const rightEnd = colTop + Math.max(right.length - 1, 0) * ROW;
        const h = Math.max(leftEnd, rightEnd) + 14;
        const dividerTop = companyName.length ? colTop - 14 : 12;

        blocks.push({
            h, gap: 14,
            draw: (s, y) => {
                s.rect(M, y, CONTENT, h, { fill: IVORY, radius: 8 });
                s.line(SPLIT, y + dividerTop, SPLIT, y + h - 12, GOLD, 0.75);
                s.text(isQuote ? 'PREPARED FOR' : 'BILL TO', L_X, y + LABEL_Y, st(S.label, { color: GOLD_INK }));
                s.text(isQuote ? 'QUOTATION DETAILS' : 'INVOICE DETAILS', R_X, y + LABEL_Y, st(S.label, { color: GOLD_INK }));
                companyName.forEach((t, i) => s.text(t, L_X, y + nameTop + i * LH.heading, nameStyle));
                let ly = y + colTop;
                left.forEach((l, i) => {
                    if (i > 0) ly += l.lh + (l.before ?? 0);
                    s.text(l.text, L_X, ly, l.style);
                });
                right.forEach((r, i) => {
                    const ry = y + colTop + i * ROW;
                    s.text(r.label.toUpperCase(), R_X, ry, S.label);
                    if (r.pill) {
                        const colors = INVOICE_BADGE_COLORS[doc.badge.value];
                        const ps = st(S.label, { color: colors.fg });
                        const w = measure(r.value.toUpperCase(), ps) + 14;
                        s.rect(R_END - w, ry - 10.5, w, 14.5, { fill: colors.bg, radius: 7.25 });
                        s.text(r.value.toUpperCase(), R_END - 7, ry, ps, 'right');
                    } else {
                        s.text(r.value, R_END, ry, r.style ?? S.value, 'right');
                    }
                });
            },
        });
    }

    // ── 3. Trip details: PICKUP + its details (60%) | DROP-OFF (40%) ───
    {
        const locStyle = st(S.value, { weight: 600 });
        const IND = 11;            // text indent after the coloured dot
        const LABEL_W = 108;       // fits "PICKUP DATE & TIME"
        const pickup = wrap(doc.pickup, locStyle, L_W - IND).slice(0, 3);
        const dropoff = wrap(doc.dropoff, locStyle, R_W - IND).slice(0, 3);
        const rows = doc.pickupRows.map((r) => ({ label: r.label, lines: wrap(r.value, S.value, L_W - IND - LABEL_W).slice(0, 2) }));
        const backRows = doc.dropoffRows.map((r) => ({ label: r.label, lines: wrap(r.value, S.value, R_W - IND).slice(0, 2) }));
        const RGAP = 1;

        const colTop = 44;
        let leftH = colTop + pickup.length * LH.body;
        if (rows.length) leftH += 6 + rows.reduce((a, r) => a + r.lines.length * LH.body + RGAP, 0) - RGAP;
        let rightH = colTop + dropoff.length * LH.body;
        if (backRows.length) rightH += 6 + backRows.reduce((a, r) => a + LH.small + r.lines.length * LH.body + RGAP, 0) - RGAP;
        const h = Math.max(leftH, rightH) + 11;

        blocks.push({
            h, gap: 12,
            draw: (s, y) => {
                s.rect(M + 0.4, y + 0.4, CONTENT - 0.8, h - 0.8, { stroke: LINE, lineWidth: 0.8, radius: 8 });
                s.text('TRIP DETAILS', L_X, y + 22, S.heading);
                s.line(L_X, y + 28, L_X + 26, y + 28, GOLD, 1.5);

                const head = (x: number, label: string, color: string) => {
                    s.circle(x + 3, y + colTop - 3.4, 3, color);
                    s.text(label, x + IND, y + colTop, S.label);
                };
                head(L_X, 'PICKUP', GREEN);
                let ly = y + colTop;
                pickup.forEach((t) => { ly += LH.body; s.text(t, L_X + IND, ly, locStyle); });
                if (rows.length) {
                    ly += 6;
                    rows.forEach((r, i) => {
                        if (i > 0) ly += RGAP;
                        ly += LH.body;
                        s.text(r.label.toUpperCase(), L_X + IND, ly, S.label);
                        r.lines.forEach((t, j) => s.text(t, L_X + IND + LABEL_W, ly + j * LH.body, S.value));
                        ly += (r.lines.length - 1) * LH.body;
                    });
                }
                head(R_X, 'DROP-OFF', RED);
                let ry = y + colTop;
                dropoff.forEach((t) => { ry += LH.body; s.text(t, R_X + IND, ry, locStyle); });
                if (backRows.length) {
                    ry += 6;
                    backRows.forEach((r, i) => {
                        if (i > 0) ry += RGAP;
                        ry += LH.small;
                        s.text(r.label.toUpperCase(), R_X + IND, ry, S.label);
                        r.lines.forEach((t) => { ry += LH.body; s.text(t, R_X + IND, ry, S.value); });
                    });
                }
            },
        });
    }

    // ── 4. Notes ──────────────────────────────────────────────────────
    for (const n of doc.notes) {
        const lines = wrap(n.text, S.body, CONTENT - PAD * 2);
        const h = 32 + (lines.length - 1) * LH.body + 10;
        const accent = n.tone === 'accent';
        blocks.push({
            h, gap: 10,
            draw: (s, y) => {
                s.rect(M, y, CONTENT, h, { fill: accent ? ACCENT_TINT : IVORY, radius: 8 });
                s.rect(M, y, 3, h, { fill: accent ? GOLD : '#B7AD97' });
                s.text(n.label.toUpperCase(), L_X, y + 17, st(S.label, { color: accent ? GOLD_INK : MUTED }));
                lines.forEach((t, i) => s.text(t, L_X, y + 32 + i * LH.body, st(S.body, { color: INK })));
            },
        });
    }

    // ── 5. Items: description | qty | price | total ───────────────────
    {
        const QTY_C = SPLIT - 34;
        const PRICE_R = SPLIT + 96;
        const TOTAL_R = PAGE_W - M - 12;
        const descX = M + 12;
        const descW = QTY_C - 22 - descX;
        const descStyle = st(S.value, { weight: 600 });
        const rows = doc.items.map((it) => {
            const desc = wrap(it.description, descStyle, descW);
            const h = 19 + (desc.length - 1) * LH.body + (it.reference ? LH.small : 0) + 10;
            return { it, desc, h };
        });
        const HEAD = 22;
        const h = HEAD + rows.reduce((a, r) => a + r.h, 0);
        blocks.push({
            h, gap: 12,
            draw: (s, y) => {
                s.rect(M, y, CONTENT, HEAD, { fill: NAVY, radius: 5 });
                const hs = st(S.label, { color: WHITE });
                s.text('DESCRIPTION', descX, y + 14.5, hs);
                s.text('QTY', QTY_C, y + 14.5, hs, 'center');
                s.text('PRICE', PRICE_R, y + 14.5, hs, 'right');
                s.text('TOTAL', TOTAL_R, y + 14.5, hs, 'right');
                let ry = y + HEAD;
                for (const r of rows) {
                    const base = ry + 19;
                    r.desc.forEach((t, i) => s.text(t, descX, base + i * LH.body, descStyle));
                    if (r.it.reference) s.text(r.it.reference, descX, base + (r.desc.length - 1) * LH.body + LH.small, st(S.small, { color: FAINT }));
                    s.text(r.it.quantity, QTY_C, base, S.body, 'center');
                    s.text(r.it.price, PRICE_R, base, S.body, 'right');
                    s.text(r.it.total, TOTAL_R, base, st(S.value, { weight: 600 }), 'right');
                    ry += r.h;
                    s.line(M, ry - 0.4, PAGE_W - M, ry - 0.4, LINE, 0.8);
                }
            },
        });
    }

    // ── 6. Payment method (60%) | totals (40%) ────────────────────────
    {
        const totalIdx = doc.totalRows.findIndex((r) => r.kind === 'total');
        const before = doc.totalRows.slice(0, Math.max(totalIdx, 0));
        const total = totalIdx >= 0 ? doc.totalRows[totalIdx] : null;
        const after = totalIdx >= 0 ? doc.totalRows.slice(totalIdx + 1) : [];
        const ROW = 18;
        const BOX = 44;
        const lx = SPLIT + 12;
        const rx = PAGE_W - M - 12;
        // A label never runs into its amount: it wraps inside the space the
        // amount leaves, and its row grows by a line for each wrap.
        const fit = (r: (typeof doc.totalRows)[number], ls: TextStyle, vs: TextStyle) =>
            wrap(r.label, ls, Math.max(40, rx - lx - measure(r.value, vs) - 12));
        const rowH = (lines: string[]) => ROW + (lines.length - 1) * LH.body;
        const beforeFit = before.map((r) => fit(r, st(S.body, { color: MUTED }), S.value));
        const afterFit = after.map((r) => fit(r, r.kind === 'balance' ? S.strong : st(S.body, { color: MUTED }), r.kind === 'balance' ? S.strong : S.value));
        const h = beforeFit.reduce((a, l) => a + rowH(l), 0) + (total ? 5 + BOX + 2 : 0) + afterFit.reduce((a, l) => a + rowH(l), 0) + 3;
        blocks.push({
            h, gap: 8,
            draw: (s, y) => {
                if (doc.paymentMethod) {
                    s.text('PAYMENT METHOD', M + 12, y + 14, S.label);
                    s.text(doc.paymentMethod, M + 12, y + 14 + LH.body, S.value);
                }
                let ry = y;
                before.forEach((r, i) => {
                    const lines = beforeFit[i];
                    lines.forEach((ln, j) => s.text(ln, lx, ry + 14 + j * LH.body, st(S.body, { color: MUTED })));
                    s.text(r.value, rx, ry + 14, st(S.value, { color: r.kind === 'credit' ? GREEN : INK }), 'right');
                    const rh = rowH(lines);
                    s.line(SPLIT, ry + rh - 0.4, PAGE_W - M, ry + rh - 0.4, LINE, 0.8);
                    ry += rh;
                });
                if (total) {
                    ry += 5;
                    // Label on its own line above the amount, so even a
                    // six-figure total never runs into it.
                    s.rect(SPLIT, ry, PAGE_W - M - SPLIT, BOX, { fill: NAVY, radius: 6 });
                    s.text('TOTAL AMOUNT', lx, ry + 16, st(S.label, { color: WHITE }));
                    s.text(total.value, rx, ry + 36, S.amount, 'right');
                    ry += BOX + 2;
                }
                after.forEach((r, i) => {
                    const balance = r.kind === 'balance';
                    const lines = afterFit[i];
                    lines.forEach((ln, j) => s.text(ln, lx, ry + 14 + j * LH.body, balance ? S.strong : st(S.body, { color: MUTED })));
                    const paidColor = r.kind === 'paid' && r.value.startsWith('−') ? GREEN : INK;
                    s.text(r.value, rx, ry + 14, balance ? S.strong : st(S.value, { color: paidColor }), 'right');
                    ry += rowH(lines);
                });
            },
        });
    }

    // ── 7. Closing: thanks (60%) | payment status + questions (40%),
    //       terms, gold rule, website — at the foot of the last page. ───
    {
        const lw = SPLIT - 16 - M;
        const rx = SPLIT + 12;
        const rw = PAGE_W - M - rx;
        const thanksTitle = wrap(doc.thanks.title, S.heading, lw);
        const lineStyle = st(S.body, { color: MUTED });
        const thanksLine = wrap(doc.thanks.line, lineStyle, lw);
        const payColor = doc.settled ? GREEN : doc.badge.value === 'overdue' ? RED : INK;
        const payStyle = st(S.value, { weight: 600, color: payColor });
        const pay = doc.footerNote ? wrap(doc.footerNote, payStyle, rw) : [];
        const contact = wrap(doc.contactLine, S.small, rw);
        const termsStyle = st(S.small, { color: MUTED });
        const terms = wrap(doc.terms, termsStyle, CONTENT);

        const top = 22;
        const leftEnd = top + (thanksTitle.length - 1) * LH.heading + thanksLine.length * LH.body + 1;
        const rightEnd = top + (pay.length ? (pay.length - 1) * LH.body + 5 + contact.length * LH.small : (contact.length - 1) * LH.small);
        const termsTop = Math.max(leftEnd, rightEnd) + 21;
        const ruleY = termsTop + (terms.length - 1) * LH.small + 9;
        const h = ruleY + 15;

        blocks.push({
            h, gap: 14, anchorBottom: true,
            draw: (s, y) => {
                s.line(M, y, PAGE_W - M, y, GOLD, 0.75);
                let ly = y + top;
                thanksTitle.forEach((t, i) => s.text(t, M, ly + i * LH.heading, S.heading));
                ly += (thanksTitle.length - 1) * LH.heading + 1;
                thanksLine.forEach((t) => { ly += LH.body; s.text(t, M, ly, lineStyle); });

                let ry = y + top;
                if (pay.length) {
                    pay.forEach((t, i) => s.text(t, rx, ry + i * LH.body, payStyle));
                    ry += (pay.length - 1) * LH.body + 5;
                    contact.forEach((t) => { ry += LH.small; s.text(t, rx, ry, S.small); });
                } else {
                    contact.forEach((t, i) => s.text(t, rx, ry + i * LH.small, S.small));
                }

                terms.forEach((t, i) => s.text(t, M, y + termsTop + i * LH.small, termsStyle));
                s.line(M, y + ruleY, PAGE_W - M, y + ruleY, GOLD, 0.75);
                s.text(doc.website, PAGE_W / 2, y + ruleY + 12, st(S.label, { color: GOLD_INK }), 'center');
            },
        });
    }

    return blocks;
}

/* ── Pages ────────────────────────────────────────────────────────── */

const CONT_TOP = 46;

/**
 * The A4 page breaks, shared by every paged renderer. Blocks are never
 * split: one that does not fit moves to the next page, which starts with a
 * slim continuation header. The closing block is pinned to the foot of the
 * last page.
 */
export function paginate(blocks: Block[]): Block[][] {
    const pages: Block[][] = [[]];
    let y = 0;
    for (const b of blocks) {
        const page = pages[pages.length - 1];
        const gap = page.length === 0 && pages.length > 1 ? 0 : b.gap;
        if (page.length > 0 && y + gap + b.h > BOTTOM) {
            pages.push([b]);
            y = CONT_TOP + b.h;
            continue;
        }
        page.push(b);
        y += gap + b.h;
    }
    return pages;
}

/** Draws one page: continuation header, its blocks, page number. */
export function drawPage(s: Surface, book: FontBook, doc: InvoiceDocument, list: Block[], pageIndex: number, pageCount: number) {
    s.rect(0, 0, PAGE_W, PAGE_H, { fill: WHITE });
    let y = 0;
    if (pageIndex > 0) {
        s.rect(0, 0, PAGE_W, 5, { fill: NAVY });
        s.text(`${doc.title} ${doc.number} (continued)`, M, 30, S.label);
        y = CONT_TOP;
    }
    list.forEach((b, i) => {
        const gap = pageIndex > 0 && i === 0 ? 0 : b.gap;
        const at = b.anchorBottom ? Math.max(y + gap, BOTTOM - b.h) : y + gap;
        b.draw(s, at);
        y = at + b.h;
    });
    if (pageCount > 1) {
        s.text(`Page ${pageIndex + 1} of ${pageCount}`, PAGE_W - M, PAGE_H - 11, st(S.small, { color: FAINT }), 'right');
    }
    void book;
}
