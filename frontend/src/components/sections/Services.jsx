import {
  ArrowRight,
  CalendarDays,
  FileCheck2,
  Landmark,
} from "lucide-react";
import services from "../../data/services";
import ServiceImageCredit from "../ui/ServiceImageCredit";

function ServiceIcon({ type }) {
  if (type === "kaaba") return <Landmark size={24} />;
  if (type === "file") return <FileCheck2 size={24} />;
  return <CalendarDays size={24} />;
}

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR SERVICES</span>
          <h2>
            Everything You Need for a
            <br className="services-desktop-break" /> Safe &amp; Seamless Pilgrimage
          </h2>
          <p>
            From travel logistics to spiritual guidance, our services are designed to ensure your journey remains comfortable, meaningful, and stress-free.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: service.imagePosition }}
                />
                <span className="service-number">{service.number}</span>
                <ServiceImageCredit service={service} />
              </div>

              <div className="service-body">
                <div className="service-title-row">
                  <span className="service-icon">
                    <ServiceIcon type={service.icon} />
                  </span>
                  <span className="duration">
                    <CalendarDays size={14} /> {service.duration}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul>
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span className="check-mark">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href={`#services/${service.slug}`} className="text-link">
                  See Details <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
