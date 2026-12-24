import {
  ArrowRight,
  CalendarDays,
  FileCheck2,
  Landmark,
} from "lucide-react";
import './Services.css';
import FAQ from './FAQ';

const services = [
  {
    slug: 'umrah',     number: '01', title: 'Umrah Packages',
    description: 'Comfortable and guided Umrah journeys for all travelers.',
    duration: '9–12 days', image: '/umrah-package.jpg', imagePosition: '50% 50%', imageAlt: 'Pilgrims gathered around the Kaaba in Makkah', icon: 'kaaba',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Kaaba2.JPG',
    imageCredit: 'Aiman titi / Wikimedia Commons',
    imageLicense: 'CC BY-SA 3.0',
    imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    imageChange: 'Resized for display',
    features: ['Hotels in Makkah & Madinah', 'Full transportation', 'Guided ziyarah tours'],
    overview: 'Travel with confidence through every stage of Umrah. Our team handles accommodation, airport transfers, local transport, visa support, and guided visits to important sites.',
    includes: ['Visa and document assistance', '4 or 5-star hotel options', 'Makkah and Madinah transfers', 'Daily group guidance', 'Ziyarat in Makkah and Madinah', '24/7 on-ground support'],
    idealFor: 'Families, first-time pilgrims, and small groups seeking a calm, organized journey.',
  },
  {
    slug: 'hajj', number: '02', title: 'Hajj Programs',
    description: 'Structured and compliant Hajj programs with full support.',
    duration: '20–30 days', image: '/hajj-package.jpg', imagePosition: '50% 50%', imageAlt: 'Pilgrims performing tawaf around the Kaaba during Hajj', icon: 'calendar',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Pilgrims_begin_this_year%27s_Hajj_rituals_with_a_circumambulation_of_the_Kaaba_(2025)_(2).jpg',
    imageCredit: 'Saudi Press Agency / Wikimedia Commons',
    imageLicense: 'CC BY-SA 4.0',
    imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    imageChange: 'Resized for display',
    features: ['Tent arrangements (Mina–Arafah)', 'Experienced mutawwif', 'Full movement management'],
    overview: 'Our Hajj programs provide clear preparation, experienced leadership, and dependable movement management from arrival through the final rites.',
    includes: ['Pre-departure orientations', 'Licensed Hajj support team', 'Mina and Arafah arrangements', 'Accommodation and meals', 'Religious guidance', 'Complete movement coordination'],
    idealFor: 'Pilgrims who value structured schedules and an experienced group leader throughout Hajj.',
  },
  {
    slug: 'visa', number: '03', title: 'Visa & Documentation',
    description: 'Practical guidance for visa applications and travel documentation.',
    duration: 'Timing varies', image: '/visa-documents.svg', imagePosition: '50% 50%', imageAlt: 'Illustration of a passport and travel document with an approval mark', icon: 'file',
    features: ['Application guidance', 'Document verification', 'Family & senior assistance'],
    overview: 'Get step-by-step guidance with document checks and visa applications for individuals and families. Processing times and decisions are set by the relevant authorities.',
    includes: ['Visa eligibility check', 'Document review', 'Passport requirement guidance', 'Application preparation', 'Family application support', 'Status updates'],
    idealFor: 'Individuals and families who need accurate, timely documentation support.',
  },
];

function ServiceIcon({ type }) {
  if (type === 'kaaba') return <Landmark size={24} />;
  if (type === 'file') return <FileCheck2 size={24} />;
  return <CalendarDays size={24} />;
}

function ImageCredit({ service }) {
  if (!service.imageCredit) return null;

  return (
    <span className="image-credit">
      <a href={service.imageSource} target="_blank" rel="noreferrer">
        {service.imageCredit}
      </a>
      <a href={service.imageLicenseUrl} target="_blank" rel="noreferrer">
        {service.imageLicense}
      </a>
      <span>{service.imageChange}</span>
    </span>
  );
}

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">OUR SERVICES</span>
          <h2>Everything You Need for a<br className="services-desktop-break" /> Safe &amp; Seamless Pilgrimage</h2>
          <p>From travel logistics to spiritual guidance, our services are designed to ensure your journey remains comfortable, meaningful, and stress-free.</p>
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
                <ImageCredit service={service} />
              </div>
              <div className="service-body">
                <div className="service-title-row"><span className="service-icon"><ServiceIcon type={service.icon} /></span><span className="duration"><CalendarDays size={14} /> {service.duration}</span></div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul>{service.features.map((feature) => <li key={feature}><span className="check-mark">✓</span>{feature}</li>)}</ul>
                <a href={`#services/${service.slug}`} className="text-link">See Details <ArrowRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-page-hero">
        <div className="services-page-hero-inner">
          <span className="eyebrow">OUR SERVICES</span>
          <h1>Plan Every Step of Your <em>Sacred Journey</em></h1>
          <p>Complete pilgrimage support, clear arrangements, and experienced guidance from preparation to return.</p>
        </div>
      </section>
      <Services />
      <FAQ />
    </div>
  );
}

export function ServiceDetail({ slug }) {
  const service = services.find((item) => item.slug === slug) || services[0];

  return (
    <div className="service-detail-page">
      <section
        className="service-detail-hero"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(4,55,40,.94), rgba(4,55,40,.52)), url("${service.image}")` }}
      >
        <div className="service-detail-hero-inner">
          <a className="back-link" href="#services">← All Services</a>
          <span className="eyebrow">SERVICE {service.number}</span>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <div className="detail-duration"><CalendarDays size={17} /> {service.duration}</div>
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
          <ImageCredit service={service} />
        </div>
        <div className="service-detail-copy">
          <span className="eyebrow">JOURNEY OVERVIEW</span>
          <h2>Designed for comfort and confidence</h2>
          <p>{service.overview}</p>
          <h3>What is included</h3>
          <ul>
            {service.includes.map((item) => (
              <li key={item}><span className="check-mark">✓</span>{item}</li>
            ))}
          </ul>
          <p className="ideal-for"><strong>Ideal for:</strong> {service.idealFor}</p>
          <a className="detail-contact-button" href="#contact">Request This Service <ArrowRight size={16} /></a>
        </div>
      </section>
      <div className="service-detail-faq">
        <FAQ />
      </div>
    </div>
  );
}
