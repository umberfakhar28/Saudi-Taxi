'use client';

/**
 * The invoice as the customer sees it, on screen.
 *
 * Serves the invoice detail page (where it is also what `window.print()`
 * puts on paper) and the preview modal on the Bookings page. Same design as
 * the PDF and image (lib/invoiceLayout.ts): navy header, ivory Bill To panel
 * on a 60 / 40 grid, Trip details, item table, totals with the Total amount
 * box, and the closing section — and the same content, because both read
 * lib/invoiceDocument.ts.
 *
 * Type scale (the PDF's points × 1.33, so the screen matches the paper):
 * 28 title · 13 headings · 11 body · 9.5 labels · 20 key amounts.
 */

import { LogoMark } from '@/components/Logo';
import { COMPANY_LOCALITY, COMPANY_NAME, EMAIL, PHONE_DISPLAY } from '@/lib/contact';
import { buildInvoiceDocument, INVOICE_BADGE_COLORS, type InvoiceRecord } from '@/lib/invoiceDocument';

const NAVY = '#081827';
const GOLD = '#B8945B';
const GOLD_INK = '#7A5C2E';
const IVORY = '#F5F2EA';
const LINE = '#E4DFD2';
const INK = '#1C2528';
const TEXT = '#3A4447';
const MUTED = '#5A6569';
const FAINT = '#6B7280';
const GREEN = '#15803D';
const RED = '#B91C1C';
const HEAD = "'Manrope Variable', var(--font-body, Inter), 'Noto Sans Arabic Variable', Arial, sans-serif";

const SIZE = { title: 'clamp(1.75rem, 6vw, 2.3rem)', heading: '1.08rem', body: '0.92rem', small: '0.79rem', amount: '1.65rem' };

const LABEL: React.CSSProperties = {
    fontSize: SIZE.small, fontWeight: 600, color: MUTED, textTransform: 'uppercase', letterSpacing: '0.04em',
};
const HEADING: React.CSSProperties = { fontFamily: HEAD, fontWeight: 700, fontSize: SIZE.heading, color: NAVY };

const CSS = `
.inv-grid { display: grid; grid-template-columns: 3fr 2fr; }
.inv-grid > .inv-r { border-left: 1px solid ${GOLD}; }
.inv-trip { display: grid; grid-template-columns: 3fr 2fr; gap: 0.9rem 2rem; }
.inv-close { display: grid; grid-template-columns: 3fr 2fr; gap: 1rem 2rem; }
.inv-totals { display: grid; grid-template-columns: 3fr 2fr; gap: 1rem; }
@media (max-width: 600px) {
  .inv-grid, .inv-trip, .inv-close, .inv-totals { grid-template-columns: 1fr; }
  .inv-grid > .inv-r { border-left: none; border-top: 1px solid ${GOLD}; padding-top: 0.9rem !important; padding-left: 0 !important; margin-top: 0.9rem; }
  .inv-grid > .inv-l { padding-right: 0 !important; }
  /* Stacked: each column carries its own label. */
  .inv-rlabel { display: none; }
  .inv-rlabel-m { display: block !important; margin-bottom: 4px; }
}
`;

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', padding: '0.28rem 0' }}>
            <span style={LABEL}>{label}</span>
            <span style={{ textAlign: 'right' }}>{children}</span>
        </div>
    );
}

