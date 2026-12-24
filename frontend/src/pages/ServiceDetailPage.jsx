import { ArrowRight, CalendarDays } from "lucide-react";
import FAQ from "../components/sections/FAQ";
import ServiceImageCredit from "../components/ui/ServiceImageCredit";
import services from "../data/services";

export default function ServiceDetailPage({ slug }) {
  const service = services.find((item) => item.slug === slug) || services[0];

  return (
    <div className="service-detail-page">
      <section
        className="service-detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(4,55,40,.94), rgba(4,55,40,.52)), url("${service.image}")`,
        }}
      >
        <div className="service-detail-hero-inner">
          <a className="back-link" href="#services">← All Services</a>
          <span className="eyebrow">SERVICE {service.number}</span>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <div className="detail-duration">
            <CalendarDays size={17} /> {service.duration}
          </div>
        </div>
      </section>

      <section className="service-detail-content">
        <div className="service-detail-image">
          <img
            src={service.image}
            alt={service.imageAlt}
            fetchPriority="high"
            style={{ objectPosition: service.imagePosition }}
          />
          <ServiceImageCredit service={service} />
        </div>

        <div className="service-detail-copy">
          <span className="eyebrow">JOURNEY OVERVIEW</span>
          <h2>Designed for comfort and confidence</h2>
          <p>{service.overview}</p>
          <h3>What is included</h3>
          <ul>
            {service.includes.map((item) => (
              <li key={item}>
                <span className="check-mark">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="ideal-for">
            <strong>Ideal for:</strong> {service.idealFor}
          </p>
          <a className="detail-contact-button" href="#contact">
            Request This Service <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <div className="service-detail-faq">
        <FAQ />
      </div>
    </div>
  );
}
