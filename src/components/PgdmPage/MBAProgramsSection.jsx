
import React, { useEffect, useRef, useState } from "react";
import "./MBAProgramsSection.css";

/* =========================================
   PROGRAM DATA
========================================= */

const programs = [
  {
    id: "mba",
    number: "01",
    shortName: "MBA",
    title: "Master of Business Administration",
    description:
      "Develop management knowledge, business understanding, and leadership skills through postgraduate education.",
    details:
      "Explore specializations, eligibility criteria, college options, and admission procedures.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Students discussing management and business studies",
  },
  {
    id: "pgdm",
    number: "02",
    shortName: "PGDM",
    title: "Post Graduate Diploma in Management",
    description:
      "Explore management education with a focus on business knowledge, practical learning, and professional development.",
    details:
      "Get information about institutions, program requirements, and application procedures.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Business students attending a management presentation",
  },
  {
    id: "mca",
    number: "03",
    shortName: "MCA",
    title: "Master of Computer Applications",
    description:
      "Explore postgraduate education in computer applications, software, and information technology.",
    details:
      "Understand eligibility, program options, institution details, and admission requirements.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Students learning computer applications and technology",
  },
];

/* =========================================
   PROGRAM CARD
========================================= */

function ProgramCard({ program, index }) {
  return (
    <article
      className="mba-program-card"
      style={{ "--program-index": index }}
    >
      {/* IMAGE */}
      <div className="mba-program-image-wrapper">

        <img
          src={program.image}
          alt={program.imageAlt}
          className="mba-program-image"
          loading="lazy"
          draggable="false"
        />

        <div className="mba-program-image-overlay" />

        <span className="mba-program-number">
          {program.number}
        </span>

      </div>

      {/* CONTENT */}
      <div className="mba-program-content">

        <div className="mba-program-title-row">

          <span className="mba-program-index">
            PROGRAM {program.number}
          </span>

          <h3>{program.shortName}</h3>

        </div>

        <h4 className="mba-program-qualification">
          {program.title}
        </h4>

        <p className="mba-program-description">
          {program.description}
        </p>

        <div className="mba-program-divider" />

        <p className="mba-program-details">
          {program.details}
        </p>

      </div>

      {/* CARD ACCENT */}
      <div className="mba-program-card-accent" />

    </article>
  );
}

/* =========================================
   MAIN PROGRAMS SECTION
========================================= */

function MBAProgramsSection() {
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
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`mba-programs-section ${
        isVisible ? "mba-programs-visible" : ""
      }`}
      id="mba-programs"
    >
      <div className="container">

        {/* SECTION HEADER */}
        <div className="mba-programs-header">

          <div className="mba-programs-eyebrow mba-program-reveal">
            <span />
            ACADEMIC OPPORTUNITIES
          </div>

          <h2 className="mba-programs-heading mba-program-reveal mba-program-delay-1">
            Explore Our <span>Programs</span>
          </h2>

          <p className="mba-programs-subheading mba-program-reveal mba-program-delay-2">
            Discover postgraduate education opportunities
            and explore the academic pathway that aligns
            with your career goals.
          </p>

          <div className="mba-programs-heading-line mba-program-reveal mba-program-delay-3">
            <span />
          </div>

        </div>

        {/* PROGRAM LIST */}
        <div className="mba-programs-list">

          {programs.map((program, index) => (
            <ProgramCard
              key={program.id}
              program={program}
              index={index}
            />
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mba-programs-bottom mba-program-reveal mba-program-delay-5">

          <div className="mba-programs-bottom-icon">
            <span>✓</span>
          </div>

          <p>
            Get academic guidance to understand program
            options, eligibility criteria, and admission
            procedures.
          </p>

          <span className="mba-programs-bottom-label">
            YOUR ACADEMIC JOURNEY
          </span>

        </div>

      </div>
    </section>
  );
}

export default MBAProgramsSection;
