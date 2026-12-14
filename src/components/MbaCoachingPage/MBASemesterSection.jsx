
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
} from "lucide-react";

import "./MBASemesterSection.css";

/* =========================================
   MBA SEMESTER DATA
========================================= */

const semesters = [
  {
    id: "semester-1",
    label: "Semester I",
    title: "MBA – 1st Semester",
    description:
      "Build strong fundamentals in management subjects, theory and numerical concepts.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    subjects: [
      "Statistics",
      "Accounting",
      "Managerial Economics",
      "Other applicable subjects",
    ],
  },
  {
    id: "semester-2",
    label: "Semester II",
    title: "MBA – 2nd Semester",
    description:
      "Strengthen your understanding of core management and finance subjects.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=85",
    subjects: [
      "Financial Management",
      "Cost Accounting",
      "Other applicable subjects",
    ],
  },
  {
    id: "semester-3",
    label: "Semester III",
    title: "MBA – 3rd Semester",
    description:
      "Subject-wise coaching for specialization and advanced management subjects.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
    subjects: [
      "Financial Management",
      "Business Analytics",
      "Operations Management",
      "Marketing Management",
      "Human Resource Management",
      "Strategic Management",
    ],
  },
  {
    id: "other-semesters",
    label: "Other Semesters",
    title: "Additional MBA Subjects",
    description:
      "Coaching for applicable semesters, subjects, and specialization requirements.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=85",
    subjects: [
      "Subject-wise learning",
      "Concept revision",
      "Numerical practice",
      "Examination preparation",
    ],
  },
];

/* =========================================
   SEMESTER CARD
========================================= */

function SemesterCard({ semester, index }) {
  return (
    <article
      className="mba-semester-card"
      style={{ "--card-index": index }}
    >
      {/* IMAGE */}
      <div className="mba-semester-image-wrapper">
        <img
          src={semester.image}
          alt={`${semester.title} coaching classroom`}
          className="mba-semester-image"
          loading="lazy"
          draggable="false"
        />

        <div className="mba-semester-image-overlay" />

        <span className="mba-semester-image-number">
          0{index + 1}
        </span>
      </div>

      {/* CARD CONTENT */}
      <div className="mba-semester-content">

        <span className="mba-semester-label">
          {semester.label}
        </span>

        <h3>{semester.title}</h3>

        <p className="mba-semester-description">
          {semester.description}
        </p>

        <div className="mba-semester-divider" />

        <h4>Subjects Covered</h4>

        <ul className="mba-semester-subjects">
          {semester.subjects.map((subject) => (
            <li key={subject}>
              <CheckCircle2 size={14} />
              <span>{subject}</span>
            </li>
          ))}
        </ul>

        <div className="mba-semester-footer">
          <span>Academic Coaching</span>
          <ArrowRight size={16} />
        </div>

      </div>
    </article>
  );
}

/* =========================================
   SEMESTER SECTION
========================================= */

function MBASemesterSection() {
  const sectionRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const togglePlayback = () => {
    setIsPaused((previous) => !previous);
  };

  return (
    <section
      ref={sectionRef}
      className={`mba-semester-section ${
        isVisible ? "mba-semester-visible" : ""
      }`}
      id="mba-semesters"
    >

      <div className="container mba-semester-container">

        {/* SECTION HEADER */}
        <div className="mba-semester-header">

          <div className="mba-semester-eyebrow mba-semester-reveal">
            <span />
            MBA LEARNING PROGRAM
          </div>

          <div className="mba-semester-heading-row">

            <div className="mba-semester-heading-content">

              <h2 className="mba-semester-reveal mba-semester-delay-1">
                Choose Your <span>MBA Semester</span>
              </h2>

              <p className="mba-semester-reveal mba-semester-delay-2">
                Explore semester-wise and subject-wise coaching
                tailored to your academic syllabus and examination
                requirements.
              </p>

            </div>

            {/* CAROUSEL CONTROLS */}
            <div className="mba-semester-controls mba-semester-reveal mba-semester-delay-3">

              <button
                type="button"
                className="mba-semester-control-button"
                onClick={togglePlayback}
                aria-label={isPaused ? "Resume scrolling" : "Pause scrolling"}
                aria-pressed={isPaused}
              >
                {isPaused ? (
                  <Play size={17} />
                ) : (
                  <Pause size={17} />
                )}
              </button>

              <span className="mba-semester-control-label">
                {isPaused ? "Resume" : "Pause"}
              </span>

            </div>

          </div>

          <div className="mba-semester-header-line" />

        </div>

        {/* HORIZONTAL LOOP CAROUSEL */}
        <div
          className={`mba-semester-carousel ${
            isPaused ? "mba-carousel-paused" : ""
          }`}
          aria-label="MBA semester programs"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >

          <div className="mba-semester-track">

            {/* ORIGINAL CARDS */}
            <div className="mba-semester-track-group">

              {semesters.map((semester, index) => (
                <SemesterCard
                  key={semester.id}
                  semester={semester}
                  index={index}
                />
              ))}

            </div>

            {/* DUPLICATE CARDS FOR SEAMLESS LOOP */}
            <div
              className="mba-semester-track-group"
              aria-hidden="true"
            >

              {semesters.map((semester, index) => (
                <SemesterCard
                  key={`duplicate-${semester.id}`}
                  semester={semester}
                  index={index}
                />
              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="mba-semester-bottom mba-semester-reveal">

          <div className="mba-semester-bottom-icon">
            <ArrowDown size={16} />
          </div>

          <p>
            Subject availability depends on the applicable
            university syllabus and current batch schedule.
          </p>

          <span className="mba-semester-bottom-tag">
            SEMESTER-WISE LEARNING
          </span>

        </div>

      </div>
    </section>
  );
}

export default MBASemesterSection;
