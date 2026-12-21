"use client";

import { useEffect, useId, useState } from "react";
import { CalendarDays, Car, MapPin, MapPinned } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import { UAE_UI, type UaeLocale } from "@/lib/uae/ui";
import s from "./UaeBookForm.module.css";

/**
 * Compact hero form for the UAE route pages (Dec 2026 brief): Pickup,
 * Drop-off, Date, Vehicle and one "Get price on WhatsApp" button. Nothing is
 * stored or sent to our servers: the button opens WhatsApp with the trip
 * written out ("Hi, I want to book {route} in {vehicle} ({price})").
 *
 * Links anywhere on the page with data-booking-fill and data-fill-to /
 * data-fill-from / data-fill-vehicle fill these fields; their own
 * href="#book" scrolls here (same contract as HeroSearchBar).
 *
 * Plain inputs with a <datalist> of the page's own places, so the page
 * ships no search index. GA4: data-track-form="booking" (form_start) and
 * data-wa-cta="uae-form" on the button.
 */

export type FormVehicle = { value: string; name: string; price: string | null };

type Props = {
  route: string;
  from: string;
  to: string;
  vehicles: FormVehicle[];
  suggestions: string[];
  /** "dark" for navy / photo heroes, "light" for ivory ones. */
  tone?: "dark" | "light";
  /** "bar": one row on wide screens; "stack": 2 × 2. */
  layout?: "bar" | "stack";
  title?: string;
  locale?: UaeLocale;
};

export default function UaeBookForm({ route, from: from0, to: to0, vehicles, suggestions, tone = "light", layout = "stack", title, locale = "en" }: Props) {
  const t = UAE_UI[locale];
  const uid = useId();
  const [from, setFrom] = useState(from0);
  const [to, setTo] = useState(to0);
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [min, setMin] = useState<string | undefined>(undefined);

  useEffect(() => {
    const d = new Date();
    setMin(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("[data-booking-fill]") as HTMLElement | null;
      if (!a) return;
      if (a.dataset.fillTo) setTo(a.dataset.fillTo);
      if (a.dataset.fillFrom) setFrom(a.dataset.fillFrom);
      if (a.dataset.fillVehicle) setVehicle(a.dataset.fillVehicle);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const v = vehicles.find((x) => x.value === vehicle);
  const message = [
    v ? t.waBook(route, v.name, v.price) : t.waPrice(route),
    from ? `${t.fLinePickup}: ${from}` : null,
    to ? `${t.fLineDropoff}: ${to}` : null,
    date ? `${t.fLineDate}: ${date}` : null,
  ].filter(Boolean).join("\n");

  return (
    <form
      data-track-form="booking"
      className={`${s.form} ${tone === "dark" ? s.dark : s.light} ${layout === "bar" ? s.bar : s.stack}`}
      onSubmit={(e) => { e.preventDefault(); window.open(waLink(message), "_blank", "noopener"); }}
    >
      {title && <p className={s.title}>{title}</p>}
      <div className={s.grid}>
        <label className={s.field}>
          <span className={s.label}><MapPin size={13} aria-hidden="true" /> {t.fPickup}</span>
          <input className={s.input} value={from} onChange={(e) => setFrom(e.target.value)} list={`${uid}-places`} autoComplete="off" placeholder={t.fPlaceholder} />
        </label>
        <label className={s.field}>
          <span className={s.label}><MapPinned size={13} aria-hidden="true" /> {t.fDropoff}</span>
          <input className={s.input} value={to} onChange={(e) => setTo(e.target.value)} list={`${uid}-places`} autoComplete="off" placeholder={t.fPlaceholder} />
        </label>
        <label className={s.field}>
          <span className={s.label}><CalendarDays size={13} aria-hidden="true" /> {t.fDate}</span>
          <input className={s.input} type="date" value={date} min={min} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className={s.field}>
          <span className={s.label}><Car size={13} aria-hidden="true" /> {t.fVehicle}</span>
          <select className={s.input} value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
            <option value="">{t.fAnyCar}</option>
            {vehicles.map((x) => (
              <option key={x.value} value={x.value}>{x.name} · {x.price ?? t.fQuote}</option>
            ))}
          </select>
        </label>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" data-wa-cta="uae-form" className={s.btn}>
          <WhatsAppIcon size={18} /> <span>{t.fButton}</span>
        </a>
      </div>
      <datalist id={`${uid}-places`}>
        {suggestions.map((x) => <option key={x} value={x} />)}
      </datalist>
      <p className={s.note}>{t.fNote}</p>
    </form>
  );
}
