
import React, { useEffect, useRef } from "react";
import "./EngineeringAdmissionSupport.css";

const admissionSteps = [
  {
    number: "01",
    title: "Course & Specialization Selection",
    description:
      "Explore engineering disciplines and program options based on your academic background and interests.",
  },
  {
    number: "02",
    title: "Eligibility & Entrance Requirements",
    description:
      "Understand the applicable academic qualifications, entrance examinations, and institution-specific criteria.",
  },
  {
    number: "03",
    title: "College & University Information",
    description:
      "Explore institutions in India and abroad, including available programs and relevant admission requirements.",
  },
  {
    number: "04",
    title: "Application & Documentation Guidance",
    description:
      "Get support understanding application forms, required documents, and submission procedures.",
  },
  {
    number: "05",
    title: "Admission Process Guidance",
    description:
      "Understand the relevant admission steps, important dates, and next-stage requirements as applicable to the institution.",
  },
];

function EngineeringAdmissionSupport() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(".admission-reveal");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => {
        element.classList.add("admission-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("admission-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="engineering-admission-section"
      ref={sectionRef}
      id="engineering-admission-support"
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div className="admission-section-header">

          <span className="admission-eyebrow admission-reveal">
            <span className="admission-eyebrow-line"></span>
            YOUR ADMISSION JOURNEY
          </span>

          <h2 className="admission-section-title admission-reveal">
            Engineering Admission Process Support
          </h2>

          <p className="admission-section-subtitle admission-reveal">
            Understand the process. Prepare your documents.
            Take your next academic step with confidence.
          </p>

        </div>

        {/* ADMISSION TIMELINE */}

        <div className="admission-timeline">

          <div className="admission-timeline-line"></div>

          {admissionSteps.map((step, index) => (
            <article
              className="admission-step admission-reveal"
              key={step.number}
              style={{
                "--step-delay": `${index * 220}ms`,
              }}
            >

              {/* NUMBER INDICATOR */}

              <div className="admission-step-marker">
                <span className="admission-step-number">
                  {step.number}
                </span>
              </div>

              {/* STEP CONTENT */}

              <div className="admission-step-content">

                <div className="admission-step-heading">

                  <span className="admission-step-label">
                    STEP {step.number}
                  </span>

                  <h3>{step.title}</h3>

                </div>

                <p>{step.description}</p>

                <span className="admission-step-accent"></span>

              </div>

            </article>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}

        <div className="admission-bottom-message admission-reveal">

          <div className="admission-bottom-icon">
            <span>✓</span>
          </div>

          <div className="admission-bottom-content">
            <h3>Move Forward With the Right Guidance</h3>

            <p>
              Get structured academic and admission guidance
              throughout your engineering admission journey.
            </p>
          </div>

          <div className="admission-bottom-decoration">
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default EngineeringAdmissionSupport;
