
import React, { useState } from "react";
import {
  GraduationCap,
  UsersRound,
  Settings,
  Stethoscope,
  Check,
  Zap,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Sparkles,
} from "lucide-react";

import "./ExploreFutureSection.css";

/* =========================================
   PROGRAM DATA
========================================= */

const programs = [
  {
    id: "mba-coaching",
    title: "MBA Coaching Classes",
    description:
      "Semester-wise, subject-wise and exam-oriented learning.",
    icon: GraduationCap,
    number: "01",
    detail:
      "Live coaching batches — available in both online and offline modes — covering entrance exam preparation, concept-building, and mock tests for aspiring MBA students.",
    badge: "Online & Offline Batches",
    supportIntro:
      "Comprehensive semester-wise and subject-wise MBA coaching designed to strengthen conceptual understanding and examination preparation.",
    features: [
      "MBA Semester I, II, III & applicable semesters",
      "Subject-wise coaching and specialization subjects",
      "Live online and classroom learning",
      "Recorded lectures and study material",
      "Numerical practice and exam-oriented preparation",
      "Previous-year questions and doubt-solving support",
    ],
  },

  {
    id: "management-programs",
    title: "MCA & PGDM Admission",
    description:
      "Management and computer applications education.",
    icon: UsersRound,
    number: "02",
    detail:
      "Complete admission consultancy for MCA and PGDM programs — from college shortlisting and application filing to final enrolment at top institutes.",
    badge: "Academic & Admission Support",
    supportIntro: "Support includes:",
    supportDescription:
      "Course information, eligibility details, college options, application guidance, and admission process support for India and abroad.",
    features: [],
  },

  {
    id: "engineering-programs",
    title: "Engineering Admission",
    description:
      "Academic support across core engineering disciplines.",
    icon: Settings,
    number: "03",
    detail:
      "End-to-end admission guidance for Mechanical, Civil, Computer, and Electrical engineering programs at reputed colleges in India and abroad.",
    badge: "Academic & Admission Support",
    supportIntro:
      "Support with course information, eligibility requirements, institution options, application guidance, and admission procedures.",
    features: [],
  },

  {
    id: "medical-programs",
    title: "Medical Admission (MBBS & BAMS)",
    description:
      "Academic guidance for MBBS and BAMS pathways.",
    icon: Stethoscope,
    number: "04",
    detail:
      "Dedicated admission support for MBBS and BAMS aspirants, including college selection, documentation, and counselling at recognised universities.",
    badge: "Academic & Admission Support",
    supportIntro: "Support includes:",
    supportDescription:
      "Eligibility information, applicable entrance and admission requirements, institution options, application guidance, and documentation support.",
    features: [],
  },
];

/* =========================================
   PROGRAM CARD
========================================= */

function ProgramCard({ program, isActive, onClick }) {
  const Icon = program.icon;

  return (
    <button
      type="button"
      className={`explore-program-card ${
        isActive ? "active" : ""
      }`}
      onClick={onClick}
      aria-pressed={isActive}
      aria-label={`View details for ${program.title}`}
      style={{
        "--card-index": Number(program.number) - 1,
      }}
    >
      <div className="explore-card-icon">
        <Icon size={36} strokeWidth={1.8} />
      </div>

      <div className="explore-card-content">
        <h3>{program.title}</h3>
        <p>{program.description}</p>
      </div>

      <div className="explore-card-arrow">
        <ChevronRight size={22} />
      </div>
    </button>
  );
}

/* =========================================
   PROGRAM DETAILS
========================================= */

