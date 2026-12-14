/**
 * Text for the invoice / quotation files: which font draws which characters,
 * and how wide they are.
 *
 * The PDF (lib/invoicePdf.ts) and the PNG (lib/invoicePng.ts) both measure
 * and shape every line through this module, from the same font files, so the
 * two exports wrap, align and look the same down to the glyph: the PNG draws
 * the glyph outlines itself rather than handing text to the browser.
 *
 * Two families only (Dec 2026 brief): Manrope for headings, title and key
 * amounts; Inter for everything else. Noto Sans Arabic is the fallback for
 * Arabic names and addresses. Tabular figures (OpenType `tnum`) are switched
 * on for every font, so amounts line up digit under digit.
 */
import fontkit from '@pdf-lib/fontkit';

export const PDF_FONT_FILES = {
    body400: 'inter-latin-400-normal.woff',
    body500: 'inter-latin-500-normal.woff',
    body600: 'inter-latin-600-normal.woff',
    body700: 'inter-latin-700-normal.woff',
    bodyExt400: 'inter-latin-ext-400-normal.woff',
    bodyExt700: 'inter-latin-ext-700-normal.woff',
    head700: 'manrope-latin-700-normal.woff',
    arabic400: 'noto-sans-arabic-arabic-400-normal.woff',
    arabic700: 'noto-sans-arabic-arabic-700-normal.woff',
} as const;

export type FontKey = keyof typeof PDF_FONT_FILES;
export type FontLoader = (file: string) => Promise<ArrayBuffer | Uint8Array>;

/** OpenType features applied everywhere: tabular figures. */
export const FONT_FEATURES = { tnum: true } as const;

/** Browser: the font files are served from public/fonts/pdf/. */
export const browserFontLoader: FontLoader = async (file) => {
    const res = await fetch(`/fonts/pdf/${file}`);
    if (!res.ok) throw new Error(`Could not load the PDF font ${file} (HTTP ${res.status}).`);
    return res.arrayBuffer();
};

/* Minimal typing for the parts of fontkit used here. */
export interface FkGlyph {
    id: number;
    advanceWidth: number;
    path: { toSVG(): string };
}
export interface FkFont {
    unitsPerEm: number;
    hasGlyphForCodePoint(cp: number): boolean;
    layout(text: string, features?: Record<string, boolean>): { glyphs: FkGlyph[] };
}

export interface FontBook {
    bytes: Record<FontKey, Uint8Array>;
    fk: Record<FontKey, FkFont>;
}

let cached: Promise<FontBook> | null = null;

/** Loads (once per page) every font the documents use. */
export function loadFontBook(loader: FontLoader = browserFontLoader): Promise<FontBook> {
    const make = async (): Promise<FontBook> => {
        const entries = await Promise.all(
            (Object.entries(PDF_FONT_FILES) as [FontKey, string][]).map(async ([key, file]) => {
                const raw = await loader(file);
                return [key, raw instanceof Uint8Array ? raw : new Uint8Array(raw)] as const;
            }),
        );
        const bytes = Object.fromEntries(entries) as Record<FontKey, Uint8Array>;
        const fk = Object.fromEntries(
            entries.map(([k, b]) => [k, (fontkit as unknown as { create(b: Uint8Array): FkFont }).create(b)]),
        ) as Record<FontKey, FkFont>;
        return { bytes, fk };
    };
    if (loader !== browserFontLoader) return make();
    if (!cached) cached = make().catch((e) => { cached = null; throw e; });
    return cached;
}

/* ── Styles ───────────────────────────────────────────────────────── */

export type Face = 'head' | 'body';
export type Weight = 400 | 500 | 600 | 700;

export interface TextStyle {
    face?: Face;
    weight?: Weight;
    size: number;
    color: string;
}

/* ── Runs: which font draws which characters, in what order ─────────── */

const ARABIC = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

export interface Run { text: string; key: FontKey }

function keysFor(style: TextStyle): { latin: FontKey; ext: FontKey; arabic: FontKey } {
    const w = style.weight ?? 400;
    const heavy = style.face === 'head' || w >= 600;
    const latin: FontKey = style.face === 'head' ? 'head700'
        : w >= 700 ? 'body700' : w >= 600 ? 'body600' : w >= 500 ? 'body500' : 'body400';
    return { latin, ext: heavy ? 'bodyExt700' : 'bodyExt400', arabic: heavy ? 'arabic700' : 'arabic400' };
}

/**
 * Splits a line into runs of one font each, in visual (left-to-right)
 * order. Arabic runs (with the spaces and punctuation between Arabic words)
 * go to the Arabic font, which shapes them and returns them already
 * reversed for display. A line that starts with Arabic is an RTL line, so
 * its runs are placed right to left; numbers and Latin words inside it
 * keep their own left-to-right order.
 */
