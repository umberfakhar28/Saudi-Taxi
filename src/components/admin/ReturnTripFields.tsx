'use client';

import type { CSSProperties } from 'react';
import { toTimeInputValue } from '@/lib/datetime';

/**
 * Trip type (One-way / Return) plus the return date and time, for the
 * booking and quote forms in the admin panel. The return boxes appear only
 * for a return trip. Renders three grid cells, so it drops into the forms'
 * existing two-column grids.
 */
export default function ReturnTripFields({
    value, onChange, minDate, disabled, labelStyle, inputStyle, className = 'admin-search-input',
}: {
    value: { trip_type?: string | null; return_date?: string | null; return_time?: string | null };
    onChange: (key: 'trip_type' | 'return_date' | 'return_time', v: string) => void;
    minDate?: string | null;
    disabled?: boolean;
    labelStyle: CSSProperties;
    inputStyle: CSSProperties;
    className?: string;
}) {
    const isReturn = value.trip_type === 'return';
    return (
        <>
            <div>
                <label style={labelStyle}>Trip Type</label>
                <select value={isReturn ? 'return' : 'one-way'} onChange={(e) => onChange('trip_type', e.target.value)}
                    className={className} style={inputStyle} disabled={disabled}>
                    <option value="one-way">One-way</option>
                    <option value="return">Return</option>
                </select>
            </div>
            {isReturn && (
                <>
                    <div>
                        <label style={labelStyle}>Return Date</label>
                        <input type="date" value={value.return_date ?? ''} min={minDate || undefined}
                            onChange={(e) => onChange('return_date', e.target.value)} className={className} style={inputStyle} disabled={disabled} />
                    </div>
                    <div>
                        <label style={labelStyle}>Return Time</label>
                        <input type="time" value={toTimeInputValue(value.return_time)}
                            onChange={(e) => onChange('return_time', e.target.value)} className={className} style={inputStyle} disabled={disabled} />
                    </div>
                </>
            )}
        </>
    );
}
