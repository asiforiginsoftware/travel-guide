import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import UmrahPackages from "../components/sections/UmrahPackages";
import Process from "../components/sections/Process";
import FAQ from "../components/sections/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <UmrahPackages />
      <Process />
      <FAQ />
    </>
  );
}
