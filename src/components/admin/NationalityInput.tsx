'use client';

/**
 * Nationality on a booking (Dec 2026 brief, item 8) — optional and
 * admin-only: never on public pages, in GA4 or on invoices.
 *
 * A text box with the country list as suggestions: typing filters the list
 * (the browser's own searchable dropdown, which works the same on Android),
 * a demonym such as "Pakistani" or "KSA" becomes the country on blur, and
 * anything else is kept as typed.
 */

import { useId } from 'react';
import { COUNTRIES, toCountry } from '@/lib/countries';

export default function NationalityInput({
    value, onChange, id, style, className = 'admin-search-input',
}: {
    value: string | null | undefined;
    onChange: (value: string) => void;
    id?: string;
    style?: React.CSSProperties;
    className?: string;
}) {
    const listId = useId();
    return (
        <>
            <input
                id={id}
                type="text"
                list={listId}
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value)}
                onBlur={(e) => {
                    const v = e.target.value.trim();
                    const c = toCountry(v);
                    if (c && c !== e.target.value) onChange(c);
                    else if (v !== e.target.value) onChange(v);
                }}
                maxLength={60}
                autoComplete="off"
                placeholder="Search country (optional)"
                className={className}
                style={{ width: '100%', boxSizing: 'border-box', minHeight: 44, ...style }}
                data-testid="nationality-input"
            />
            <datalist id={listId}>
                {COUNTRIES.map((c) => <option key={c} value={c} />)}
            </datalist>
        </>
    );
}
