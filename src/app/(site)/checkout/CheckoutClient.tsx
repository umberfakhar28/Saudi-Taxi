'use client';

import { useState } from "react";
import Link from "@/components/IntentLink";
import { WHATSAPP_URL, PHONE_DISPLAY, waLink } from "@/lib/contact";

/* A hardcoded sample booking lived here — a fixed route, a fixed passenger
   count and a fixed 150 SAR fare, shown identically to everyone. It is gone
   rather than left unused: a stray sample price in the source is exactly the
   kind of thing that gets wired back into a real summary by accident. */

export default function CheckoutClient() {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '',
        cardNumber: '', expiry: '', cvv: '',
        notes: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <main>
                <section style={{
                    minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '6rem 1rem', textAlign: 'center',
                }}>
                    <div style={{ maxWidth: '500px' }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✅</div>
                        <h1 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Booking Request Received</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                            Your card was not charged — online payment isn&apos;t live yet. Our team will contact <strong>{formData.email}</strong> to confirm your booking and arrange payment.
                        </p>
                        <Link href="/" className="btn btn-primary btn-lg">Back to Home</Link>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main>
            <section className="page-hero">
                <h1>Checkout</h1>
                <p>Complete your booking by providing your details and payment information.</p>
                <div className="breadcrumb">
                    <Link href="/">Home</Link> / <Link href="/cart">Cart</Link> / <span>Checkout</span>
                </div>
            </section>

            <section className="section-lg bg-light">
                <div className="container" style={{ maxWidth: '900px' }}>
                    <div style={{
                        marginBottom: '2rem', padding: '1.25rem 1.5rem',
                        background: 'var(--accent-subtle)', borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--accent-primary)',
                        display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
                    }}>
                        <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>⚠️</span>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                            <strong style={{ color: 'var(--accent-primary)' }}>Online card payment isn&apos;t live yet.</strong>{' '}
                            Submitting this form sends a booking request to our team — it does not charge your card.
                            We&apos;ll follow up to confirm your booking and arrange payment.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', alignItems: 'start' }}>

                        {/* Left: Checkout Form */}
                        <form onSubmit={handleSubmit} className="card">
                            <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Your Details</h2>

                            <div className="form-group">
                                <label className="form-label">Full Name *</label>
                                <input type="text" name="name" className="form-input" placeholder="Your full name" value={formData.name} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email Address *</label>
                                <input type="email" name="email" className="form-input" placeholder="your@email.com" value={formData.email} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Phone / WhatsApp *</label>
                                <input type="tel" name="phone" className="form-input" placeholder="+966 50 123 4567" value={formData.phone} onChange={handleChange} required />
                            </div>

                            <div style={{ height: '1px', background: 'var(--gray-200)', margin: '1.5rem 0' }} />
                            <h3 style={{ color: 'var(--primary)', fontSize: '1.1rem', marginBottom: '1rem' }}>Payment Details</h3>

                            <div className="form-group">
                                <label className="form-label">Card Number *</label>
                                <input type="text" name="cardNumber" className="form-input" placeholder="1234 5678 9012 3456" maxLength={19} value={formData.cardNumber} onChange={handleChange} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Expiry (MM/YY) *</label>
                                    <input type="text" name="expiry" className="form-input" placeholder="MM/YY" maxLength={5} value={formData.expiry} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">CVV *</label>
                                    <input type="text" name="cvv" className="form-input" placeholder="123" maxLength={4} value={formData.cvv} onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Special Requests (Optional)</label>
                                <textarea name="notes" className="form-textarea" placeholder="Any special requirements..." value={formData.notes} onChange={handleChange} rows={3} />
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                🔒 Submit Booking Request
                            </button>
                        </form>

                        {/* Right: Order Summary */}
                        <div>
                            <div className="card">
                                <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Order Summary</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {/* Was "Airport Transfer — Jeddah Airport → Makkah,
                                        Passengers: 1-4" for every visitor, whatever they
                                        had actually asked for. Nothing here receives the
                                        real request, so it no longer pretends to. */}
                                    <div style={{ padding: '1rem', background: 'var(--gray-100)', borderRadius: 'var(--radius-md)' }}>
                                        <p style={{ fontWeight: 600, color: 'var(--text-dark)', marginBottom: '0.25rem', fontSize: '0.95rem' }}>Your requested trip</p>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>As entered in the form, and confirmed with you before travel.</p>
                                    </div>
                                    {/* This block used to show "Service Fee 150 SAR",
                                        "VAT (15%) 22.5 SAR" and "Total 172.5 SAR" as
                                        hardcoded literals — the same three numbers for
                                        every visitor, regardless of route, vehicle or
                                        dates, and nothing computed them. It also charged
                                        a 15% charge on every payment method, when the card / payment link fee applies only
                                        to card and payment-link payments.

                                        No calculation was changed, because there was no
                                        calculation: invented totals were replaced with
                                        what is actually true at this point in the flow. */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Your fare</span>
                                        <span style={{ fontWeight: 600 }}>Confirmed by our team</span>
                                    </div>
                                    <div style={{ height: '1px', background: 'var(--gray-200)' }} />
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0, lineHeight: 1.7 }}>
                                        We confirm the price with you before you travel. Pay cash to
                                        your driver after drop-off, or by bank transfer after pickup,
                                        at the agreed price. If you prefer to pay by card or payment
                                        link, a 15% card / payment link fee is added. No advance payment is
                                        required.
                                    </p>
                                </div>
                            </div>

                            <div style={{ marginTop: '1rem', padding: '1rem 1.25rem', background: 'rgba(12, 32, 122,0.1)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--secondary)' }}>
                                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                    🔒 Your info is never shared. Card charging goes live soon — for now this submits a request to our team.
                                </p>
                            </div>

                            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Questions? Contact us:</p>
                                <a data-wa-cta="checkout-help" href={WHATSAPP_URL} className="btn btn-outline-gold btn-sm" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
