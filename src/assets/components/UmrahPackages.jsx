import { useEffect, useState } from "react";
import { ArrowRight, Building2, Calendar, Plane, Utensils } from "lucide-react";
import "./UmrahPackages.css";

const featureIcons = [Building2, Utensils, Plane];

export default function UmrahPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPackages() {
      try {
        const response = await fetch("/api/packages", {
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) throw new Error(`Package request failed (${response.status})`);

        const data = await response.json();

        if (!Array.isArray(data)) throw new Error("Invalid packages response.");

        setPackages(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "An unexpected error occurred.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPackages();

    return () => controller.abort();
  }, []);

  return (
    <section className="packages-section" id="umrah-packages">
      <div className="packages-header">
        <span className="packages-eyebrow">Curated Pilgrimages</span>
        <h2>Sacred Journeys, Thoughtfully Arranged</h2>
        <p>
          Flexible Hajj and Umrah itineraries designed for peace of mind—so your
          focus remains entirely on worship and reflection.
        </p>
      </div>

      {loading ? (
        <p className="packages-state" role="status">Loading packages...</p>
      ) : error ? (
        <p className="packages-state error" role="alert">Could not load packages: {error}</p>
      ) : packages.length === 0 ? (
        <p className="packages-state">Umrah packages will be listed here soon.</p>
      ) : (
        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <article key={pkg.id} className="package-card">
              <div
                className="card-media"
                style={{ backgroundImage: `url(${pkg.image})` }}
                aria-hidden="true"
              />
              <div className="card-veil" aria-hidden="true" />

              <div className="card-top">
                <span className="card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="card-tags">
                  {(pkg.tags ?? []).map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card-content">
                <p className="dates">
                  <Calendar size={14} />
                  <span>{pkg.dates}</span>
                </p>
                <h2>{pkg.title}</h2>
                <p className="description">{pkg.description}</p>

                <div className="card-divider" />

                <ul className="features">
                  {(pkg.features ?? []).map((item, featureIndex) => {
                    const Icon = featureIcons[featureIndex] ?? Building2;

                    return (
                      <li key={item}>
                        <Icon size={15} className="feature-icon" />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="card-footer-row">
                  <div>
                    <span className="price-label">Starting from</span>
                    <span className="price-value">{pkg.price}</span>
                    <span className="price-unit">/ person</span>
                  </div>

                  <a href="#contact" className="btn-details">
                    <span>Ask about this package</span>
                    <ArrowRight size={16} className="btn-arrow" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}