'use client';

/**
 * Keeps admin forms from closing by accident and losing what was typed
 * (Dec 2026 brief, item 9). One hook for every modal, drawer and edit panel
 * in the portal — bookings, quotes, invoices, customers, fleet:
 *
 *   · Back (browser button, Android back gesture): an open form pushes one
 *     history entry, so Back closes the form instead of leaving the page —
 *     and only after "Discard changes?" when something was changed.
 *   · Esc, the close button, Cancel and a click on the backdrop ask the same.
 *   · Enter in a text field moves to the next field instead of submitting or
 *     closing; textareas keep Enter for new lines; Ctrl/Cmd+Enter submits.
 *   · Backspace outside a text field never navigates.
 *   · Reloading or closing the tab with unsaved changes asks first
 *     (beforeunload).
 *   · A draft of the form is kept in localStorage while it is being edited,
 *     and offered back ("Restore draft") when the same form is opened again.
 *     Drafts expire after 7 days and are cleared on sign-out.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFeedback } from './AdminFeedback';

/* ── The stack of open forms, and the one history entry they share ───── */

interface Entry { id: number; tryClose: () => void }

const stack: Entry[] = [];
let pushed = false;
let skipPops = 0;
let scheduled = false;
let listening = false;
let nextId = 1;

function sync() {
    scheduled = false;
    if (typeof window === 'undefined') return;
    if (stack.length && !pushed) {
        // Next.js keeps its own router state in history.state and copies it
        // into an entry pushed without a URL, so this stays on the same page.
        window.history.pushState({ gtsModal: true }, '');
        pushed = true;
    } else if (!stack.length && pushed) {
        pushed = false;
        // Only step back over our own entry: if the admin navigated to
        // another page meanwhile, the entry on top is that page's.
        if ((window.history.state as { gtsModal?: boolean } | null)?.gtsModal) {
            skipPops++;
            window.history.back();
        }
    }
}

function schedule() {
    if (scheduled) return;
    scheduled = true;
    // Deferred, so a form that closes and another that opens in the same
    // tick (e.g. Generate Invoice → the invoice preview) share one entry.
    setTimeout(sync, 0);
}

const isEditable = (el: EventTarget | null) => {
    const t = el as HTMLElement | null;
    if (!t) return false;
    if (t.isContentEditable) return true;
    if (t.tagName === 'TEXTAREA' || t.tagName === 'SELECT') return true;
    if (t.tagName !== 'INPUT') return false;
    return !['checkbox', 'radio', 'button', 'submit', 'reset', 'file', 'range', 'color'].includes((t as HTMLInputElement).type);
};

function listen() {
    if (listening || typeof window === 'undefined') return;
    listening = true;
    window.addEventListener('popstate', () => {
        if (skipPops > 0) { skipPops--; return; }
        if (!pushed) return;
        // Back was pressed while a form was open: our entry is gone. Ask the
        // top form to close; if it stays open (changes kept), re-push.
        pushed = false;
        stack[stack.length - 1]?.tryClose();
        schedule();
    });
    window.addEventListener('keydown', (e) => {
        if (!stack.length) return;
        // A confirmation dialog on top handles its own keys.
        if (document.querySelector('[data-adm-confirm]')) return;
        if (e.key === 'Escape' && !e.defaultPrevented) {
            e.preventDefault();
            stack[stack.length - 1]?.tryClose();
        } else if (e.key === 'Backspace' && !isEditable(e.target)) {
            e.preventDefault();
        }
    });
}

/* ── Drafts ───────────────────────────────────────────────────────── */

const DRAFT_PREFIX = 'gts-draft:';
const DRAFT_TTL = 7 * 24 * 3600 * 1000;

interface StoredDraft<T> { v: T; at: number }