export function runsFor(value: string, book: FontBook, style: TextStyle): Run[] {
    const { latin, ext, arabic } = keysFor(style);
    const has = (k: FontKey, ch: string) => book.fk[k].hasGlyphForCodePoint(ch.codePointAt(0)!);

    // 1. Logical runs: Arabic vs not. Spaces/punctuation between two Arabic
    //    characters stay inside the Arabic run.
    const chars = Array.from(value);
    const logical: { arabic: boolean; text: string }[] = [];
    chars.forEach((ch, i) => {
        let isAr = ARABIC.test(ch);
        if (!isAr && /[\s،؛؟.,:()-]/.test(ch)) {
            const prev = chars.slice(0, i).reverse().find((c) => !/\s/.test(c));
            const next = chars.slice(i + 1).find((c) => !/\s/.test(c));
            isAr = !!prev && !!next && ARABIC.test(prev) && ARABIC.test(next);
        }
        const last = logical[logical.length - 1];
        if (last && last.arabic === isAr) last.text += ch;
        else logical.push({ arabic: isAr, text: ch });
    });

    const firstStrong = chars.find((c) => ARABIC.test(c) || /[A-Za-z]/.test(c));
    const rtlLine = !!firstStrong && ARABIC.test(firstStrong);
    const ordered = rtlLine ? [...logical].reverse() : logical;

    // 2. Within a non-Arabic run, fall back per character to a font that has
    //    the glyph (Latin → Latin Extended → Arabic font), so a name like
    //    "Zoë" or an unusual symbol never prints as an empty box.
    const out: Run[] = [];
    for (const seg of ordered) {
        if (seg.arabic) { out.push({ text: seg.text, key: arabic }); continue; }
        let t = seg.text;
        // In a right-to-left line the run is placed mirrored, so its leading
        // and trailing spaces swap sides ("البوابة 3" keeps its space).
        if (rtlLine) {
            const lead = /^\s*/.exec(t)![0];
            const trail = /\s*$/.exec(t)![0];
            t = /^\s+$/.test(t) ? ' ' : trail + t.trim() + lead;
        }
        for (const ch of Array.from(t)) {
            const k = has(latin, ch) ? latin : has(ext, ch) ? ext : has(arabic, ch) ? arabic : latin;
            const glyph = k === latin || has(k, ch) ? ch : '?';
            const last = out[out.length - 1];
            if (last && last.key === k) last.text += glyph;
            else out.push({ text: glyph, key: k });
        }
    }
    return out;
}

/** The glyphs of one run, laid out with the document's features. */
export function glyphsOf(book: FontBook, run: Run): FkGlyph[] {
    return book.fk[run.key].layout(run.text, { ...FONT_FEATURES }).glyphs;
}

/**
 * Width of a run at a size. Glyph advance widths only, which is exactly how
 * pdf-lib places text in the PDF — so the canvas copy matches it.
 */
export function runWidth(book: FontBook, run: Run, size: number): number {
    const font = book.fk[run.key];
    return glyphsOf(book, run).reduce((s, g) => s + g.advanceWidth, 0) * (size / font.unitsPerEm);
}

export function measure(book: FontBook, value: string, style: TextStyle): number {
    return runsFor(String(value), book, style).reduce((s, r) => s + runWidth(book, r, style.size), 0);
}

/**
 * Greedy word wrap. Plain whitespace only: a no-break space (U+00A0) holds
 * words together, which is how the WhatsApp number stays on one line.
 * Explicit line breaks start a new paragraph. A single word wider than the
 * line is broken by character, so nothing ever runs past the edge.
 */
export function wrap(book: FontBook, value: string, style: TextStyle, maxWidth: number): string[] {
    const out: string[] = [];
    for (const para of String(value ?? '').split(/\r?\n/)) {
        const words = para.split(/[ \t\f\v]+/).filter(Boolean);
        if (!words.length) continue;
        let line = '';
        for (const word of words) {
            const candidate = line ? `${line} ${word}` : word;
            if (measure(book, candidate, style) <= maxWidth) { line = candidate; continue; }
            if (line) out.push(line);
            if (measure(book, word, style) <= maxWidth) { line = word; continue; }
            // Hard-break an over-long word.
            let piece = '';
            for (const ch of Array.from(word)) {
                if (piece && measure(book, piece + ch, style) > maxWidth) { out.push(piece); piece = ch; }
                else piece += ch;
            }
            line = piece;
        }
        if (line) out.push(line);
    }
    return out;
}
