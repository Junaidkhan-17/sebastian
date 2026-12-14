
import React, { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  BriefcaseBusiness,
  Cpu,
  Stethoscope,
  CheckCircle2,
  ArrowUpRight,
  Globe2,
  BookOpen,
  Sparkles,
} from "lucide-react";

import "./EducationProgramsSection.css";

/* =========================================
   EDUCATION PROGRAM DATA
========================================= */

const programs = [
  {
    id: "mba",
    number: "01",
    category: "PROFESSIONAL COACHING",
    title: "MBA Coaching Classes",
    subtitle: "Learn. Practice. Excel.",
    badge: "Online & Offline Batches",
    icon: GraduationCap,
    description:
      "Comprehensive, exam-oriented coaching for MBA students, designed to strengthen conceptual understanding, numerical skills, and examination preparation.",
    sections: [
      {
        heading: "Our Coaching Features",
        icon: BookOpen,
        items: [
          "Semester-wise and subject-wise coaching",
          "Live online and classroom sessions",
          "Recorded lectures for revision",
          "Concept clarity and numerical practice",
          "Exam-oriented preparation",
          "Important questions and previous-year question practice",
          "Study material and doubt-solving support",
        ],
      },
    ],
    programInfo:
      "MBA Semester I, II, III and other applicable semesters and specializations.",
    primaryAction: "Explore MBA Coaching",
    secondaryAction: "Enquire About Batches",
    accent: "gold",
  },

  {
    id: "management",
    number: "02",
    category: "ADMISSION CONSULTANCY",
    title: "Management & Commerce Programs",
    subtitle: "MBA · PGDM · MCA",
    badge: "Admission Process Support",
    icon: BriefcaseBusiness,
    description:
      "Explore higher-education opportunities in management and computer applications.",
    additionalDescription:
      "We assist students in understanding available programs, eligibility criteria, application requirements and admission procedures for institutions in India and abroad.",
    sections: [
      {
        heading: "Programs Include",
        icon: GraduationCap,
        items: [
          "MBA – Master of Business Administration",
          "PGDM – Post Graduate Diploma in Management",
          "MCA – Master of Computer Applications",
        ],
      },
      {
        heading: "Our Support",
        icon: CheckCircle2,
        items: [
          "Course and eligibility information",
          "College and university options",
          "Application process guidance",
          "Document and form-filling assistance",
          "Admission procedure guidance",
        ],
      },
    ],
    primaryAction: "Explore Management Programs",
    secondaryAction: "Get Academic Guidance",
    accent: "blue",
  },

  {
    id: "engineering",
    number: "03",
    category: "ADMISSION CONSULTANCY",
    title: "Engineering Programs",
    subtitle: "Build Your Future in Engineering.",
    badge: "Admission Process Support",
    icon: Cpu,
    description:
      "Explore engineering education pathways and academic opportunities across India and abroad.",
    additionalDescription:
      "We provide guidance to help students understand engineering disciplines, course options, eligibility requirements, and admission procedures.",
    sections: [
      {
        heading: "Engineering Disciplines",
        icon: Cpu,
        items: [
          "Computer Engineering",
          "Mechanical Engineering",
          "Civil Engineering",
          "Electrical Engineering",
          "Electronics & Communication",
          "Other Engineering Programs",
        ],
      },
      {
        heading: "Our Support",
        icon: CheckCircle2,
        items: [
          "Course and specialization information",
          "College and university options",
          "Eligibility and admission requirements",
          "Application and documentation guidance",
          "Admission process support",
        ],
      },
    ],
    primaryAction: "Explore Engineering Programs",
    secondaryAction: "Get Academic Guidance",
    accent: "violet",
  },

  {
    id: "medical",
    number: "04",
    category: "ADMISSION CONSULTANCY",
    title: "Medical Programs",
    subtitle: "Your Journey in Medical Education.",
    badge: "Admission Process Support",
    icon: Stethoscope,
    description:
      "Explore medical education pathways in India and abroad, with guidance on course requirements, eligibility, and admission procedures.",
    sections: [
      {
        heading: "Programs",
        icon: GraduationCap,
        items: [
          "MBBS – Bachelor of Medicine and Bachelor of Surgery",
          "BAMS – Bachelor of Ayurvedic Medicine and Surgery",
        ],
      },
      {
        heading: "Our Support",
        icon: CheckCircle2,
        items: [
          "Course and eligibility information",
          "Understanding applicable entrance and admission requirements",
          "College and university options",
          "Application and documentation guidance",
          "Admission process support for India and abroad",
        ],
      },
    ],
    primaryAction: "Explore Medical Programs",
    secondaryAction: "Get Academic Guidance",
    accent: "teal",
  },
];

/* =========================================
   FEATURE LIST
========================================= */

