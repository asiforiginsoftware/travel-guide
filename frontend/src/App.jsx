import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash.slice(1));

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash.slice(1));

    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const isServicesPage = hash === "services";
  const detailSlug = hash.startsWith("services/")
    ? hash.split("/")[1]
    : null;
  const isServiceRoute = isServicesPage || Boolean(detailSlug);

  useEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    if (isServiceRoute) {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    if (!hash) return;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior, block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, isServiceRoute]);

  return (
    <div className="travel-site">
      <Navbar isServicePage={isServiceRoute} />
      <main>
        {isServicesPage ? (
          <ServicesPage />
        ) : detailSlug ? (
          <ServiceDetailPage slug={detailSlug} />
        ) : (
          <HomePage />
        )}
      </main>
      <Footer />
    </div>
  );
}
