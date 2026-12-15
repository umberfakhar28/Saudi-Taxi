import Link from "@/components/IntentLink";
import {
  CalendarClock, Car, Clock, CreditCard, HelpCircle, Languages, Mail, MapPinned, MessageCircle, Tag,
} from "lucide-react";
import { generatePageMetadata } from "@/lib/seo";
import CompanyHero from "@/components/company/CompanyHero";
import { WhatsAppIcon } from "@/components/Icons";
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE_DISPLAY, waLink } from "@/lib/contact";
import ContactForm from "./ContactForm";
import co from "@/components/company/company.module.css";
import s from "./contactPage.module.css";

/**
 * /contact-us (Dec 2026 redesign). Server page: hero, three channels
 * (WhatsApp first: the only live line, no calls), a "what to send us"
 * checklist beside the form, quick links and the closing band. Only
 * ContactForm is client-side. WhatsApp-only rule: no tel: links anywhere;
 * the number is shown as text for people saving it.
 *
 * No street address: the old card said "Makkah, Al-Aziziyah" while the
 * company story starts in Riyadh. Left out until the owner confirms which
 * address to publish (asked 15 Dec 2026).
 *
 * /ar/contact-us keeps its own client and the old contact.module.css.
 */

export const metadata = generatePageMetadata({
  title: "Contact Us on WhatsApp or Email",
  description: "Message Gulf Trip Service on WhatsApp 24/7, or use email or the form. Send your route, date and passengers and we'll reply with the car and price.",
  path: "/contact-us",
  hreflangPath: "/contact-us",
  keywords: ["contact Gulf Trip Service", "Gulf Trip Service WhatsApp", "GCC taxi booking contact", "Saudi private driver contact"],
});

const I = { size: 20, strokeWidth: 2, "aria-hidden": true } as const;
const WA_TEXT = "Hi Gulf Trip Service, I'd like to ask about a trip.";

export default function ContactUsPage() {
  return (
    <main className={co.page}>
      <CompanyHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us" }]}
        badge={<><MessageCircle {...I} size={14} /> Contact</>}
        title={<>Talk to us. <em>We&apos;re on WhatsApp.</em></>}
        sub="Ask about a route, get a price or change a booking. Send us a message any time; a real person reads it and replies."
        stats={[["24/7", "On WhatsApp"], ["4", "Languages"], ["5", "GCC countries"]]}
        image={{
          src: "/hero-slider/gulftripservice-premium-chauffeur-service.webp",
          alt: "A black Gulf Trip Service sedan parked on a waterfront with a city skyline behind it",
          position: "60% center",
        }}
      >
        <a href={waLink(WA_TEXT)} data-wa-cta="contact-hero" target="_blank" rel="noopener noreferrer" className={co.wa}>
          <WhatsAppIcon size={17} /> Chat on WhatsApp
        </a>
        <a href="#contact-form" className={co.ghostLight}>Send a message</a>
      </CompanyHero>

      {/* ── Channels ── */}
      <section className={co.sec} aria-label="Ways to reach us">
        <div className={`container ${s.channels}`}>
          <div className={`${s.channel} ${s.waCard}`}>
            <span className={s.live}>Fastest reply</span>
            <div className={s.channelTop}>
              <span className={s.channelIco}><WhatsAppIcon size={24} /></span>
              <h2>WhatsApp</h2>
            </div>
            <p className={s.big}>{PHONE_DISPLAY}</p>
            <p>Bookings, prices, changes and questions. Messages only, 24/7. Send your route and date and we&apos;ll reply with the car and price.</p>
            <div className={s.btnRow}>
              <a href={waLink(WA_TEXT)} data-wa-cta="contact-info-card" target="_blank" rel="noopener noreferrer" className={s.waWhite}>
                <WhatsAppIcon size={17} /> Start a chat
              </a>
            </div>
          </div>

          <div className={s.channel}>
            <div className={s.channelTop}>
              <span className={s.channelIco}><Mail {...I} /></span>
              <h2>Email</h2>
            </div>
            <p className={s.big}>{EMAIL}</p>
            <p>For company bookings, invoices and longer requests.</p>
            <div className={s.btnRow}>
              <a href={`mailto:${EMAIL}`} className={s.smallLink}><Mail {...I} size={16} /> Send an email</a>
            </div>
          </div>

          <div className={s.channel}>
            <div className={s.channelTop}>
              <span className={s.channelIco}><MapPinned {...I} /></span>
              <h2>Where we drive</h2>
            </div>
            <p>Based in Riyadh, driving across Saudi Arabia and the GCC.</p>
            <ul className={s.areas}>
              {["Saudi Arabia", "Bahrain", "Qatar", "UAE", "Kuwait"].map((c) => <li key={c}>{c}</li>)}
            </ul>
            <div className={`${s.btnRow} ${s.socials}`}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={s.smallLink}>Instagram<span className="sr-only"> (opens in a new tab)</span></a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={s.smallLink}>Facebook<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form + what to send ── */}
      <section id="contact-form" className={`${co.sec} ${co.ivory}`} aria-labelledby="contact-form-title">
        <div className={`container ${s.formWrap}`}>
          <div className={s.guide}>
            <p className={co.kicker}>Get the right answer first time</p>
            <h2>What to tell us</h2>
            <p>Include these and we can usually reply with the car and the price straight away.</p>
            <ol className={s.checklist}>
              <li><span><strong>From and to</strong><small>Hotel, address or airport, for both ends.</small></span></li>
              <li><span><strong>Date and time</strong><small>And your flight number for an airport pickup.</small></span></li>
              <li><span><strong>Passengers and bags</strong><small>How many people, suitcases and child seats.</small></span></li>
              <li><span><strong>One way or return</strong><small>And any stops on the way.</small></span></li>
            </ol>
            <dl className={s.facts}>
              <div><dt><Clock {...I} size={14} /> Hours</dt><dd>24/7, every day</dd></div>
              <div><dt><Languages {...I} size={14} /> Languages</dt><dd>Arabic, English, Urdu, Hindi</dd></div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ── Quick answers ── */}
      <section className={co.sec} aria-labelledby="contact-quick">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>Quick answers</p>
            <h2 id="contact-quick">You might find it here first</h2>
          </header>
          <ul className={s.quick}>
            <li><Link href="/prices" className={s.quickCard}><Tag {...I} /><strong>Prices</strong><small>Fares for our main routes.</small></Link></li>
            <li><Link href="/book-online" className={s.quickCard}><CalendarClock {...I} /><strong>Book online</strong><small>Send a booking request in a few steps.</small></Link></li>
            <li><Link href="/fleet" className={s.quickCard}><Car {...I} /><strong>Our fleet</strong><small>Which car fits your group and luggage.</small></Link></li>
            <li><Link href="/faqs" className={s.quickCard}><HelpCircle {...I} /><strong>FAQs</strong><small>Borders, payment, waiting time and more.</small></Link></li>
          </ul>
        </div>
      </section>

      <section className={co.final}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>Already know your trip?</h2>
            <p>Send the route and date on WhatsApp, or pay for a confirmed booking online.</p>
            <div className={co.btns}>
              <a href={waLink("Hi Gulf Trip Service, I'd like to book a trip.")} data-wa-cta="closing-cta" target="_blank" rel="noopener noreferrer" className={co.wa}>
                <WhatsAppIcon size={17} /> Book on WhatsApp
              </a>
              <Link href="/pay-online" className={co.ghostLight}><CreditCard {...I} size={17} /> Pay online</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
