import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2, Plane, Utensils, X } from "lucide-react";

const featureIcons = [Building2, Utensils, Plane];
const arch = "M0,1 V0.34 C0,0.17 0.27,0.11 0.5,0 C0.73,0.11 1,0.17 1,0.34 V1 Z";

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PackageDates({ pkg }) {
  if (!pkg.departure_date || !pkg.return_date) {
    return <p className="journey journey-open">{pkg.dates}</p>;
  }

  return (
    <dl className="journey">
      <div><dt>Departs</dt><dd>{formatDate(pkg.departure_date)}</dd></div>
      <Plane size={16} aria-hidden="true" />
      <div><dt>Returns</dt><dd>{formatDate(pkg.return_date)}</dd></div>
    </dl>
  );
}

function FeatureList({ features }) {
  return (
    <ul className="features">
      {features.map((item, index) => {
        const Icon = featureIcons[index] ?? Building2;
        return (
          <li key={item}>
            <Icon size={16} className="feature-icon" aria-hidden="true" />
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

function PackageDetails({ pkg, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="package-dialog"
      aria-labelledby="package-dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" onClick={() => dialog.current.close()} aria-label="Close details">
          <X size={20} />
        </button>
        {pkg.category && <p className="package-category">{pkg.category}</p>}
        <h3 id="package-dialog-title">{pkg.title}</h3>
        <PackageDates pkg={pkg} />
        <p className="dialog-text">{pkg.details || pkg.description}</p>
        <FeatureList features={pkg.features ?? []} />
        <a href="#contact" className="btn-details" onClick={() => dialog.current.close()}>
          Ask about this package <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </dialog>
  );
}

export default function UmrahPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPackages() {
      try {
        const response = await fetch("/api/packages", {
          headers: { Accept: "application/json" },
          cache: "no-store",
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
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <clipPath id="mihrab" clipPathUnits="objectBoundingBox">
          <path d={arch} />
        </clipPath>
      </svg>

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
          {packages.map((pkg) => (
            <article key={pkg.id} className="package-card">
              <div className="card-arch">
                <div
                  className="card-media"
                  style={pkg.image ? { "--cover": `url("${pkg.image}")` } : undefined}
                  aria-hidden="true"
                />
                <svg className="arch-line" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
                  <path d={arch} />
                </svg>
              </div>

              <div className="card-content">
                {pkg.category && <p className="package-category">{pkg.category}</p>}
                <h3>{pkg.title}</h3>
                <ul className="card-tags">
                  {(pkg.tags ?? []).map((tag) => (
                    <li key={tag} className="tag">{tag}</li>
                  ))}
                </ul>
                <p className="description">{pkg.description}</p>
                <PackageDates pkg={pkg} />
                <FeatureList features={pkg.features ?? []} />

                <div className="card-footer-row">
                  <div>
                    <span className="price-label">Starting from</span>
                    <span className="price-value">{pkg.price}</span>
                    {pkg.price !== "TBD" && <span className="price-unit">/ person</span>}
                  </div>
                  <div className="card-actions">
                    <button type="button" className="btn-more" onClick={() => setSelected(pkg)}>
                      View details
                    </button>
                    <a href="#contact" className="btn-details">
                      <span>Ask about this package</span>
                      <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && <PackageDetails pkg={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
