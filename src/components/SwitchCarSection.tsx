import { ArrowLeftRight, Car, CircleCheck, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import type { SwitchCarData } from "@/lib/switchCar";
import s from "./SwitchCarSection.module.css";

/** "Switch Car with Less Cost" (Riyadh ↔ Kuwait only). Data: lib/switchCar. */
function bold(text: string): React.ReactNode[] {
  return text.split(/\*\*([^*]+)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export default function SwitchCarSection({ data: d, className = "" }: { data: SwitchCarData; className?: string }) {
  const img = d.car.image;
  return (
    <section id="switch-car" className={`section ${s.section} ${className}`} aria-labelledby="switch-car-h" data-route={d.gaRoute}>
      <div className="container">
        <div className={s.grid}>
          <div>
            <span className={s.eyebrow}><ArrowLeftRight size={15} aria-hidden="true" /> {d.eyebrow}</span>
            <h2 id="switch-car-h" className={s.h2}>{d.heading}</h2>
            <p className={s.intro}>{bold(d.intro)}</p>
            <ul className={s.points}>
              {d.points.map((p) => <li key={p}><CircleCheck size={17} aria-hidden="true" /> {p}</li>)}
            </ul>
            <ol className={s.steps}>
              {d.steps.map((st, i) => (
                <li key={st.title}>
                  <span className={s.num}>{i + 1}</span>
                  <strong>{st.title}</strong>
                  <small>{st.body}</small>
                </li>
              ))}
            </ol>
          </div>
          <article className={s.card}>
            <div className={s.media}>
              {img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 1023px) calc(100vw - 32px), 400px" width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async" />
              ) : (
                <div className={s.slot} aria-hidden="true"><Car size={44} strokeWidth={1.5} /></div>
              )}
            </div>
            <div className={s.body}>
              <h3 className={s.name}>{d.car.name}</h3>
              <p className={s.spec}><Users size={16} aria-hidden="true" /> {d.car.passengers}</p>
              <p className={s.price}><strong>{d.priceLabel}</strong> <span>{d.priceUnit}</span></p>
              <a href={waLink(d.waText)} data-wa-cta="switch-car" data-vehicle={d.car.name} target="_blank" rel="noopener noreferrer" className={s.wa}>
                <WhatsAppIcon size={17} /> {d.waLabel}
              </a>
              <p className={s.note}>{d.note}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
