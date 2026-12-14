
import React, { useEffect, useRef } from "react";
import "./WhyChooseSection.css";

const reasons = [
  {
    id: "student-guidance",
    icon: "bi-compass",
    title: "Student-Focused Academic Guidance",
    description:
      "Support in exploring courses and academic pathways that match individual goals.",
  },
  {
    id: "global-opportunities",
    icon: "bi-globe",
    title: "India & International Opportunities",
    description:
      "Information and guidance for engineering education in India and abroad.",
  },
  {
    id: "admission-support",
    icon: "bi-clipboard-check",
    title: "Admission Process Support",
    description:
      "Guidance on eligibility, applications, documentation, and admission requirements.",
  },
  {
    id: "education-approach",
    icon: "bi-book",
    title: "Education-Centered Approach",
    description:
      "Helping students make informed academic choices and prepare for their future.",
  },
];

function WhyChooseSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".why-choose-reveal");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => {
        element.classList.add("why-choose-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("why-choose-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="why-choose-section"
      id="why-choose-sebastian"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div className="why-choose-header">

          <span className="why-choose-eyebrow why-choose-reveal">
            <span className="why-choose-eyebrow-line"></span>
            WHY STUDENTS CHOOSE US
          </span>

          <h2 className="why-choose-title why-choose-reveal">
            Why Choose Sebastian
            <span> Educational Institute?</span>
          </h2>

          <p className="why-choose-subtitle why-choose-reveal">
            We focus on helping students understand their academic
            opportunities and make informed decisions about their
            engineering education journey.
          </p>

        </div>

        {/* REASONS LIST */}

        <div className="why-choose-list">

          {reasons.map((reason, index) => (
            <article
              className="why-choose-item why-choose-reveal"
              key={reason.id}
              style={{
                "--why-delay": `${index * 220}ms`,
              }}
            >

              {/* ICON */}

              <div className="why-choose-icon">
                <i
                  className={`bi ${reason.icon}`}
                  aria-hidden="true"
                ></i>
              </div>

              {/* CONTENT */}

              <div className="why-choose-content">

                <h3>{reason.title}</h3>

                <p>{reason.description}</p>

              </div>

              {/* DECORATIVE ARROW */}

              <div className="why-choose-arrow" aria-hidden="true">
                <i className="bi bi-arrow-up-right"></i>
              </div>

              {/* HOVER ACCENT */}

              <span className="why-choose-item-accent"></span>

            </article>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}

        <div className="why-choose-bottom why-choose-reveal">

          <div className="why-choose-bottom-icon">
            <i className="bi bi-mortarboard-fill"></i>
          </div>

          <div className="why-choose-bottom-content">
            <h3>Start Your Engineering Journey With Confidence</h3>

            <p>
              Explore your academic options with informed guidance
              and take the next step towards your educational goals.
            </p>
          </div>

          <div className="why-choose-bottom-decoration">
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseSection;
