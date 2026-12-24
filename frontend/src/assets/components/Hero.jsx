import { ArrowUpRight } from "lucide-react";
import "./Hero.css";

export default function Hero() {
  return (
    <>
      <section className="qibla-hero" id="home">
        <div className="qibla-hero-content">
          <span className="qibla-arabic-badge" lang="ar" dir="rtl">
            لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ
          </span>
          <h1>
            Begin Your Sacred Journey
            <br />
            with Peace of Mind
          </h1>
          <p className="qibla-hero-description">
            Experience a seamless and spiritually enriching pilgrimage with
            expert guidance, premium
            <br className="qibla-desktop-break" /> accommodations, and fully
            transparent arrangements.
          </p>
          <div className="qibla-hero-actions">
            <div className="qibla-trust-section">
              <div className="qibla-avatar-group" aria-hidden="true">
                <img src="https://i.pravatar.cc/100?img=12" alt="" />
                <img src="https://i.pravatar.cc/100?img=13" alt="" />
                <img src="https://i.pravatar.cc/100?img=14" alt="" />
              </div>
              <span>Trusted by 12k+ Pilgrims</span>
            </div>
            <a className="qibla-hero-button" href="#umrah-packages">
              View Packages <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <a
          className="qibla-photo-credit"
          href="https://commons.wikimedia.org/wiki/File:The_Kaaba_during_Hajj_-_edited.jpg"
          target="_blank"
          rel="noreferrer"
        >
          Photo: Adli Wahid / Wikimedia Commons (CC BY-SA 4.0)
        </a>
      </section>
    </>
  );
}
