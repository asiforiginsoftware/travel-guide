
import { useState } from "react";
import {
    BedDouble,
    Building2,
    CalendarDays,
    Globe,
    Mountain,
    Phone,
    Menu,
    X,
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", icon: BedDouble, href: "/" },
        { name: "Umrah Packages", icon: Building2, href: "/umrah/" },
        { name: "Hajj Packages", icon: Mountain, href: "/hajj/" },
        { name: "Blog", icon: CalendarDays, href: "/blog/" },
        { name: "Amax Offices", icon: Globe, href: "/offices/" },
        { name: "Contact", icon: Phone, href: "/contact/" },
    ];

    return (
        <header className="amax-header">
            <div className="amax-container">

                <div className="amax-top">
                    <a href="/" className="amax-logo">
                        <span className="logo-symbol" aria-hidden="true">△</span>
                        <span>TRAVEL GUIDE</span>
                    </a>

                    <div className="amax-right">
                        <div className="trust-row" aria-label="Travel accreditations and customer care">
                            <span className="tico-logo">tico.ca</span>
                            <span className="iata-logo"><span aria-hidden="true">✈</span> IATA</span>
                            <a href="tel:+14165995200" className="phone-link">
                                <Phone size={15} aria-hidden="true" />
                                +1 (416) 599-5200
                            </a>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="mobile-menu-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={menuOpen}
                        aria-controls="main-navigation"
                    >
                        {menuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                <nav
                    id="main-navigation"
                    className={`amax-nav ${menuOpen ? "active" : ""}`}
                    aria-label="Main"
                >
                    <ul>
                        {navLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="nav-link"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

            </div>
        </header>
    );
}

export default Navbar;