function ProgramDetails({ program }) {
  const Icon = program.icon;

  return (
    <div
      className="explore-details-content"
      key={program.id}
    >
      {/* OVERVIEW HEADER */}
      <div className="explore-details-top detail-reveal">
        <span className="explore-details-label">
          <Sparkles size={15} />
          PROGRAM OVERVIEW
        </span>

        <span className="explore-program-number">
          {program.number} / 04
        </span>
      </div>

      {/* ICON */}
      <div className="explore-details-icon detail-reveal">
        <Icon size={48} strokeWidth={1.6} />
      </div>

      {/* SUBTITLE */}
      <span className="explore-details-subtitle detail-reveal">
        EXPLORE YOUR OPPORTUNITIES
      </span>

      {/* TITLE */}
      <h3 className="detail-reveal">
        {program.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="explore-details-description detail-reveal">
        {program.detail}
      </p>

      {/* BADGE */}
      <div className="explore-program-badge detail-reveal">
        <Check size={15} />
        <span>{program.badge}</span>
      </div>

      {/* DIVIDER */}
      <div className="explore-details-divider detail-reveal" />

      {/* SUPPORT CONTENT */}
      <div className="explore-support-content detail-reveal">
        <h4>{program.supportIntro}</h4>

        {program.supportDescription && (
          <p className="explore-support-description">
            {program.supportDescription}
          </p>
        )}

        {program.features.length > 0 && (
          <ul className="explore-support-list">
            {program.features.map((feature, index) => (
              <li
                key={feature}
                style={{
                  "--item-index": index,
                }}
              >
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* BOTTOM INFORMATION */}
      <div className="explore-details-bottom detail-reveal">
        <span>
          <BookOpen size={16} />
          Academic Guidance
        </span>

        <span>
          <Zap size={16} />
          Student Focused
        </span>
      </div>
    </div>
  );
}

/* =========================================
   MAIN SECTION
========================================= */

function ExploreFutureSection() {
  const [activeProgram, setActiveProgram] = useState(
    programs[0]
  );

  const handleExploreClick = () => {
    document
      .getElementById("explore-program-cards")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  return (
    <section
      className="explore-future-section"
      id="explore-future"
    >
      {/* BACKGROUND DECORATIONS */}
      <div className="explore-bg-glow explore-bg-glow-one" />
      <div className="explore-bg-glow explore-bg-glow-two" />
      <div className="explore-bg-grid" />

      <div className="container explore-container">

        {/* TOP HEADER */}
        <div className="explore-topbar reveal-on-load">
          <div className="explore-brand">
            <span className="explore-brand-icon">
              <GraduationCap size={21} />
            </span>

            <span className="explore-brand-name">
              Sebastian
            </span>

            <span className="explore-brand-divider" />

            <span className="explore-brand-description">
              Institute of Education
            </span>
          </div>

          <div className="explore-location">
            <span className="explore-location-dot" />
            PAN India
          </div>
        </div>

        {/* SECTION INTRO */}
        <div className="explore-intro">
          <span className="explore-eyebrow reveal-on-load delay-1">
            DISCOVER YOUR PATH
          </span>

          <h2 className="reveal-on-load delay-2">
            Explore Your <span>Future</span>
          </h2>

          <h3 className="reveal-on-load delay-3">
            Explore all Major fields and Branches
          </h3>

          <p className="reveal-on-load delay-4">
            Helping students build successful careers through{" "}
            <strong>MBA, MCA, Engineering</strong>, and{" "}
            <strong>Medical Programs</strong> in top universities
            in <strong>India</strong> and <strong>Abroad</strong>.
          </p>

          {/* TRUST BADGES */}
          <div className="explore-trust-badges reveal-on-load delay-5">
            <div className="explore-trust-badge">
              <Check size={16} />
              Verified Universities
            </div>

            <div className="explore-trust-badge">
              <Zap size={16} />
              Fast Application Support
            </div>
          </div>
        </div>

        {/* MAIN INTERACTIVE CONTENT */}
        <div className="explore-main-layout">

          {/* LEFT: PROGRAM CARDS */}
          <div className="explore-programs-column">

            <div className="explore-programs-heading reveal-on-load delay-5">
              <span>OUR PROGRAMS</span>
              <p>Select a program to explore</p>
            </div>

            <div
              className="explore-program-grid"
              id="explore-program-cards"
            >
              {programs.map((program) => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  isActive={
                    activeProgram.id === program.id
                  }
                  onClick={() => setActiveProgram(program)}
                />
              ))}
            </div>

            {/* CTA */}
            <button
              type="button"
              className="explore-main-cta reveal-on-load delay-6"
              onClick={handleExploreClick}
            >
              Explore Programs
              <ArrowRight size={19} />
            </button>

            {/* TAGLINE */}
            <div className="explore-bottom-tagline reveal-on-load delay-7">
              <span />
              KNOWLEDGE TODAY
              <span className="explore-tagline-separator">
                |
              </span>
              A BRIGHTER TOMORROW
            </div>
          </div>

          {/* RIGHT: DYNAMIC DETAILS */}
          <div
            className="explore-details-panel"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="explore-details-panel-decoration" />

            <div className="explore-details-panel-inner">
              <ProgramDetails program={activeProgram} />
            </div>

            <div className="explore-details-panel-footer">
              <span>
                SEBASTIAN INSTITUTE OF EDUCATION
              </span>

              <span>{activeProgram.number}</span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div className="explore-bottom-accent" />
    </section>
  );
}

export default ExploreFutureSection;
