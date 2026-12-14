
import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  FileText,
  Building2,
} from "lucide-react";

import "./AdmissionProcessSection.css";

/* =========================================
   ADMISSION PROCESS DATA
========================================= */

const admissionSteps = [
  {
    id: 1,
    title: "Course Selection",
    description:
      "Explore MBA, PGDM, and MCA programs based on your academic background and interests.",
    icon: BookOpen,
    label: "Find Your Program",
  },
  {
    id: 2,
    title: "Eligibility & Requirements",
    description:
      "Understand applicable eligibility criteria, entrance requirements, and important documents.",
    icon: ClipboardCheck,
    label: "Check Eligibility",
  },
  {
    id: 3,
    title: "College & University Options",
    description:
      "Explore institutions and compare relevant program information in India and abroad.",
    icon: Building2,
    label: "Explore Institutions",
  },
  {
    id: 4,
    title: "Application Assistance",
    description:
      "Get guidance with application forms, documentation, and admission-related procedures.",
    icon: FileText,
    label: "Application Guidance",
  },
  {
    id: 5,
    title: "Admission Follow-Up",
    description:
      "Understand the next steps, deadlines, and instructions communicated by the respective institution.",
    icon: GraduationCap,
    label: "Next Steps",
  },
];

/* =========================================
   ADMISSION PROCESS SECTION
========================================= */

function AdmissionProcessSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`admission-process-section ${
        isVisible ? "admission-process-visible" : ""
      }`}
      ref={sectionRef}
      id="admission-process"
    >
      <div className="container">

        {/* SECTION HEADER */}
        <div className="admission-process-header">

          <div className="admission-process-eyebrow admission-reveal">
            <span className="admission-eyebrow-line" />
            YOUR ADMISSION JOURNEY
          </div>

          <h2 className="admission-process-heading admission-reveal admission-delay-1">
            Admission Process <span>Support</span>
          </h2>

          <p className="admission-process-subtitle admission-reveal admission-delay-2">
            Get the right guidance at every stage of your
            admission journey, from selecting your course
            to understanding the next steps.
          </p>

        </div>

        {/* PROCESS MAIN CARD */}
        <div className="admission-process-card">

          {/* CARD HEADER */}
          <div className="admission-card-header admission-reveal admission-delay-2">

            <div className="admission-card-header-icon">
              <GraduationCap size={25} />
            </div>

            <div>
              <span className="admission-card-kicker">
                STEP-BY-STEP GUIDANCE
              </span>

              <h3>Guidance at Every Step</h3>
            </div>

            <div className="admission-step-count">
              <strong>05</strong>
              <span>STEPS</span>
            </div>

          </div>

          {/* TIMELINE */}
          <div className="admission-timeline">

            {admissionSteps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <article
                  className="admission-step"
                  key={step.id}
                  style={{
                    "--step-index": index,
                  }}
                >

                  {/* TIMELINE MARKER */}
                  <div className="admission-step-marker">

                    <div className="admission-step-icon">
                      <StepIcon size={19} strokeWidth={2} />
                    </div>

                    {index !== admissionSteps.length - 1 && (
                      <span className="admission-step-connector" />
                    )}

                  </div>

                  {/* STEP CONTENT */}
                  <div className="admission-step-content">

                    <div className="admission-step-top">

                      <div className="admission-step-heading">
                        <span className="admission-step-number">
                          STEP 0{step.id}
                        </span>

                        <h4>{step.title}</h4>
                      </div>

                      <span className="admission-step-label">
                        {step.label}
                      </span>

                    </div>

                    <p>{step.description}</p>

                  </div>

                  {/* HOVER ARROW */}
                  <div className="admission-step-arrow" aria-hidden="true">
                    <span>→</span>
                  </div>

                </article>
              );
            })}

          </div>

          {/* CARD FOOTER */}
          <div className="admission-card-footer admission-reveal admission-delay-5">

            <div className="admission-footer-icon">
              <GraduationCap size={22} />
            </div>

            <div className="admission-footer-content">
              <h4>Your Future Starts With the Right Guidance.</h4>
              <p>
                Understand your admission options and make
                informed academic decisions.
              </p>
            </div>

            <span className="admission-footer-tag">
              WE ARE HERE TO GUIDE YOU
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AdmissionProcessSection;
