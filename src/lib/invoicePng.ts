/**
 * Invoice / quotation → PDF or PNG, for downloading, emailing and sharing.
 *
 * ONE generator for every copy a customer can receive: the Download PDF and
 * Download Image buttons, the PDF attached to the invoice email and to the
 * trip-completed email (lib/invoiceAttachment.ts) all come from
 * renderInvoicePdf / renderInvoicePng below, so they are identical by
 * construction.
 *
 *   · lib/invoiceDocument.ts decides WHAT the document says;
 *   · lib/invoiceLayout.ts decides WHERE it goes (A4, one grid, one type scale);
 *   · lib/invoicePdf.ts draws that layout as a PDF, and lib/invoiceCanvas.ts
 *     draws the same layout on a canvas for the image — both from the same
 *     font files (lib/invoiceText.ts), so the PNG matches the PDF.
 *
 * Both renderers are loaded on demand, so pdf-lib and fontkit are not in
 * every admin page's first load.
 */

import { invoiceFileName, type InvoiceExportData } from './invoiceDocument';

export { exportDocument } from './invoiceDocument';

/** The data an export takes: an `invoices` row, plus the two presentation
 *  overrides the quote export uses. */
export type InvoicePngData = InvoiceExportData;

function toBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => (blob ? resolve(blob) : reject(new Error('Could not encode the document.'))),
            type,
            quality
        );
    });
}

/** The document as a PNG blob: the PDF's pages, stacked if there is more than one. */
export async function renderInvoicePng(inv: InvoicePngData): Promise<Blob> {
    const { renderInvoiceCanvas } = await import('./invoiceCanvas');
    const { canvas } = await renderInvoiceCanvas(inv);
    return toBlob(canvas, 'image/png');
}

/**
 * The document as a PDF blob: A4 pages of real, selectable text with the
 * fonts embedded (lib/invoicePdf.ts). Used for download and email alike.
 */
export async function renderInvoicePdf(inv: InvoicePngData): Promise<Blob> {
    const { renderInvoicePdfBytes } = await import('./invoicePdf');
    const bytes = await renderInvoicePdfBytes(inv);
    return new Blob([bytes as BlobPart], { type: 'application/pdf' });
}

/** Invoice-{BillToName}-{InvoiceNumber}.pdf (item 5). */
export function exportFileName(inv: InvoicePngData, ext: 'pdf' | 'png' = 'pdf'): string {
    return invoiceFileName(inv, ext);
}

function saveBlob(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** Renders the document and saves it as Invoice-{Name}-{Number}.png. */
export async function downloadInvoicePng(inv: InvoicePngData): Promise<void> {
    saveBlob(await renderInvoicePng(inv), exportFileName(inv, 'png'));
}

/** Renders the document and saves it as Invoice-{Name}-{Number}.pdf. */
export async function downloadInvoicePdf(inv: InvoicePngData): Promise<void> {
    saveBlob(await renderInvoicePdf(inv), exportFileName(inv, 'pdf'));
}
