import "./App.css";
import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import WhyChooseUs from "./assets/components/WhyChooseUs";
import Process from "./assets/components/Process";
import Footer from "./assets/components/Footer";

export default function App() {
  return (
    <div className="travel-site">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <Process />
      </main>
      <Footer />
    </div>
  );
}