export default function InvoiceDocumentView({ invoice }: { invoice: InvoiceRecord }) {
    const doc = buildInvoiceDocument(invoice);
    const isQuote = doc.isQuote;
    const badge = INVOICE_BADGE_COLORS[doc.badge.value];
    const totalIdx = doc.totalRows.findIndex((r) => r.kind === 'total');
    const before = doc.totalRows.slice(0, Math.max(totalIdx, 0));
    const total = totalIdx >= 0 ? doc.totalRows[totalIdx] : null;
    const after = totalIdx >= 0 ? doc.totalRows.slice(totalIdx + 1) : [];
    const company = doc.billToCompany;
    const reach = doc.billToLines.slice(0, 2).join('  ·  ');
    const restLines = doc.billToLines.slice(2);
    const payColor = doc.settled ? GREEN : doc.badge.value === 'overdue' ? RED : INK;

    return (
        <div className="invoice-sheet" style={{
            background: '#fff', borderRadius: 12, boxShadow: '0 4px 20px rgba(8,24,39,0.10)', overflow: 'hidden',
            maxWidth: 794, margin: '0 auto', color: INK, fontVariantNumeric: 'tabular-nums', fontSize: SIZE.body,
            fontFamily: "var(--font-body, Inter), 'Noto Sans Arabic Variable', Arial, sans-serif",
        }}>
            <style>{CSS}</style>
            {/* ── Header band ─────────────────────────────────────────── */}
            <div className="invoice-header" style={{
                background: NAVY, borderBottom: `4px solid ${GOLD}`, padding: 'clamp(1.1rem, 4vw, 1.6rem) clamp(1.1rem, 5vw, 3.35rem)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap',
            }}>
                <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: SIZE.title, color: '#fff', lineHeight: 1 }}>{doc.title}</div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 }}>
                        <LogoMark size={30} variant="color" />
                        <span style={{ ...HEADING, color: '#fff' }}>{COMPANY_NAME}</span>
                    </div>
                    <div style={{ fontSize: SIZE.small, color: 'rgba(245,242,234,0.8)', marginTop: 4 }}>
                        {COMPANY_LOCALITY} · {PHONE_DISPLAY} · {EMAIL}
                    </div>
                </div>
            </div>

            <div style={{ padding: 'clamp(1rem, 4vw, 1.4rem) clamp(1rem, 5vw, 3.35rem) clamp(1.25rem, 4vw, 1.6rem)' }}>
                {/* ── Bill To (60%) | invoice details (40%) ──────────────── */}
                <div className="invoice-cols" style={{ background: IVORY, borderRadius: 10, padding: '1rem 1.35rem 1.1rem', marginBottom: '1.1rem' }}>
                    <div className="inv-grid" style={{ marginBottom: company?.name ? 4 : 6 }}>
                        <div style={{ ...LABEL, color: GOLD_INK }}>{isQuote ? 'Prepared for' : 'Bill to'}</div>
                        <div className="inv-rlabel" style={{ ...LABEL, color: GOLD_INK, paddingLeft: '1.35rem', borderLeft: 'none' }}>{isQuote ? 'Quotation details' : 'Invoice details'}</div>
                    </div>
                    {company?.name && (
                        <div style={{ ...HEADING, color: INK, marginBottom: 10, wordBreak: 'break-word' }}>{company.name}</div>
                    )}
                    <div className="inv-grid">
                        <div className="inv-l" style={{ paddingRight: '1.35rem', minWidth: 0 }}>
                            {company ? (
                                <>
                                    {company.lines.map((l, i) => <div key={i} style={{ color: TEXT, lineHeight: 1.45, wordBreak: 'break-word' }}>{l}</div>)}
                                    <div style={{ fontWeight: 600, marginTop: company.lines.length ? 8 : 0, wordBreak: 'break-word' }}>{doc.billToName}</div>
                                </>
                            ) : (
                                <div style={{ ...HEADING, color: INK, wordBreak: 'break-word' }}>{doc.billToName}</div>
                            )}
                            {reach && <div style={{ color: TEXT, lineHeight: 1.45, marginTop: 2, wordBreak: 'break-word' }}>{reach}</div>}
                            {restLines.map((l, i) => <div key={i} style={{ color: TEXT, lineHeight: 1.45, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>{l}</div>)}
                        </div>
                        <div className="inv-r invoice-meta" style={{ paddingLeft: '1.35rem' }}>
                            <div className="inv-rlabel-m" style={{ ...LABEL, color: GOLD_INK, display: 'none' }}>{isQuote ? 'Quotation details' : 'Invoice details'}</div>
                            {doc.number && (
                                <Row label={isQuote ? 'Quotation No.' : 'Invoice No.'}><strong style={{ fontWeight: 700 }}>{doc.number}</strong></Row>
                            )}
                            {!isQuote && (
                                <Row label="Status">
                                    <span style={{
                                        background: badge.bg, color: badge.fg, padding: '0.12rem 0.6rem', borderRadius: 999,
                                        fontSize: SIZE.small, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em',
                                    }}>{doc.badge.label}</span>
                                </Row>
                            )}
                            {doc.metaCells.map((cell) => (
                                <Row key={cell.label} label={cell.label === 'Issued' ? 'Date' : cell.label}>
                                    <span style={{ fontWeight: cell.strong ? 700 : 500, color: cell.strong ? GOLD_INK : INK }}>{cell.value}</span>
                                </Row>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Trip details ─────────────────────────────────────── */}
                <div style={{ border: `1px solid ${LINE}`, borderRadius: 10, padding: '1rem 1.35rem 1.1rem', marginBottom: '1.1rem' }}>
                    <div style={HEADING}>TRIP DETAILS</div>
                    <div style={{ width: 34, height: 2, background: GOLD, margin: '6px 0 12px' }} />
                    <div className="inv-trip">
                        <div style={{ minWidth: 0 }}>
                            <div style={{ ...LABEL, display: 'flex', alignItems: 'center', gap: 7 }}>
                                <span style={{ width: 8, height: 8, borderRadius: 99, background: GREEN, display: 'inline-block' }} />Pickup
                            </div>
                            <div style={{ fontWeight: 600, marginTop: 3, paddingLeft: 15, wordBreak: 'break-word' }}>{doc.pickup}</div>
                            {doc.pickupRows.length > 0 && (
                                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(9.5rem, auto) 1fr', gap: '0.25rem 0.75rem', marginTop: 10, paddingLeft: 15, alignItems: 'baseline' }}>
                                    {doc.pickupRows.map((r) => (
                                        <div key={r.label} style={{ display: 'contents' }}>
                                            <span style={LABEL}>{r.label}</span>
                                            <span style={{ fontWeight: 500 }}>{r.value}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div style={{ minWidth: 0 }}>
                            <div style={{ ...LABEL, display: 'flex', alignItems: 'center', gap: 7 }}>
                                <span style={{ width: 8, height: 8, borderRadius: 99, background: RED, display: 'inline-block' }} />Drop-off
                            </div>
                            <div style={{ fontWeight: 600, marginTop: 3, paddingLeft: 15, wordBreak: 'break-word' }}>{doc.dropoff}</div>
                            {doc.dropoffRows.map((r) => (
                                <div key={r.label} style={{ marginTop: 10, paddingLeft: 15 }}>
                                    <div style={LABEL}>{r.label}</div>
                                    <div style={{ fontWeight: 500, marginTop: 2 }}>{r.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Notes ────────────────────────────────────────────── */}
                {doc.notes.map((n) => (
                    <div key={n.label} style={{
                        background: n.tone === 'accent' ? '#F6EFE2' : IVORY,
                        borderLeft: `3px solid ${n.tone === 'accent' ? GOLD : '#B7AD97'}`,
                        borderRadius: 10, padding: '0.8rem 1.35rem', marginBottom: '0.9rem',
                    }}>
                        <div style={{ ...LABEL, color: n.tone === 'accent' ? GOLD_INK : MUTED }}>{n.label}</div>
                        <div style={{ marginTop: 5, whiteSpace: 'pre-line' }}>{n.text}</div>
                    </div>
                ))}

                {/* ── Items ────────────────────────────────────────────── */}
                <div style={{ overflowX: 'auto', marginTop: '1.1rem' }}>
                    <table style={{ width: '100%', minWidth: 460, borderCollapse: 'separate', borderSpacing: 0 }}>
                        <thead>
                            <tr style={{ background: NAVY, color: '#fff' }}>
                                {['Description', 'Qty', 'Price', 'Total'].map((h, i) => (
                                    <th key={h} style={{
                                        ...LABEL, color: '#fff', padding: '0.55rem 1rem',
                                        textAlign: i === 0 ? 'left' : i === 1 ? 'center' : 'right',
                                        borderRadius: i === 0 ? '7px 0 0 7px' : i === 3 ? '0 7px 7px 0' : 0,
                                    }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {doc.items.map((it, i) => (
                                <tr key={i}>
                                    <td style={{ padding: '0.75rem 1rem', borderBottom: `1px solid ${LINE}` }}>
                                        <div style={{ fontWeight: 600 }}>{it.description}</div>
                                        {it.reference && <div style={{ fontSize: SIZE.small, color: FAINT, marginTop: 2 }}>{it.reference}</div>}
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem', textAlign: 'center', borderBottom: `1px solid ${LINE}`, color: TEXT, verticalAlign: 'top' }}>{it.quantity}</td>
                                    <td style={{ padding: '0.75rem 1rem', textAlign: 'right', borderBottom: `1px solid ${LINE}`, color: TEXT, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{it.price}</td>
                                    <td style={{ padding: '0.75rem 1rem', textAlign: 'right', borderBottom: `1px solid ${LINE}`, fontWeight: 600, whiteSpace: 'nowrap', verticalAlign: 'top' }}>{it.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ── Payment method (60%) | totals (40%) ─────────────── */}
                <div className="inv-totals" style={{ marginTop: '0.8rem' }}>
                    <div style={{ paddingLeft: '1rem' }}>
                        {doc.paymentMethod && (
                            <>
                                <div style={LABEL}>Payment method</div>
                                <div style={{ fontWeight: 500, marginTop: 3 }}>{doc.paymentMethod}</div>
                            </>
                        )}
                    </div>
                    <div>
                        {before.map((r) => (
                            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', padding: '0.4rem 1rem', borderBottom: `1px solid ${LINE}` }}>
                                <span style={{ color: MUTED, minWidth: 0 }}>{r.label}</span>
                                <span style={{ fontWeight: 500, color: r.kind === 'credit' ? GREEN : INK, whiteSpace: 'nowrap', flexShrink: 0 }}>{r.value}</span>
                            </div>
                        ))}
                        {total && (
                            <div style={{ background: NAVY, borderRadius: 8, padding: '0.6rem 1rem 0.65rem', marginTop: 7 }}>
                                <div style={{ ...LABEL, color: '#fff' }}>Total amount</div>
                                <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: SIZE.amount, color: GOLD, textAlign: 'right', lineHeight: 1.15 }}>{total.value}</div>
                            </div>
                        )}
                        {after.map((r) => {
                            const balance = r.kind === 'balance';
                            const credited = r.kind === 'paid' && r.value.startsWith('−');
                            return (
                                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', padding: '0.4rem 1rem' }}>
                                    <span style={{ color: balance ? INK : MUTED, fontWeight: balance ? 700 : 400, minWidth: 0 }}>{r.label}</span>
                                    <span style={{ fontWeight: balance ? 700 : 500, color: credited ? GREEN : INK, whiteSpace: 'nowrap', flexShrink: 0 }}>{r.value}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── Closing ──────────────────────────────────────────── */}
                <div className="invoice-foot" style={{ borderTop: `1px solid ${GOLD}`, marginTop: '1.4rem', paddingTop: '1rem' }}>
                    <div className="inv-close">
                        <div>
                            <div style={HEADING}>{doc.thanks.title}</div>
                            <div style={{ color: MUTED, marginTop: 4 }}>{doc.thanks.line}</div>
                        </div>
                        <div>
                            {doc.footerNote && <div style={{ fontWeight: 600, color: payColor, lineHeight: 1.4 }}>{doc.footerNote}</div>}
                            <div style={{ fontSize: SIZE.small, color: TEXT, lineHeight: 1.45, marginTop: doc.footerNote ? 6 : 0 }}>{doc.contactLine}</div>
                        </div>
                    </div>
                    <div style={{ fontSize: SIZE.small, color: MUTED, marginTop: '1rem' }}>{doc.terms}</div>
                    <div style={{ borderTop: `1px solid ${GOLD}`, marginTop: '0.7rem', paddingTop: '0.55rem', textAlign: 'center', ...LABEL, color: GOLD_INK, textTransform: 'none', letterSpacing: 0 }}>
                        {doc.website}
                    </div>
                </div>
            </div>
        </div>
    );
}