function readDraft<T>(key: string): StoredDraft<T> | null {
    try {
        const raw = localStorage.getItem(DRAFT_PREFIX + key);
        if (!raw) return null;
        const d = JSON.parse(raw) as StoredDraft<T>;
        if (!d || typeof d.at !== 'number' || Date.now() - d.at > DRAFT_TTL) {
            localStorage.removeItem(DRAFT_PREFIX + key);
            return null;
        }
        return d;
    } catch {
        return null;
    }
}

function writeDraft(key: string, v: unknown) {
    try { localStorage.setItem(DRAFT_PREFIX + key, JSON.stringify({ v, at: Date.now() })); } catch { /* storage full or blocked */ }
}

function removeDraft(key: string) {
    try { localStorage.removeItem(DRAFT_PREFIX + key); } catch { /* ignore */ }
}

/** Removes every saved form draft — on sign-out, so the next person to use
 *  this browser does not see customer details. */
export function clearAllFormDrafts() {
    try {
        for (let i = localStorage.length - 1; i >= 0; i--) {
            const k = localStorage.key(i);
            if (k && k.startsWith(DRAFT_PREFIX)) localStorage.removeItem(k);
        }
    } catch { /* ignore */ }
}

/* ── Enter key ────────────────────────────────────────────────────── */

const FIELDS = 'input:not([type=hidden]):not([disabled]):not([type=checkbox]):not([type=radio]):not([type=file]), select:not([disabled]), textarea:not([disabled])';

function focusNextField(root: HTMLElement, from: HTMLElement) {
    const list = Array.from(root.querySelectorAll<HTMLElement>(FIELDS)).filter((el) => el.offsetParent !== null || el === from);
    const i = list.indexOf(from);
    const next = i >= 0 ? list[i + 1] : undefined;
    if (next) next.focus();
}

/* ── The hook ─────────────────────────────────────────────────────── */

export interface FormGuardOptions<T> {
    /** Whether the form is showing. */
    open: boolean;
    /** The form's current values: compared with how they were when the form
     *  opened to know whether anything changed, and saved as the draft. */
    value: T;
    /** Actually closes the form (the caller clears its state). */
    onClose: () => void;
    /** Ctrl/Cmd+Enter. */
    onSubmit?: () => void;
    /** Enables drafts; unique per form and record, e.g. `invoice-edit:<id>`. */
    draftKey?: string | null;
    /** Puts a saved draft back into the form. */
    onRestore?: (draft: T) => void;
    /** Closing is not allowed right now (e.g. while saving). */
    busy?: boolean;
    /** false for a form that is a whole page rather than a modal: Back and
     *  Esc keep their usual meaning; drafts, Enter and the reload warning
     *  still apply. */
    history?: boolean;
    /** For a form that tracks its own saved state (e.g. one that saves
     *  quietly before an upload): overrides the comparison with `value`. */
    isDirty?: boolean;
}

export interface FormGuard {
    dirty: boolean;
    /** For the close button, Cancel and the backdrop. */
    requestClose: () => void;
    /** Call after a successful save, before closing: no prompt, draft removed. */
    markSaved: () => void;
    /** Spread onto the form's root element. */
    rootProps: { onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => void };
    /** A saved draft that differs from what the form opened with. */
    draft: { savedAt: Date } | null;
    restoreDraft: () => void;
    dismissDraft: () => void;
}

const snap = (v: unknown) => { try { return JSON.stringify(v); } catch { return ''; } };

