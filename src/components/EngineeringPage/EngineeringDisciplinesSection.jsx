
import React, { useEffect, useRef } from "react";
import "./EngineeringDisciplinesSection.css";

import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";
import image4 from "../../assets/image4.png";
import image5 from "../../assets/image5.png";
import image6 from "../../assets/image6.png";

/* =========================================
   ENGINEERING DISCIPLINES DATA
========================================= */

const engineeringDisciplines = [
  {
    id: "computer-engineering",
    number: "01",
    title: "Computer Engineering",
    description:
      "Explore computing, programming, software development, and technology.",
    image:image1,
    imageAlt: "Students working with computers in a technology workspace",
  },
  {
    id: "mechanical-engineering",
    number: "02",
    title: "Mechanical Engineering",
    description:
      "Discover machine design, manufacturing, and engineering systems.",
    image:image2,
    imageAlt: "Mechanical engineering workshop and machinery",
  },
  {
    id: "civil-engineering",
    number: "03",
    title: "Civil Engineering",
    description:
      "Explore construction, infrastructure, structural design, and planning.",
    image:image3,
    imageAlt: "Architectural and civil engineering construction design",
  },
  {
    id: "electrical-engineering",
    number: "04",
    title: "Electrical Engineering",
    description:
      "Learn about electrical systems, power, circuits, and energy.",
    image:image4,
    imageAlt: "Engineering students working with technical equipment",
  },
  {
    id: "electronics-communication",
    number: "05",
    title: "Electronics & Communication",
    description:
      "Explore electronics, communication systems, and embedded technologies.",
    image:image5,
    imageAlt: "Electronics engineering laboratory equipment",
  },
  {
    id: "emerging-engineering",
    number: "06",
    title: "Emerging Engineering Fields",
    description:
      "Discover areas such as robotics, artificial intelligence, and related technologies.",
    image:image6,
    imageAlt: "Modern robotics and emerging engineering technology",
  },
];

/* =========================================
   ENGINEERING DISCIPLINES SECTION
========================================= */

function EngineeringDisciplinesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const elements = section.querySelectorAll(
      ".engineering-reveal, .engineering-discipline-card"
    );

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reduceMotion ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((element) => {
        element.classList.add("engineering-in-view");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("engineering-in-view");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="engineering-disciplines-section"
      id="engineering-disciplines"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION HEADER */}
        <div className="engineering-disciplines-header">

          <div className="engineering-disciplines-eyebrow engineering-reveal">
            <span className="engineering-disciplines-eyebrow-line" />
            DISCOVER YOUR ENGINEERING PATHWAY
          </div>

          <h2 className="engineering-disciplines-heading engineering-reveal">
            Explore Engineering <span>Disciplines</span>
          </h2>

          <p className="engineering-disciplines-description engineering-reveal">
            Discover a range of engineering fields and choose
            an academic pathway aligned with your interests,
            strengths, and career aspirations.
          </p>

          <div className="engineering-heading-accent engineering-reveal">
            <span />
          </div>

        </div>

        {/* DISCIPLINE CARDS */}
        <div className="row g-4 engineering-disciplines-grid">

          {engineeringDisciplines.map((discipline, index) => (
            <div
              className="col-12 col-md-6"
              key={discipline.id}
            >
              <article
                className="engineering-discipline-card"
                style={{
                  "--engineering-card-index": index,
                }}
              >

                {/* IMAGE */}
                <div className="engineering-discipline-image-wrapper">

                  <img
                    src={discipline.image}
                    alt={discipline.imageAlt}
                    className="engineering-discipline-image"
                    loading="lazy"
                    draggable="false"
                  />

                  <div className="engineering-discipline-image-overlay" />

                  <span className="engineering-discipline-number">
                    {discipline.number}
                  </span>

                  <span className="engineering-image-caption">
                    ENGINEERING DISCIPLINE
                  </span>

                </div>

                {/* CONTENT */}
                <div className="engineering-discipline-content">

                  <div className="engineering-discipline-title-row">

                    <h3>{discipline.title}</h3>

                    <span
                      className="engineering-discipline-arrow"
                      aria-hidden="true"
                    >
                      ↗
                    </span>

                  </div>

                  <p>{discipline.description}</p>

                  <div className="engineering-discipline-bottom-line" />

                </div>

              </article>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default EngineeringDisciplinesSection;
