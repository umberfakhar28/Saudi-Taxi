'use client';

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import { getSpamPass, submissionHeaders, honeypotFieldProps } from "@/lib/antiSpamClient";
import { normalizeContactInput, validateContact, contactMessageText, type ContactErrors } from "@/lib/contactMessage";
import { trackLead } from "@/lib/analytics";
import styles from "./contactPage.module.css";

/**
 * The /contact-us form (Dec 2026 restyle). Only the form is a client
 * component now; the page around it is server-rendered (page.tsx).
 * Submission, validation, anti-spam and lead tracking are unchanged from
 * the previous ContactUsClient: success shows only after the server has
 * saved the message, and nothing is cleared on failure.
 */
export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        service: '',
        message: '',
    });

    // Submission state. `submitted` carries the reference the customer can
    // quote on WhatsApp, so the success screen says something useful rather
    // than just "thanks".
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState<{ reference: string } | null>(null);
    const [formError, setFormError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
    const [honeypot, setHoneypot] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear only the field being corrected, so the rest of the summary
        // stays on screen while the customer works through it.
        if (fieldErrors[e.target.name as keyof ContactErrors]) {
            setFieldErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
        }
    };

    /**
     * Submits the enquiry to /api/contact/create.
     *
     * This used to be `alert()` + reset state — no request, no storage, no
     * email, nobody notified, while telling the customer to expect a reply
     * within 24 hours. Every message through this page was lost.
     *
     * Two rules the old version got wrong and this one keeps:
     *  · The success message appears only after the server confirms the
     *    enquiry was SAVED. Email is best-effort and never gates it.
     *  · On failure nothing is cleared. The customer's typed message is the
     *    most valuable thing on the page and reproducing it is the thing
     *    they are least willing to do.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return; // double-click guard

        setFormError(null);

        const input = normalizeContactInput({ ...formData, locale: 'en' });
        const errors = validateContact(input);
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            setFormError(contactMessageText('en', 'fix_fields_below'));
            return;
        }
        setFieldErrors({});
        setSubmitting(true);

        try {
            const gate = await getSpamPass('', honeypot);
            if (!gate.ok) {
                setFormError(gate.message ?? 'Verification failed. Please try again.');
                setSubmitting(false);
                return;
            }

            const res = await fetch('/api/contact/create', {
                method: 'POST',
                headers: submissionHeaders(gate.pass),
                body: JSON.stringify({ ...input, website: honeypot }),
            });
            const json = await res.json().catch(() => ({}));

            if (!res.ok) {
                // Field-level problems the server found come back keyed, so
                // they land next to the right input in the right language.
                if (json.error === 'validation_failed' && json.fieldErrors) {
                    const resolved: ContactErrors = {};
                    for (const [field, key] of Object.entries(json.fieldErrors as Record<string, string>)) {
                        resolved[field as keyof ContactErrors] = contactMessageText('en', key);
                    }
                    setFieldErrors(resolved);
                    setFormError('Please check the highlighted fields.');
                } else {
                    setFormError(json.error || 'Your message could not be sent. Please try again, or message us on WhatsApp.');
                }
                return; // values deliberately preserved
            }

            // Saved. Only now is it safe to say so and clear the form.
            // The same point is where the enquiry is counted: res.ok on this
            // endpoint means the row reached contact_messages, since the
            // route returns 500 before producing a reference if the insert
            // fails. `service` is a fixed dropdown value, never free text.
            trackLead({
                formType: 'contact',
                pagePath: window.location.pathname,
                submitKey: String(json.reference ?? `${Date.now()}`),
                detail: input.service || undefined,
            });
            setSubmitted({ reference: json.reference ?? '' });
            setFormData({ name: '', email: '', phone: '', subject: '', service: '', message: '' });
        } catch {
            setFormError('We could not reach the server. Please check your connection and try again, or message us on WhatsApp.');
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className={styles.formCard} role="status" aria-live="polite">
                <div className={styles.success}>
                    <span className={styles.successIco}><CheckCircle2 size={34} strokeWidth={2} aria-hidden="true" /></span>
                    <h3>Message received</h3>
                    <p>
                        Thank you — your message has reached our team and we will get back to you.
                        For a faster reply, message us on WhatsApp.
                    </p>
                    {submitted.reference && (
                        <p className={styles.ref}>
                            Your reference: <strong>{submitted.reference}</strong>
                        </p>
                    )}
                    <div className={styles.successBtns}>
                        <a
                            href={waLink(`Hi, I have just sent a message through your website${submitted.reference ? ` (ref ${submitted.reference})` : ''}.`)}
                            data-wa-cta="contact-form-success"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.waBtn}
                        >
                            <WhatsAppIcon size={17} /> Continue on WhatsApp
                        </a>
                        <button type="button" className={styles.plainBtn} onClick={() => setSubmitted(null)}>
                            Send another message
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const field = (name: keyof ContactErrors) => ({
        'aria-invalid': !!fieldErrors[name],
        'aria-describedby': fieldErrors[name] ? `${name}-error` : undefined,
    });
    const err = (name: keyof ContactErrors) =>
        fieldErrors[name] ? <p id={`${name}-error`} className={styles.fieldError}>{fieldErrors[name]}</p> : null;

    return (
        <form className={styles.formCard} onSubmit={handleSubmit} noValidate data-track-form="contact">
            <div className={styles.formHead}>
                <span className={styles.formIco}><Send size={20} strokeWidth={2} aria-hidden="true" /></span>
                <div>
                    <h2 id="contact-form-title">Send us a message</h2>
                    <p>Fields marked * are needed. We reply by email or WhatsApp.</p>
                </div>
            </div>

            {formError && <div role="alert" className={styles.formError}>{formError}</div>}
            {/* Hidden from people, irresistible to bots. */}
            <input
                {...honeypotFieldProps}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
            />

            <div className={styles.row}>
                <div className={styles.field}>
                    <label htmlFor="name">Full name *</label>
                    <input type="text" id="name" name="name" autoComplete="name" placeholder="Your full name" value={formData.name} onChange={handleChange} required {...field('name')} />
                    {err('name')}
                </div>
                <div className={styles.field}>
                    <label htmlFor="email">Email *</label>
                    <input type="email" id="email" name="email" autoComplete="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} required {...field('email')} />
                    {err('email')}
                </div>
            </div>
            <div className={styles.row}>
                <div className={styles.field}>
                    <label htmlFor="phone">WhatsApp number *</label>
                    <input type="tel" id="phone" name="phone" autoComplete="tel" placeholder="+966 ..." value={formData.phone} onChange={handleChange} required {...field('phone')} />
                    {err('phone')}
                </div>
                <div className={styles.field}>
                    <label htmlFor="service">What do you need?</label>
                    <select id="service" name="service" value={formData.service} onChange={handleChange}>
                        <option value="">Choose a service</option>
                        <option value="cross-border">Cross-border trip (GCC)</option>
                        <option value="intercity">City to city in Saudi Arabia</option>
                        <option value="airport-transfer">Airport transfer</option>
                        <option value="umrah-ziyarat">Umrah / Ziyarat</option>
                        <option value="hourly-daily">Car with driver by the hour or day</option>
                        <option value="business-group">Business or group travel</option>
                        <option value="other">Something else</option>
                    </select>
                </div>
            </div>
            <div className={styles.field}>
                <label htmlFor="subject">Subject *</label>
                <input type="text" id="subject" name="subject" placeholder="e.g. Riyadh to Doha on 20 December" value={formData.subject} onChange={handleChange} required {...field('subject')} />
                {err('subject')}
            </div>
            <div className={styles.field}>
                <label htmlFor="message">Message *</label>
                <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Pickup and drop-off, date and time, number of passengers and bags, and anything else we should know."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    {...field('message')}
                />
                {err('message')}
            </div>
            <button type="submit" className={styles.submit} disabled={submitting} aria-busy={submitting}>
                {submitting ? 'Sending…' : <>Send message <Send size={17} strokeWidth={2} aria-hidden="true" /></>}
            </button>
            <p className={styles.formFoot}>In a hurry? <a href={waLink('Hi Gulf Trip Service, I have a question.')} data-wa-cta="contact-form-hint" target="_blank" rel="noopener noreferrer">WhatsApp is faster</a>.</p>
        </form>
    );
}