export function useFormGuard<T>({ open, value, onClose, onSubmit, draftKey, onRestore, busy, history = true, isDirty }: FormGuardOptions<T>): FormGuard {
    const { confirm } = useFeedback();
    const current = snap(value);

    // What the form opened with, the saved draft on offer, and whether it
    // has just been saved — re-derived whenever the form opens or closes
    // (React's "adjust state when a prop changes" pattern).
    const [opened, setOpened] = useState<{ open: boolean; key: string | null | undefined }>({ open: false, key: undefined });
    const [baseline, setBaseline] = useState<string | null>(null);
    const [draft, setDraft] = useState<StoredDraft<T> | null>(null);
    const [saved, setSaved] = useState(false);
    if (opened.open !== open || (open && opened.key !== draftKey)) {
        setOpened({ open, key: draftKey });
        if (open && !opened.open) {
            setBaseline(current);
            setSaved(false);
        }
        if (!open) setBaseline(null);
        const d = open && draftKey ? readDraft<T>(draftKey) : null;
        setDraft(d && snap(d.v) !== (open && !opened.open ? current : baseline) ? d : null);
    }

    const dirty = open && !saved && (isDirty ?? (baseline !== null && current !== baseline));

    // Latest values for the stable callbacks below.
    const live = useRef({ dirty, onClose, onSubmit, busy, draftKey, value, onRestore });
    useEffect(() => {
        live.current = { dirty, onClose, onSubmit, busy, draftKey, value, onRestore };
    });
    const asking = useRef(false);

    const requestClose = useCallback(async () => {
        const l = live.current;
        if (l.busy || asking.current) return;
        if (l.dirty) {
            asking.current = true;
            const ok = await confirm({
                title: 'Discard changes?',
                body: 'You have changes in this form that are not saved yet. Discard them and close?',
                confirmLabel: 'Discard',
                cancelLabel: 'Keep editing',
            });
            asking.current = false;
            if (!ok) return;
            if (l.draftKey) removeDraft(l.draftKey);
        }
        l.onClose();
    }, [confirm]);

    // Join the stack while open.
    useEffect(() => {
        if (!open || !history) return;
        listen();
        const entry: Entry = { id: nextId++, tryClose: () => { void requestClose(); } };
        stack.push(entry);
        schedule();
        return () => {
            const i = stack.indexOf(entry);
            if (i >= 0) stack.splice(i, 1);
            schedule();
        };
    }, [open, history, requestClose]);

    // Keep the draft up to date while editing (debounced). An untouched
    // form leaves any older draft alone until the admin restores or
    // dismisses it.
    useEffect(() => {
        if (!open || !draftKey || saved || !dirty) return;
        const t = setTimeout(() => writeDraft(draftKey, live.current.value), 500);
        return () => clearTimeout(t);
    }, [open, draftKey, current, dirty, saved]);

    // Warn before a reload or tab close with unsaved changes.
    useEffect(() => {
        if (!dirty) return;
        const onBeforeUnload = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ''; };
        window.addEventListener('beforeunload', onBeforeUnload);
        return () => window.removeEventListener('beforeunload', onBeforeUnload);
    }, [dirty]);

    const markSaved = useCallback(() => {
        setSaved(true);
        if (live.current.draftKey) removeDraft(live.current.draftKey);
        live.current = { ...live.current, dirty: false };
        setDraft(null);
    }, []);

    const restoreDraft = useCallback(() => {
        if (draft && live.current.onRestore) live.current.onRestore(draft.v);
        setDraft(null);
    }, [draft]);

    const dismissDraft = useCallback(() => {
        if (live.current.draftKey) removeDraft(live.current.draftKey);
        setDraft(null);
    }, []);

    const onKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
        if (e.key !== 'Enter' || e.defaultPrevented || e.nativeEvent.isComposing) return;
        const t = e.target as HTMLElement;
        if (e.ctrlKey || e.metaKey) {
            const submit = live.current.onSubmit;
            if (submit) { e.preventDefault(); submit(); }
            return;
        }
        if (t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON' || t.tagName === 'A') return;
        if (t.tagName === 'INPUT' || t.tagName === 'SELECT') {
            // No implicit form submission, no accidental close.
            e.preventDefault();
            if (isEditable(t)) focusNextField(e.currentTarget, t);
        }
    }, []);

    return useMemo(() => ({
        dirty,
        requestClose: () => { void requestClose(); },
        markSaved,
        rootProps: { onKeyDown },
        draft: draft ? { savedAt: new Date(draft.at) } : null,
        restoreDraft,
        dismissDraft,
    }), [dirty, requestClose, markSaved, onKeyDown, draft, restoreDraft, dismissDraft]);
}
