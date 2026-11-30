import Link from "@/components/IntentLink";
import Image from "next/image";
import styles from "./VehiclesSection.module.css";

const vehicles = [
  {
    id: 1,
    slug: "toyota-camry",
    name: "Toyota Camry",
    category: "Standard",
    image: "/fleet/toyota-camry.avif",
    objectPosition: "center 62%",
    desc1: "Smooth, fuel-efficient rides perfect for city commutes and airport transfers — dependable comfort every trip.",
    desc2:
      "Best suited for <strong>solo travelers &amp; small groups</strong> seeking reliability.",
    tags: ["4 Seater", "AC/Heater", "3 Bags"],
  },
  {
    id: 2,
    slug: "lexus-es",
    name: "Lexus ES",
    category: "Premium",
    image: "/images/chauffeur.jpg",
    objectPosition: "center 30%",
    desc1: "Premium leather interior with whisper-quiet cabin, turning every journey into a first-class experience.",
    desc2:
      "Best suited for <strong>executives &amp; couples</strong> who value refined comfort.",
    tags: ["4 Seater", "AC/Heater", "3 Bags", "Leather Seats"],
  },
  {
    id: 3,
    slug: "gmc-yukon",
    name: "GMC Yukon",
    category: "SUV",
    image: "/fleet/gmc-yukon-at4.avif",
    objectPosition: "center 55%",
    desc1: "Commanding 7-seat SUV with generous cargo room — built for long journeys and rugged road conditions.",
    desc2:
      "Best suited for <strong>families &amp; groups</strong> exploring inter-city destinations.",
    tags: ["7 Seater", "AC/Heater", "5 Bags"],
  },
  {
    id: 4,
    slug: "mercedes-s-class",
    name: "Mercedes S-Class",
    category: "Luxury",
    image: "/images/Mercedes S-Class.webp",
    objectPosition: "center center",
    alt: "Mercedes S-Class luxury chauffeur car for Gulf travel",
    desc1: "Iconic luxury sedan with massage seats, ambient lighting, and executive-class privacy on the road.",
    desc2:
      "Best suited for <strong>VIP travelers &amp; special occasions</strong> demanding the finest.",
    tags: ["4 Seater", "AC/Heater", "3 Bags", "Massage Seats"],
  },
  {
    id: 5,
    slug: "bmw-7-series",
    name: "BMW 7 Series",
    category: "Luxury",
    image: "/images/BMW 7 Series.webp",
    objectPosition: "center center",
    alt: "BMW 7 Series luxury chauffeur car for Gulf travel",
    desc1: "Dynamic performance meets handcrafted luxury — a bold, elegant ride for the discerning traveler.",
    desc2:
      "Best suited for <strong>professionals &amp; luxury seekers</strong> who appreciate prestige.",
    tags: ["4 Seater", "AC/Heater", "3 Bags", "Premium Sound"],
  },
  {
    id: 6,
    slug: "toyota-hiace",
    name: "Toyota HiAce",
    category: "Van",
    image: "/fleet/toyota-hiace.avif",
    objectPosition: "center 58%",
    desc1: "Spacious 12-passenger van with enormous luggage capacity — the ultimate group travel solution.",
    desc2:
      "Best suited for <strong>large groups &amp; full Umrah party transfers</strong> all together.",
    tags: ["12 Seater", "AC/Heater", "10 Bags"],
  },
];

export default function VehiclesSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        {/* Section header */}
        <div className="section-header centered">
          <h2 className="section-title">Choose Your Car with Driver: Sedan, SUV or Van</h2>
          <p className="section-subtitle">
            From an efficient sedan for a solo airport run to a chauffeur-driven executive car or a full-size van for
            the whole group — every vehicle is hand-picked, professionally maintained, and driven by a licensed
            chauffeur.
          </p>
        </div>

        {/* Vehicle grid */}
        <div className={styles.grid}>
          {vehicles.map((car) => (
            <div key={car.id} className={styles.card} tabIndex={0}>
              <div className={styles.imageWrapper}>
                <Image
                  src={car.image}
                  alt={car.alt ?? `${car.name} — ${car.category} vehicle`}
                  fill
                  className={styles.image}
                  style={{ objectPosition: car.objectPosition }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className={styles.badge}>{car.category}</span>
              </div>
              <div className={styles.tagsRow}>
                {car.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
              <div className={styles.content}>
                <h3 className={styles.name}>{car.name}</h3>
                <p
                  className={styles.desc}
                  dangerouslySetInnerHTML={{ __html: car.desc1 }}
                />
                <p
                  className={styles.desc}
                  dangerouslySetInnerHTML={{ __html: car.desc2 }}
                />
                <div className={styles.spacer} />
                <Link
                  href={`/book-online?vehicle=${car.slug}&vehicleName=${encodeURIComponent(car.name)}`}
                  className={styles.cta}
                >
                  Book Now
                  <span className={styles.ctaArrow}>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/fleet" className="btn btn-secondary">
            Explore Our Fleet
          </Link>
        </div>
      </div>
    </section>
  );
}