function ProgramFeatureList({ items }) {
  return (
    <ul className="education-feature-list">
      {items.map((item, index) => (
        <li
          key={item}
          style={{ "--feature-index": index }}
        >
          <CheckCircle2 size={15} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* =========================================
   PROGRAM CARD
========================================= */

function EducationProgramCard({ program, index }) {
  const Icon = program.icon;

  return (
    <article
      className={`education-program-card education-${program.accent}`}
      style={{ "--card-index": index }}
    >
      {/* CARD HEADER */}
      <div className="education-card-header">

        <div className="education-card-icon">
          <Icon size={29} strokeWidth={1.8} />
        </div>

        <div className="education-card-number">
          {program.number}
        </div>

        <span className="education-card-category">
          {program.category}
        </span>

      </div>

      {/* CARD TITLE */}
      <div className="education-card-heading">
        <h3>{program.title}</h3>
        <h4>{program.subtitle}</h4>
      </div>

      {/* BADGE */}
      <div className="education-card-badge">
        <CheckCircle2 size={14} />
        <span>{program.badge}</span>
      </div>

      {/* DESCRIPTION */}
      <div className="education-card-description">
        <p>{program.description}</p>

        {program.additionalDescription && (
          <p>{program.additionalDescription}</p>
        )}
      </div>

      {/* PROGRAM INFORMATION SECTIONS */}
      <div className="education-card-sections">

        {program.sections.map((section, sectionIndex) => {
          const SectionIcon = section.icon;

          return (
            <div
              className="education-content-block"
              key={section.heading}
              style={{
                "--section-index": sectionIndex,
              }}
            >
              <h5>
                <SectionIcon size={16} />
                {section.heading}
              </h5>

              <ProgramFeatureList items={section.items} />
            </div>
          );
        })}

      </div>

      {/* MBA PROGRAM INFORMATION */}
      {program.programInfo && (
        <div className="education-program-info">
          <strong>Programs:</strong>
          <span>{program.programInfo}</span>
        </div>
      )}

      {/* CARD ACTIONS */}
      <div className="education-card-actions">

        <a
          href="#contact"
          className="education-primary-action"
          aria-label={`${program.primaryAction} - Contact Sebastian`}
        >
          <span>{program.primaryAction}</span>
          <ArrowUpRight size={17} />
        </a>

        <a
          href="#contact"
          className="education-secondary-action"
        >
          {program.secondaryAction}
        </a>

      </div>

    </article>
  );
}

/* =========================================
   MAIN SECTION
========================================= */

function EducationProgramsSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (!("IntersectionObserver" in window)) {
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
      className={`education-programs-section ${
        isVisible ? "education-section-visible" : ""
      }`}
      id="education-programs"
    >

      {/* BACKGROUND DECORATIONS */}
      <div className="education-background-grid" />
      <div className="education-glow education-glow-left" />
      <div className="education-glow education-glow-right" />

      <div className="container education-container">

        {/* SECTION HEADER */}
        <div className="education-section-header">

          <div className="education-eyebrow education-reveal">
            <GraduationCap size={17} />
            <span>SHAPE YOUR CAREER WITH US</span>
          </div>

          <h2 className="education-reveal education-delay-1">
            Explore Our{" "}
            <span>Educational Programs</span>
          </h2>

          <p className="education-reveal education-delay-2">
            Discover the right academic pathway for your future.
            From professional coaching to admission guidance,
            we help you take the next step towards your goals.
          </p>

          {/* TRUST INDICATORS */}
          <div className="education-trust-row education-reveal education-delay-3">

            <div className="education-trust-item">
              <GraduationCap size={19} />
              <span>Quality Education</span>
            </div>

            <div className="education-trust-item">
              <Globe2 size={19} />
              <span>India & Abroad</span>
            </div>

            <div className="education-trust-item">
              <CheckCircle2 size={19} />
              <span>Academic Guidance</span>
            </div>

          </div>
        </div>

        {/* FOUR PROGRAM CARDS */}
        <div className="education-programs-grid">

          {programs.map((program, index) => (
            <EducationProgramCard
              key={program.id}
              program={program}
              index={index}
            />
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="education-bottom-banner education-reveal">

          <div className="education-banner-icon">
            <GraduationCap size={32} />
          </div>

          <div className="education-banner-divider" />

          <div className="education-banner-heading">
            <h3>
              Your Future Deserves{" "}
              <span>the Right Guidance.</span>
            </h3>
          </div>

          <p>
            Make informed academic decisions with the support
            of Sebastian Institute of Education.
          </p>

          <div className="education-banner-tagline">
            KNOWLEDGE TODAY
            <span>|</span>
            A BRIGHTER TOMORROW
          </div>

        </div>

      </div>

      {/* BOTTOM GOLD ACCENT */}
      <div className="education-bottom-accent" />

    </section>
  );
}

export default EducationProgramsSection;
