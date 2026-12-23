import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import Services, { ServiceDetail, ServicesPage } from "./assets/components/Services";
import WhyChooseUs from "./assets/components/WhyChooseUs";
import UmrahPackages from "./assets/components/UmrahPackages";
import Process from "./assets/components/Process";
import FAQ from "./assets/components/FAQ";
import Footer from "./assets/components/Footer";

export default function App() {
  const getRoute = () => {
    const hash = window.location.hash.slice(1);
    if (hash === "services" || hash.startsWith("services/")) return hash;
    return "home";
  };

  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const updateRoute = () => {
      const nextRoute = getRoute();
      setRoute(nextRoute);
      window.requestAnimationFrame(() => {
        const hash = window.location.hash.slice(1);
        if (nextRoute === "home" && hash && document.getElementById(hash)) {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        }
      });
    };

    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    if (route === "home") {
      const hash = window.location.hash.slice(1);
      if (hash && hash !== "home") {
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        });
      }
    }
  }, [route]);

  const isServiceRoute = route === "services" || route.startsWith("services/");
  const detailSlug = route.startsWith("services/") ? route.split("/")[1] : null;

  return (
    <div className="travel-site">
      <Navbar isServicePage={isServiceRoute} />
      <main>
        {route === "home" && (
          <>
            <Hero />
            <Services />
            <WhyChooseUs />
            <UmrahPackages />
            <Process />
            <FAQ />
          </>
        )}
        {route === "services" && <ServicesPage />}
        {detailSlug && <ServiceDetail slug={detailSlug} />}
      </main>
      <Footer />
    </div>
  );
}
