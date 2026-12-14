
import React, { useEffect, useRef, useState } from "react";
import "./MBALearningSection.css";

/* =========================================
   INLINE ICON COMPONENT
========================================= */

function LearningIcon({ type, size = 22 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    online: (
      <>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 22h8M12 18v4" />
      </>
    ),
    offline: (
      <>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-6h6v6" />
        <path d="M9 9h.01M15 9h.01" />
      </>
    ),
    clarity: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" />
        <path d="M4 5.5v15.5M8 7h8M8 11h7" />
        <path d="m13 14 2 2 4-4" />
      </>
    ),
    practice: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 7h6M9 11h6M9 15h2M15 15h.01M9 18h6" />
      </>
    ),
    exam: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V2h6v2M8 12l2.5 2.5L16 9" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3z" />
      </>
    ),
    doubt: (
      <>
        <path d="M4 5h16v11H11l-5 4v-4H4z" />
        <path d="M8 9h8M8 12h5" />
      </>
    ),
    learn: (
      <>
        <path d="m3 6 9-3 9 3-9 3z" />
        <path d="M5 8v8l7 3 7-3V8M21 6v9" />
      </>
    ),
    revise: (
      <>
        <path d="M20 7v5h-5" />
        <path d="M4 17v-5h5" />
        <path d="M5.5 9a7 7 0 0 1 12-2L20 12" />
        <path d="M18.5 15a7 7 0 0 1-12 2L4 12" />
      </>
    ),
  };

  return <svg {...commonProps}>{icons[type]}</svg>;
}

/* =========================================
   LEARNING MODE DATA
========================================= */

const learningModes = [
  {
    id: "online",
    type: "online",
    title: "Online Coaching",
    description:
      "Learn from anywhere through online classes, with learning resources for revision.",
    highlights: ["Live Classes", "Recorded Lectures"],
    theme: "blue",
  },
  {
    id: "offline",
    type: "offline",
    title: "Offline Coaching",
    description:
      "Classroom learning with direct interaction, guided practice, and doubt-solving support.",
    highlights: ["Classroom Sessions", "Personal Guidance"],
    theme: "gold",
  },
];

/* =========================================
   STUDENT-FOCUSED FEATURES
========================================= */

const studentFeatures = [
  {
    id: "clarity",
    icon: "clarity",
    title: "Concept Clarity",
    description:
      "Understand important concepts through simple explanations and structured teaching.",
  },
  {
    id: "practice",
    icon: "practice",
    title: "Theory & Numerical Practice",
    description:
      "Develop subject understanding and practice numerical problems step by step.",
  },
  {
    id: "exam",
    icon: "exam",
    title: "Exam-Oriented Preparation",
    description:
      "Prepare with important questions, previous-year questions, and revision support.",
  },
  {
    id: "video",
    icon: "video",
    title: "Live & Recorded Learning",
    description:
      "Attend live classes and use recorded lectures to revise concepts.",
  },
  {
    id: "doubt",
    icon: "doubt",
    title: "Doubt-Solving Support",
    description:
      "Get support with challenging topics, numerical problems, and exam preparation.",
  },
];

/* =========================================
   LEARNING APPROACH DATA
========================================= */

const learningSteps = [
  {
    id: "learn",
    icon: "learn",
    title: "Learn",
    description: "Understand concepts",
  },
  {
    id: "practice",
    icon: "practice",
    title: "Practice",
    description: "Solve questions",
  },
  {
    id: "revise",
    icon: "revise",
    title: "Revise",
    description: "Strengthen learning",
  },
    {
    id: "execute",
    icon: "practice",
    title: "Execute",
    description: "Knowledge Confidently in Examination",
  },
];

/* =========================================
   MAIN SECTION
========================================= */

function MBALearningSection() {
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
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`mba-learning-section ${
        isVisible ? "mba-learning-visible" : ""
      }`}
    >
      <div className="container">

        {/* SECTION EYEBROW */}
        <div className="mba-learning-eyebrow mba-learning-reveal">
          <span className="mba-learning-eyebrow-line" />
          OUR LEARNING EXPERIENCE
        </div>

        {/* =================================
            FLEXIBLE LEARNING OPTIONS
        ================================= */}

        <div className="mba-learning-heading mba-learning-reveal mba-learning-delay-1">
          <div>
            <h2>
              Flexible Learning <span>Options</span>
            </h2>

            <p>
              Choose the learning environment that works best
              for your academic journey.
            </p>
          </div>
        </div>

        <div className="mba-learning-mode-grid">

          {learningModes.map((mode, index) => (
            <article
              className={`mba-learning-mode-card mba-mode-${mode.theme}`}
              key={mode.id}
              style={{ "--reveal-index": index }}
            >
              <div className="mba-mode-icon">
                <LearningIcon type={mode.type} size={23} />
              </div>

              <h3>{mode.title}</h3>

              <p>{mode.description}</p>

              <div className="mba-mode-highlights">
                {mode.highlights.map((highlight) => (
                  <span key={highlight}>
                    {highlight}
                  </span>
                ))}
              </div>

              <div className="mba-mode-decoration" />
            </article>
          ))}

        </div>

        {/* =================================
            STUDENT FOCUSED FEATURES
        ================================= */}

        <div className="mba-features-heading mba-learning-reveal mba-learning-delay-2">
          <span className="mba-learning-section-number">01</span>

          <div>
            <h2>
              What Makes Our MBA Coaching
              <span> Student-Focused?</span>
            </h2>

            <p>
              A structured approach designed to support
              understanding, practice and examination readiness.
            </p>
          </div>
        </div>

        <div className="mba-features-list">

          {studentFeatures.map((feature, index) => (
            <article
              className="mba-feature-item"
              key={feature.id}
              style={{ "--reveal-index": index }}
            >
              <div className="mba-feature-icon">
                <LearningIcon type={feature.icon} size={21} />
              </div>

              <div className="mba-feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              <div className="mba-feature-indicator" />
            </article>
          ))}

        </div>

        {/* =================================
            LEARNING APPROACH
        ================================= */}

        <div className="mba-approach-heading mba-learning-reveal mba-learning-delay-3">
          <span className="mba-learning-section-number">02</span>

          <div>
            <h2>Our Learning Approach</h2>
            <p>
              Three simple stages to make learning more effective.
            </p>
          </div>
        </div>

        <div className="mba-approach-container">

          {learningSteps.map((step, index) => (
            <React.Fragment key={step.id}>

              <div
                className="mba-approach-step"
                style={{ "--reveal-index": index }}
              >
                <div className="mba-approach-icon">
                  <LearningIcon type={step.icon} size={22} />
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              {index !== learningSteps.length - 1 && (
                <div
                  className="mba-approach-connector"
                  aria-hidden="true"
                >
                  <span />
                </div>
              )}

            </React.Fragment>
          ))}

        </div>

      </div>
    </section>
  );
}

export default MBALearningSection;
