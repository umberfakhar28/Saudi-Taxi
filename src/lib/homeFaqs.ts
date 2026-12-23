/**
 * Homepage FAQs, English and Arabic (redesign 30 Nov 2026): one-line
 * answers, key words in **bold**. FAQSection renders the bold; the FAQPage
 * schema gets the same text with the markers stripped (faqForSchema), so
 * the schema always matches what is on the page.
 *
 * Facts: payment terms follow the approved wording (i18n.ts paymentBody);
 * free cancellation up to 24 hours before pickup is /terms-conditions §2
 * (confirmed by the owner, 30 Nov 2026).
 */
export interface HomeFaq {
  question: string;
  answer: string;
}

export const homeFaqs: HomeFaq[] = [
  {
    question: "How much is a taxi from Jeddah Airport to Makkah?",
    answer: "A **fixed all-inclusive fare**, confirmed before you book, with **no hidden fees** or surge pricing.",
  },
  {
    question: "Do you drive to Bahrain, Qatar, the UAE and Kuwait?",
    answer: "**Yes**, door to door across the **King Fahd Causeway** and the land borders with **Qatar, the UAE and Kuwait**.",
  },
  {
    question: "What happens if my flight is delayed?",
    answer: "We **track your flight** and move the pickup **at no extra cost**; your driver waits in arrivals with a name board.",
  },
  {
    question: "Can I book a taxi for Umrah travel between cities?",
    answer: "**Yes**, between **Makkah, Madinah and Jeddah**, plus **Ziyarat** tours, one way or for your whole stay.",
  },
  {
    question: "Can I cancel for free?",
    answer: "**Yes**, free cancellation **up to 24 hours before pickup**, with a full refund of anything paid in advance.",
  },
  {
    question: "Can I pay in cash or by card?",
    answer: "**Cash** to your driver after drop-off, **bank transfer** after pickup, or **card / payment link** (+15% card / payment link fee); **no advance payment**.",
  },
  {
    question: "Are child seats available?",
    answer: "**Yes**, child seats are available **on request** when you book.",
  },
  {
    question: "How far in advance should I book?",
    answer: "**At least 24 hours** ahead, earlier in Hajj and Umrah season; **same-day** bookings depend on availability.",
  },
];

export const homeFaqsAr: HomeFaq[] = [
  {
    question: "كم تكلفة التاكسي من مطار جدة إلى مكة؟",
    answer: "**سعر ثابت شامل** نؤكده قبل الحجز، **بدون رسوم خفية** أو زيادة في السعر.",
  },
  {
    question: "هل توصلون إلى البحرين وقطر والإمارات والكويت؟",
    answer: "**نعم**، من الباب إلى الباب عبر **جسر الملك فهد** والمنافذ البرية مع **قطر والإمارات والكويت**.",
  },
  {
    question: "ماذا يحدث إذا تأخرت رحلتي الجوية؟",
    answer: "**نتابع رحلتك** ونعدّل موعد الاستلام **دون أي تكلفة إضافية**، ويستقبلك السائق في صالة الوصول بلوحة باسمك.",
  },
  {
    question: "هل يمكنني حجز تاكسي للتنقل بين المدن أثناء العمرة؟",
    answer: "**نعم**، بين **مكة والمدينة وجدة** مع جولات **الزيارة**، لرحلة واحدة أو طوال إقامتك.",
  },
  {
    question: "هل يمكنني الإلغاء مجاناً؟",
    answer: "**نعم**، الإلغاء مجاني **حتى 24 ساعة قبل موعد الاستلام** مع استرداد كامل لأي مبلغ مدفوع مقدماً.",
  },
  {
    question: "هل يمكنني الدفع نقداً أو بالبطاقة؟",
    answer: "**نقداً** للسائق بعد الوصول، أو **تحويل بنكي** بعد الانطلاق، أو **بالبطاقة أو رابط دفع** (+15٪ رسوم الدفع بالبطاقة أو رابط الدفع)؛ **لا يُطلب دفع مقدم**.",
  },
  {
    question: "هل تتوفر مقاعد أطفال في السيارات؟",
    answer: "**نعم**، مقاعد الأطفال متوفرة **عند الطلب** أثناء الحجز.",
  },
  {
    question: "قبل كم من الوقت يجب أن أحجز؟",
    answer: "**قبل 24 ساعة على الأقل**، وقبل ذلك في موسمي الحج والعمرة؛ والحجز **في نفس اليوم** حسب التوفر.",
  },
];

/** The FAQs as the FAQPage schema needs them: same text, no ** markers. */
export function faqForSchema(faqs: HomeFaq[]): HomeFaq[] {
  return faqs.map((f) => ({ question: f.question, answer: f.answer.replace(/\*\*/g, "") }));
}
