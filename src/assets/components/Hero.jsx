import {
  ArrowUpRight,
  Check,
  Landmark,
  PlaneTakeoff,
} from "lucide-react";
import "./Hero.css";

const services = [
  {
    icon: <Landmark size={23} />,
    title: "Umrah Packages",
    text: "Thoughtfully planned pilgrimages with trusted hotels, transport, and local guidance.",
    items: ["Visa assistance", "4 & 5-star stays", "Ziyarat experiences"],
  },
  {
    icon: <MoonIcon />,
    title: "Hajj Programs",
    text: "Experienced, end-to-end support for one of life's most meaningful journeys.",
    items: ["Dedicated group leader", "Complete itinerary", "On-ground support"],
  },
  {
    icon: <PlaneTakeoff size={23} />,
    title: "Private Journeys",
    text: "Flexible travel for families, couples, and small groups built around your needs.",
    items: ["Custom departures", "Family-friendly stays", "Personal itinerary"],
  },
];

function MoonIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      <section className="qibla-hero" id="home">
        <div className="qibla-hero-content">
          <span className="qibla-arabic-badge" lang="ar" dir="rtl">
            لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
          </span>
          <h1>
            Begin Your Sacred Journey
            <br />
            with Peace of Mind
          </h1>
          <p className="qibla-hero-description">
            Experience a seamless and spiritually enriching pilgrimage with expert guidance, premium
            <br className="qibla-desktop-break" /> accommodations, and fully transparent arrangements.
          </p>
          <div className="qibla-trust-section">
            <div className="qibla-avatar-group" aria-hidden="true">
              <img src="https://i.pravatar.cc/100?img=12" alt="" />
              <img src="https://i.pravatar.cc/100?img=13" alt="" />
              <img src="https://i.pravatar.cc/100?img=14" alt="" />
            </div>
            <span>Trusted by 12k+ Pilgrims</span>
          </div>
          <a className="qibla-hero-button" href="#services">
            View Packages <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <a
          className="qibla-photo-credit"
          href="https://commons.wikimedia.org/wiki/File:The_Kaaba_during_Hajj_-_edited.jpg"
          target="_blank"
          rel="noreferrer"
        >
          Photo: Adli Wahid / Wikimedia Commons (CC BY-SA 4.0)
        </a>
      </section>

      <section className="services-section" id="services">
        <div className="page-shell">
          <div className="section-heading" id="about">
            <p className="eyebrow"><span /> Our journeys</p>
            <h2>Every detail, <em>carefully considered.</em></h2>
            <p>Choose a journey designed for clarity and comfort, with our team beside you from preparation to return.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}><Check size={14} /> {item}</li>
                  ))}
                </ul>
                <a className="service-link" href="#contact">
                  View this journey <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
