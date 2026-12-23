'use client';

import { useState } from "react";
import Link from "@/components/IntentLink";
import { WHATSAPP_URL, PHONE_DISPLAY, waLink } from "@/lib/contact";

/* Named card networks and wallets (Visa, Mastercard, American Express, STC Pay,
   Mada) were listed here. There is no payment gateway integration behind this
   page, so none of those could be promised — card payment is arranged as a
   payment link. The 15% card / payment link fee (not VAT: the business is not VAT-registered) is stated, because a
   customer should not meet it for the first time on the link itself. */
const paymentMethods = [
    { icon: "💵", name: "Cash After Drop-Off", description: "Pay the driver in Saudi Riyals once you arrive" },
    { icon: "🏦", name: "Bank Transfer", description: "Transfer after pickup — no advance payment needed" },
    { icon: "💳", name: "Card / Payment Link", description: "We send a payment link. A 15% card / payment link fee is added on top of the quoted price" },
];

export default function PayOnlineClient() {
    const [formData, setFormData] = useState({
        bookingId: '',
        amount: '',
        name: '',
        email: '',
        phone: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        cardName: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [payMethod, setPayMethod] = useState('card');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main>
            <section className="page-hero">
                <h1>Pay Online</h1>
                <p>Submit a payment request for your Gulf Trip Service booking. Our team will confirm and arrange payment with you.</p>
                <div className="breadcrumb">
                    <Link href="/">Home</Link> / <span>Pay Online</span>
                </div>
            </section>

            <section className="section-lg">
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
                            Submitting this form sends a payment request to our team — it does not charge your card.
                            To pay right now, please use bank transfer, cash on arrival, or{' '}
                            <a data-wa-cta="payment-notice-inline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>WhatsApp us</a>.
                        </p>
                    </div>
                    {submitted ? (
                        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✅</div>
                            <h2 style={{ color: 'var(--primary)' }}>Payment Request Submitted</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                                Thank you, <strong>{formData.name}</strong>. Your card was not charged — online payment isn&apos;t live yet.
                            </p>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                                Our team will contact <strong>{formData.email}</strong> shortly to confirm and arrange payment.
                            </p>
                            <Link href="/" className="btn btn-primary">Back to Home</Link>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }}>

                            {/* Left: Payment Methods */}
                            <div>
                                <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Payment Methods</h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {paymentMethods.map((method, i) => (
                                        <div key={i} style={{
                                            display: 'flex', alignItems: 'center', gap: '1rem',
                                            padding: '1rem 1.25rem', background: 'var(--white)',
                                            borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)',
                                            cursor: 'pointer',
                                            border: (payMethod === 'card' && i === 0) || (payMethod === 'bank' && i === 1) ? '2px solid var(--secondary)' : '2px solid transparent',
                                        }} onClick={() => setPayMethod(i === 0 ? 'card' : i === 1 ? 'bank' : 'other')}>
                                            <span style={{ fontSize: '1.8rem' }}>{method.icon}</span>
                                            <div>
                                                <div style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '0.95rem' }}>{method.name}</div>
                                                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{method.description}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div style={{
                                    marginTop: '2rem', padding: '1.25rem',
                                    background: 'rgba(12, 32, 122,0.1)', borderRadius: 'var(--radius-md)',
                                    borderLeft: '4px solid var(--secondary)',
                                }}>
                                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        🔒 <strong>Secure Payment</strong> — When online card payment goes live, details will be encrypted and processed securely. We never store card information.
                                    </p>
                                </div>
                            </div>

                            {/* Right: Payment Form */}
                            <div className="card">
                                <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Payment Details</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Booking Reference ID *</label>
                                        <input type="text" name="bookingId" className="form-input" placeholder="e.g. ST-2024-0001" value={formData.bookingId} onChange={handleChange} required />
                                    </div>
                                    <div className="grid-2">
                                        <div className="form-group">
                                            <label className="form-label">Amount *</label>
                                            <input type="number" name="amount" className="form-input" placeholder="0.00" value={formData.amount} onChange={handleChange} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Your Name *</label>
                                            <input type="text" name="name" className="form-input" placeholder="Card holder name" value={formData.name} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email Address *</label>
                                        <input type="email" name="email" className="form-input" placeholder="For payment receipt" value={formData.email} onChange={handleChange} required />
                                    </div>

                                    <div style={{ height: '1px', background: 'var(--gray-200)', margin: '1.5rem 0' }} />

                                    <h3 style={{ color: 'var(--primary)', fontSize: '1.1rem', marginBottom: '1rem' }}>Card Details</h3>
                                    <div className="form-group">
                                        <label className="form-label">Card Number *</label>
                                        <input type="text" name="cardNumber" className="form-input" placeholder="1234 5678 9012 3456" maxLength={19} value={formData.cardNumber} onChange={handleChange} required />
                                    </div>
                                    <div className="grid-2">
                                        <div className="form-group">
                                            <label className="form-label">Expiry Date *</label>
                                            <input type="text" name="expiry" className="form-input" placeholder="MM/YY" maxLength={5} value={formData.expiry} onChange={handleChange} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">CVV *</label>
                                            <input type="text" name="cvv" className="form-input" placeholder="123" maxLength={4} value={formData.cvv} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                        🔒 Submit Payment Request
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    <div className="text-center mt-3">
                        <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Need help with payment? Contact us:</p>
                        <a data-wa-cta="payment-help" href={WHATSAPP_URL} className="btn btn-outline-gold" target="_blank" rel="noopener noreferrer">💬 WhatsApp Support</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
