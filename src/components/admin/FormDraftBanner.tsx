'use client';

import { History } from 'lucide-react';
import type { FormGuard } from './useFormGuard';

/** "You have an unsaved draft" with Restore / Discard, for a guarded form. */
export default function FormDraftBanner({ guard }: { guard: FormGuard }) {
    if (!guard.draft) return null;
    const when = guard.draft.savedAt.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    return (
        <div role="status" data-testid="draft-banner" style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap',
            padding: '0.7rem 0.9rem', marginBottom: '1rem', borderRadius: 10,
            background: 'var(--adm-info-tint)', border: '1px solid var(--adm-info-line)', color: 'var(--adm-info-ink)',
            fontSize: '0.8rem',
        }}>
            <History size={16} aria-hidden="true" />
            <span style={{ flex: '1 1 200px' }}>You have an unsaved draft of this form from <strong>{when}</strong>.</span>
            <span style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="admin-btn-primary" style={{ minHeight: 40 }} onClick={guard.restoreDraft}>Restore draft</button>
                <button type="button" className="admin-btn-secondary" style={{ minHeight: 40 }} onClick={guard.dismissDraft}>Discard</button>
            </span>
        </div>
    );
}
