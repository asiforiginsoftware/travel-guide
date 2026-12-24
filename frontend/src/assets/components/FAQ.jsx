import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "What is included in the Umrah package?",
    answer:
      "Our Umrah packages can include accommodation, visa assistance, transportation, guided support and other travel arrangements. Exact inclusions depend on the package you select.",
  },
  {
    question: "How do I apply for a Hajj visa?",
    answer:
      "Our team can guide you through the Hajj visa application process, required documents and registration steps. Requirements depend on the applicable official travel guidelines.",
  },
  {
    question: "How long does it take to process my visa?",
    answer:
      "Processing times vary based on the visa type, the completeness of your documents and current government processing volumes. We can help you review your application, but final timing and decisions are made by the relevant authorities.",
  },
  {
    question: "Can I travel with my family?",
    answer:
      "Yes, families can plan their pilgrimage together. We can help you explore suitable accommodation and package arrangements based on your family size.",
  },
  {
    question: "Is there assistance for elderly pilgrims?",
    answer:
      "We can help arrange suitable travel support for elderly pilgrims, including guidance with transport, accommodation and mobility requirements.",
  },
  {
    question: "Can I get a refund if I cancel my trip?",
    answer:
      "Cancellation and refund conditions depend on your selected package, booking terms and applicable supplier policies. Please check your booking conditions with our team.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section className="faq-section" id="faq">
      {/* FAQ HEADER */}

      <div className="faq-header">
        <span className="faq-label">FAQ</span>

        <h2>
          Get All the Information
          <br />
          You Need
        </h2>

        <p>
          If you have any questions about our Hajj or Umrah services, you’ll
          find the
          <br className="faq-desktop-break" />
          answers here. Don’t hesitate to reach out if you need further
          information.
        </p>
      </div>

      {/* FAQ ACCORDION */}

      <div className="faq-list">
        {faqData.map((item, index) => {
          const isOpen = activeIndex === index;
          const answerId = `faq-answer-${index}`;

          return (
            <div
              className={`faq-item ${isOpen ? "active" : ""}`}
              key={item.question}
            >
              <div className="faq-question-row">
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => handleToggle(index)}
                >
                  {item.question}
                </button>

                <button
                  type="button"
                  className="faq-toggle"
                  aria-label={
                    isOpen ? `Close ${item.question}` : `Open ${item.question}`
                  }
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => handleToggle(index)}
                >
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </div>

              {/* ANSWER APPEARS BELOW QUESTION */}

              <div
                id={answerId}
                className="faq-answer-wrapper"
                aria-hidden={!isOpen}
              >
                <div className="faq-answer-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
