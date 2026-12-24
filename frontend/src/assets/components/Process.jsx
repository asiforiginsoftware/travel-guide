
import "./Process.css";

const steps = [
    {
        id: "consultation",
        title: <>Book a Consultation</>,
        description:
            "Discuss your goals, travel plans, and preferred departure dates with our advisors.",
        icon: "calendar",
    },
    {
        id: "package",
        title: <>Confirm Your<br />Package</>,
        description:
            "Choose the right Umrah or Hajj package based on comfort level, hotel preference, and travel duration.",
        icon: "consultation",
    },
    {
        id: "documents",
        title: <>Complete Your<br />Documents</>,
        description:
            "We help you complete all requirements including visas, passports, and health documents.",
        icon: "documents",
    },
    {
        id: "journey",
        title: <>Begin Your Journey</>,
        description:
            "Travel with your group and enjoy full support, guidance, and comfortable arrangements from start to finish.",
        icon: "journey",
    },
];

const Icon = ({ type }) => {
    return (
        <svg viewBox="0 0 100 100" className="process-icon" aria-hidden="true">

            {type === "calendar" && (
                <>
                    <rect x="20" y="25" width="60" height="57" />
                    <path d="M20 40h60" />
                    <path d="M34 19v14M66 19v14" />
                    <path d="M29 19h10v10H29zM61 19h10v10H61z" />
                    <path d="M30 48h10v10H30zM45 48h10v10H45zM60 48h10v10H60z" />
                    <path d="M30 64h10v10H30zM45 64h10v10H45zM60 64h10v10H60z" />
                </>
            )}

            {type === "consultation" && (
                <>
                    <path d="M23 18h47v64H23z" />
                    <path d="M31 30h31M31 41h31M31 52h24M31 63h17" />
                    <path d="m56 76 7 7 22-22-7-7z" />
                    <path d="m56 76-3 12 13-5M74 58l7 7" />
                </>
            )}

            {type === "documents" && (
                <>
                    <path d="M27 22h48v57H27z" />
                    <path d="M20 29h7v55h48v-5" />
                    <path d="M75 29h7v55h-7" />
                    <path d="M37 37h29M37 49h29M37 61h29M37 69h23" />
                </>
            )}

            {type === "journey" && (
                <>
                    <path d="M15 46 85 21 56 84 46 57z" />
                    <path d="m46 57 39-36" />
                    <path d="m46 57 10 27" />
                </>
            )}

        </svg>
    );
};

const Medallion = ({ type }) => {
    const shape = `
    M120 3
    C132 13 145 25 157 35
    C174 33 191 33 204 36
    C207 50 207 68 205 84
    C217 96 229 108 237 120
    C229 132 217 144 205 156
    C207 174 207 190 204 204
    C190 207 174 207 157 205
    C145 217 132 229 120 237
    C108 229 95 217 83 205
    C66 207 50 207 36 204
    C33 190 33 174 35 156
    C23 144 11 132 3 120
    C11 108 23 96 35 84
    C33 66 33 50 36 36
    C50 33 66 33 83 35
    C95 23 108 11 120 3 Z
  `;

    return (
        <div className="process-medallion">
            <svg viewBox="0 0 240 240" className="medallion-svg" aria-hidden="true">
                <path d={shape} className="medallion-background" />
            </svg>
            <div className="medallion-icon">
                <Icon type={type} />
            </div>
        </div>
    );
};

const Process = () => {
    return (
        <section className="process-section" id="process">

            <div className="process-heading">
                <span className="process-label">
                    OUR PROCESS
                </span>

                <h2>
                    A Simple Process for a
                    <br />
                    Smooth Pilgrimage
                </h2>

                <p>
                    We take care of the details so you can focus on your worship, every step is
                    <br className="desktop-break" />
                    designed to be simple, guided, and worry-free.
                </p>
            </div>

            <div className="process-grid">
                {steps.map((step) => (
                    <div className="process-card" key={step.id}>

                        <Medallion type={step.icon} />

                        <h3>{step.title}</h3>

                        <p>{step.description}</p>

                    </div>
                ))}
            </div>

        </section>
    );
};

export default Process;
