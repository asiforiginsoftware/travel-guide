import FAQ from "../components/sections/FAQ";
import Services from "../components/sections/Services";

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-page-hero">
        <div className="services-page-hero-inner">
          <span className="eyebrow">OUR SERVICES</span>
          <h1>
            Plan Every Step of Your <em>Sacred Journey</em>
          </h1>
          <p>
            Complete pilgrimage support, clear arrangements, and experienced guidance from preparation to return.
          </p>
        </div>
      </section>
      <Services />
      <FAQ />
    </div>
  );
}
