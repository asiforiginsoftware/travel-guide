
import { useState } from "react";
import {
    MapPin,
    Mail,
    Phone,
    MessageCircle,
    Send,
    Share2,
    Camera,
    Music2,
    ChevronRight,
    Plane,
} from "lucide-react";

import footerLogo from "../../../Footerlogo-150x65.png";
import "./Footer.css";

const quickLinks = [
    { label: "Hajj", href: "#hajj" },
    { label: "Hajj From Toronto", href: "#toronto-hajj" },
    { label: "Umrah", href: "#umrah" },
    { label: "Umrah From Toronto", href: "#toronto-umrah" },
    { label: "All Packages", href: "#packages" },
    { label: "Contact Us", href: "#contact" },
];

function Footer() {
    const [newsletterEmail, setNewsletterEmail] = useState("");
    const [callback, setCallback] = useState({
        name: "",
        email: "",
        mobile: "",
    });

    const [newsletterMessage, setNewsletterMessage] = useState("");
    const [callbackMessage, setCallbackMessage] = useState("");

    const handleNewsletter = (e) => {
        e.preventDefault();

        if (!newsletterEmail.trim()) return;

        setNewsletterMessage("Thank you for subscribing!");
        setNewsletterEmail("");
    };

    const handleCallback = (e) => {
        e.preventDefault();

        setCallbackMessage("Thank you! We will contact you soon.");

        setCallback({
            name: "",
            email: "",
            mobile: "",
        });
    };

    const handleChange = (e) => {
        setCallback({
            ...callback,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <footer className="amax-footer" id="contact">

            {/* NEWSLETTER */}
            <section className="newsletter-section">
                <div className="newsletter-container">

                    <div className="newsletter-heading">
                        <h2>
                            Don't Miss Our Latest News
                            <br />
                            About Umrah and Hajj
                        </h2>
                    </div>

                    <form
                        className="newsletter-form"
                        onSubmit={handleNewsletter}
                    >
                        <input
                            type="email"
                            placeholder="Add email"
                            value={newsletterEmail}
                            onChange={(e) => setNewsletterEmail(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Subscribe
                        </button>
                    </form>

                    {newsletterMessage && (
                        <p className="newsletter-success">
                            {newsletterMessage}
                        </p>
                    )}

                </div>
            </section>

            {/* MAIN FOOTER */}
            <div className="footer-main">
                <div className="footer-container">

                    {/* CONTACT INFORMATION */}
                    <div className="footer-top">

                        <div className="footer-contact">
                            <div className="map-icon">
                                <MapPin size={62} />
                            </div>

                            <div>
                                <h3>Contact Us</h3>

                                <h2>
                                    1310 Dundas Street East,
                                    <br />
                                     Unit 226,Mississauga ON
                                    <br />
                                     L4Y 2C, Canada.
                                </h2>

                                <a href="mailto:info@amaxtravel.ca">
                                    <Mail size={14} />
                                    info@flytravelguide.com
                                </a>
                            </div>
                        </div>

                        {/* PHONE */}
                        <div className="footer-phone">

                            <div className="phone-group">
                                <span>Whatsapp</span>

                                <a href="https://wa.me/14165995200">
                                    <MessageCircle size={17} />
                                    000000000000
                                </a>
                            </div>

                            <div className="phone-group">
                                <span>Or Call</span>

                                <a href="tel:4165995200">
                                    <Phone size={17} />
                                    +1 905 366 0220
                                </a>
                            </div>

                        </div>

                        {/* CALLBACK FORM */}
                        <div className="callback-section">
                            <h3>Request a Callback</h3>

                            <form
                                className="callback-form"
                                onSubmit={handleCallback}
                            >
                                <label htmlFor="callback-name">Name</label>

                                <input
                                    id="callback-name"
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={callback.name}
                                    onChange={handleChange}
                                    required
                                />

                                <label htmlFor="callback-email">Your Email</label>

                                <input
                                    id="callback-email"
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={callback.email}
                                    onChange={handleChange}
                                    required
                                />

                                <label htmlFor="callback-mobile">
                                    Mobile <span>*</span>
                                </label>

                                <input
                                    id="callback-mobile"
                                    type="tel"
                                    name="mobile"
                                    placeholder="Telephone"
                                    value={callback.mobile}
                                    onChange={handleChange}
                                    required
                                />

                                <button type="submit">
                                    Submit
                                    <Send size={17} fill="white" />
                                </button>

                                {callbackMessage && (
                                    <p className="callback-success">
                                        {callbackMessage}
                                    </p>
                                )}
                            </form>
                        </div>

                    </div>

                    <div className="footer-divider"></div>

                    {/* FOOTER BOTTOM */}
                    <div className="footer-bottom">

                        {/* BRAND */}
                        <div className="footer-brand">

                            <a href="/" className="footer-logo">
                                <img src={footerLogo} alt="Travel Guide" />
                            </a>

                            <p>
                                Trusted Travel Partner Since 1998.
                                Memorable Journeys with Seamless
                                Experience.
                            </p>

                            <div className="certifications">
                                <div className="iata">
                                    <Plane size={34} />
                                    <strong>IATA</strong>
                                </div>

                                <div className="tico">
                                    <strong>tico.ca</strong>
                                    <small>Travel Industry Council</small>
                                </div>
                            </div>

                            <small className="registration">
                                Registration # 50027257
                            </small>

                        </div>

                        {/* QUICK LINKS */}
                        <div className="footer-quick-links">
                            <h3>Quick Link</h3>

                            <div className="quick-links-grid">
                                {quickLinks.map((link) => (
                                    <a key={link.label} href={link.href}>
                                        <ChevronRight size={14} />
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* SOCIAL MEDIA */}
                        <div className="footer-social">
                            <h3>Social Media</h3>

                            <div className="social-icons">
                                <a
                                    href="https://facebook.com"
                                    aria-label="Facebook"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Share2 size={17} />
                                </a>

                                <a
                                    href="https://instagram.com"
                                    aria-label="Instagram"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Camera size={17} />
                                </a>

                                <a
                                    href="https://tiktok.com"
                                    aria-label="TikTok"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Music2 size={17} />
                                </a>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            {/* COPYRIGHT */}
            <div className="footer-copyright">
                <div className="copyright-container">

                    <p>
                        © 2026. All rights reserved Travel Guide
                    </p>

                    <div>
                        <a href="#terms">Terms of Use</a>
                        <a href="#privacy">Privacy Policy</a>
                    </div>

                </div>
            </div>

            {/* FLOATING WHATSAPP */}
            <a
                href="https://wa.me/00000000"
                className="floating-whatsapp"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with us on WhatsApp"
            >
                <MessageCircle size={29} />
            </a>

        </footer>
    );
}

export default Footer;
