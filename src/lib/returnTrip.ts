import { displayDate, displayTime, toStorableTime } from './datetime';

/**
 * The return leg of a trip: bookings, quotes and invoices all carry the same
 * three columns (trip_type, return_date, return_time). Migration 013 added
 * them to bookings and quotes; invoices have had them since 007.
 */
export interface ReturnTrip {
    trip_type?: string | null;
    return_date?: string | null;
    return_time?: string | null;
}

export const isReturnTrip = (r?: ReturnTrip | null): boolean => r?.trip_type === 'return';

/**
 * The columns to write for a save.
 *
 * `columnKnown` is true when the record was read from a table that has the
 * columns (the row came back with a trip_type key). Until migration 013 has
 * run, bookings and quotes do not have them, and writing an unknown column
 * fails the whole save. So a one-way trip on a row without the columns
 * writes nothing at all, and only an explicit Return needs the migration.
 */
export function returnTripColumns(r: ReturnTrip, columnKnown: boolean): Record<string, string | null> {
    if (isReturnTrip(r)) {
        return {
            trip_type: 'return',
            return_date: r.return_date ? String(r.return_date) : null,
            return_time: toStorableTime(r.return_time),
        };
    }
    return columnKnown ? { trip_type: 'one-way', return_date: null, return_time: null } : {};
}

/** "5 Dec 2026 at 4:00 PM", "5 Dec 2026", or "date to be confirmed". */
export function returnWhen(r?: ReturnTrip | null): string {
    if (!isReturnTrip(r)) return '';
    const date = displayDate(r?.return_date ?? null, '');
    const time = displayTime(r?.return_time ?? null, '');
    if (!date && !time) return 'date to be confirmed';
    return [date, time].filter(Boolean).join(' at ');
}

/** "Return: 5 Dec 2026 at 4:00 PM" for a return trip, '' for one-way. */
export function returnLine(r?: ReturnTrip | null): string {
    return isReturnTrip(r) ? `Return: ${returnWhen(r)}` : '';
}
