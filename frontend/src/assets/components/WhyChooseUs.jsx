
import "./WhyChooseUs.css";

const benefits = [
    {
        icon: "license",
        title: "Licensed & Reliable",
        description:
            "Travel confidently with a licensed, transparent, and compliant Hajj & Umrah provider.",
    },
    {
        icon: "hotel",
        title: "Comfortable Accommodations",
        description:
            "Stay with trusted hotel partners near the holy mosques for easy access and comfort.",
    },
    {
        icon: "guide",
        title: "Expert Tour Guidance",
        description:
            "Experienced mutawif and tour leaders guide your journey with spiritual briefings.",
    },
    {
        icon: "travel",
        title: "Hassle-Free Travel",
        description:
            "Complete support for visas, transport, documentation, and logistics.",
    },
];

function BenefitIcon({ type }) {
    const paths = {
        license: (
            <>
                <rect x="5" y="3" width="14" height="17" rx="1" />
                <path d="M9 7h6M9 10h6M9 13h2M14 13h1M9 16h6" />
            </>
        ),
        hotel: (
            <>
                <path d="M3 20V5h18v15M1 20h22M7 5V2h10v3M8 9h2v2H8zM14 9h2v2h-2zM8 14h2v2H8zM14 14h2v2h-2zM11 20v-4h2v4" />
            </>
        ),
        guide: (
            <>
                <path d="M5 13v-2a7 7 0 0 1 14 0v2" />
                <rect x="3" y="12" width="4" height="7" rx="2" />
                <rect x="17" y="12" width="4" height="7" rx="2" />
                <path d="M19 19c0 2-2 3-5 3h-2" />
            </>
        ),
        travel: (
            <>
                <rect x="4" y="7" width="16" height="13" rx="2" />
                <path d="M9 7V4h6v3M4 11h16M9 11v3M15 11v3M9 20v2M15 20v2" />
            </>
        ),
    };

    return (
        <div className="benefit-icon">
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                {paths[type]}
            </svg>
        </div>
    );
}

const WhyChooseUs = () => {
    return (
        <section className="why-section" id="why-us">
            <div className="why-container">

                <div className="why-content">
                    <span className="why-label">WHY CHOOSE US</span>

                    <h2>
                        Where Comfort, Guidance,
                        <br />
                        and Spiritual Care Come
                        <br />
                        Together
                    </h2>

                    <p className="why-description">
                        From preparation to your return home, our services
                        prioritise safety, clarity, and genuine care. These key
                        benefits help ensure that every pilgrim feels supported
                        at every moment of the journey.
                    </p>

                    <div className="benefits-grid">
                        {benefits.map((item) => (
                            <div className="benefit-card" key={item.title}>
                                <BenefitIcon type={item.icon} />

                                <div className="benefit-info">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="why-image-wrapper">
                    <img
                        src="hajj-package.jpg"
                        alt="Pilgrims praying together in a mosque"
                    />
                </div>

            </div>

            <div className="ornament-divider">
                <span />
                <div className="ornament-kaaba">
                    <svg viewBox="0 0 30 25" fill="currentColor" aria-hidden="true">
                        <path d="M3 8 15 3l12 5v12l-12 4L3 20z" />
                        <path d="m3 8 12 5 12-5M15 13v11" fill="none"
                            stroke="#fafafa" strokeWidth="1" />
                        <path d="m3 11 12 5 12-5" fill="none"
                            stroke="#fafafa" strokeWidth="1" />
                    </svg>
                </div>
                <span />
            </div>
        </section>
    );
};

export default WhyChooseUs;
