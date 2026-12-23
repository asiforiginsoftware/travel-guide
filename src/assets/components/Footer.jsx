import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2>Travel Guide</h2>
                    <p>
                        Trusted Hajj &amp; Umrah services designed for comfort, clarity, and peace of mind.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>Company</h3>
                    <a href="#about">About Us</a>
                    <a href="#services">Our Services</a>
                    <a href="#about">Why Choose Us</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-column">
                    <h3>Packages</h3>
                    <a href="#services/umrah">Umrah Packages</a>
                    <a href="#services/hajj">Hajj Programs</a>
                    <a href="#services">Group Departures</a>
                    <a href="#services">Private Family Trips</a>
                    <a href="#services">Senior-Friendly Support</a>
                </div>

                <div className="footer-column">
                    <h3>Resources</h3>
                    <a href="#services">FAQ</a>
                    <a href="#services">Travel Guide</a>
                    <a href="#services">Requirements &amp; Documents</a>
                </div>

                <div className="footer-column footer-address">
                    <h3>Office Address</h3>
                    <p>Abdul Muhsin Street 70,<br />Makkah Al-Mukarramah, KSA</p>
                </div>

                <div className="footer-column">
                    <h3>Contacts</h3>
                    <a href="tel:+128883456789">
                        +12-888-3456-789
                    </a>
                    <a href="mailto:support@qibla.com">
                        support@qibla.com
                    </a>
                </div>

                <div className="footer-column">
                    <h3>Socials</h3>
                    <div className="social-icons">
                        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="11" fill="currentColor" />
                                <path d="M13.6 20v-7h2.35l.35-2.72H13.6V8.54c0-.79.22-1.33 1.35-1.33h1.44V4.78c-.25-.03-1.1-.1-2.1-.1-2.08 0-3.5 1.27-3.5 3.62v1.98H8.44V13h2.35v7h2.81Z" fill="#191919" />
                            </svg>
                        </a>
                        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="18" cy="6.5" r="1" fill="currentColor" stroke="none" />
                            </svg>
                        </a>
                        <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">
                            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                                <path d="M19.6 7.1a6.1 6.1 0 0 1-3.7-1.2v8.2a5.5 5.5 0 1 1-4.8-5.45v3.05a2.5 2.5 0 1 0 1.8 2.4V2.8h3.05a6.1 6.1 0 0 0 3.65 3.1v1.2Z" />
                            </svg>
                        </a>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <div className="footer-line" aria-hidden="true">
                    <span />
                    <svg className="footer-emblem" viewBox="0 0 28 28">
                        <path d="m2 8 12-4 12 4-12 4L2 8Zm0 4 12 4 12-4v9l-12 4-12-4v-9Zm5 1v2l2 .7v-2L7 13Zm0 5 2 .7v-2L7 16v2Zm12-4v2l2-.7v-2l-2 .7Zm0 4v2l2-.7v-2l-2 .7Z" fill="currentColor" />
                    </svg>
                    <span />
                </div>
                <div className="footer-bottom-content">
                    <p>© Qibla. Powered by Kitpixel</p>
                    <p>Licensed Hajj &amp; Umrah Operator — Ministry of Religious Affairs</p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
