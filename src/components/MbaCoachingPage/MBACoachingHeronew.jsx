
import React, { useEffect, useRef, useState } from "react";
import "./MBACoachingHeronew.css";

/* =========================================
   INLINE ICONS
   No additional icon package required
========================================= */

function GraduationIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3.5 2.7 8.5 2.7 12 0v-5" />
      <path d="M22 10v6" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-5h6v5M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* =========================================
   MBA HERO SECTION
========================================= */

function MBACoachingHeronew() {
  const heroRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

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
          observer.unobserve(hero);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  const badges = [
    {
      icon: <MonitorIcon />,
      label: "Online Batches",
    },
    {
      icon: <BuildingIcon />,
      label: "Offline Batches",
    },
    {
      icon: <BookIcon />,
      label: "Exam-Oriented Learning",
    },
  ];

  return (
    <section
      ref={heroRef}
      className={`mba-hero-section ${
        isVisible ? "mba-hero-visible" : ""
      }`}
    >
      <div className="mba-hero-container">

        {/* TOP BRAND BAR */}
        <div className="mba-hero-topbar mba-reveal">

          <a href="/" className="mba-brand" aria-label="Sebastian home">

            <div className="mba-brand-icon">
              <GraduationIcon size={27} />
            </div>

            <div className="mba-brand-text">
              <span>SEBASTIAN</span>
              <small>EDUCATIONAL INSTITUTE</small>
            </div>

          </a>

          <div className="mba-page-label">
            MBA Coaching
          </div>

        </div>

        {/* DIVIDER */}
        <div className="mba-hero-divider mba-reveal mba-delay-1" />

        {/* MAIN CONTENT */}
        <div className="mba-hero-content">

          {/* EYEBROW */}
          <div className="mba-hero-eyebrow mba-reveal mba-delay-2">
            <span className="mba-eyebrow-dot" />
            LEARN · PRACTICE · GROW · SUCCEED
          </div>

          {/* MAIN HEADING */}
          <h1 className="mba-hero-title mba-reveal mba-delay-3">
            MBA Coaching Classes
          </h1>

          {/* HIGHLIGHTED SUBHEADING */}
          <h2 className="mba-hero-subtitle mba-reveal mba-delay-4">
            Learn Better. Prepare Smarter. Achieve More.
          </h2>

          {/* DESCRIPTION */}
          <p className="mba-hero-description mba-reveal mba-delay-5">
            Comprehensive MBA coaching designed to build conceptual
            clarity, strengthen numerical skills, and prepare students
            for university examinations.
          </p>

          {/* FEATURE BADGES */}
          <div className="mba-hero-badges mba-reveal mba-delay-6">

            {badges.map((badge, index) => (
              <div
                className="mba-feature-badge"
                key={badge.label}
                style={{ "--badge-index": index }}
              >
                {badge.icon}
                <span>{badge.label}</span>
              </div>
            ))}

          </div>

          {/* CTA */}
          <div className="mba-hero-action mba-reveal mba-delay-7">

            <a
              href="#contact"
              className="mba-enquiry-button"
            >
              <span>Enquire About MBA Batches</span>
              <ArrowIcon />
            </a>

          </div>

        </div>

        {/* BOTTOM DECORATIVE ACCENT */}
        <div className="mba-hero-bottom-accent" />

      </div>
    </section>
  );
}

export default MBACoachingHeronew;
