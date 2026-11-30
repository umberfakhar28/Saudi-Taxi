'use client';

import { useState } from 'react';
import styles from './FAQSection.module.css';
import { ChevronDownIcon } from './Icons';
import { homeFaqs, type HomeFaq } from '@/lib/homeFaqs';

/** "**Yes**, from…" -> <strong>Yes</strong>, from… */
function withBold(text: string) {
    return text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/**
 * Homepage FAQ accordion (EN and AR). Every answer is in the HTML; closed
 * ones are only collapsed. Answers may mark key words with **bold**.
 */
const FAQSection = ({
    faqs = homeFaqs,
    title = 'Frequently Asked Questions',
    subtitle = 'Quick answers about booking a private taxi or car with driver in Saudi Arabia.',
}: {
    faqs?: HomeFaq[];
    title?: string;
    subtitle?: string;
}) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.faqSection}>
            <div className="container">
                <div className="section-header centered">
                    <h2 className="section-title">{title}</h2>
                    <p className="section-subtitle">{subtitle}</p>
                </div>

                <div className={styles.accordion}>
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={`${styles.accordionItem} ${isOpen ? styles.accordionItemOpen : ''}`}
                            >
                                <button
                                    type="button"
                                    className={styles.accordionTrigger}
                                    onClick={() => toggle(index)}
                                    aria-expanded={isOpen}
                                >
                                    <span className={styles.accordionQuestion}>{faq.question}</span>
                                    <ChevronDownIcon
                                        size={20}
                                        className={`${styles.accordionIcon} ${isOpen ? styles.accordionIconOpen : ''}`}
                                    />
                                </button>
                                <div className={`${styles.accordionBody} ${isOpen ? styles.accordionBodyOpen : ''}`}>
                                    <p className={styles.accordionAnswer}>{withBold(faq.answer)}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
