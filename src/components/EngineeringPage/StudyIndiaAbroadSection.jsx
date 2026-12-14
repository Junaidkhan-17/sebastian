
import React, { useEffect, useRef } from "react";
import "./StudyIndiaAbroadSection.css";

import engindia from "../../assets/engindia.png";
import engabroad from "../../assets/engabroad.png";

/* =========================================
   STUDY DESTINATIONS DATA
========================================= */

const studyDestinations = [
  {
    id: "india",
    number: "01",
    title: "Study in India",
    subtitle: "Explore opportunities closer to home",
    description:
      "Explore engineering colleges and universities across India, including available courses, eligibility criteria, entrance requirements, and admission pathways.",
    image:engindia,
    imageAlt: "Modern university campus in India",
    location: "INDIA",
  },
  {
    id: "abroad",
    number: "02",
    title: "Study Abroad",
    subtitle: "Discover global education opportunities",
    description:
      "Discover international engineering programs and learn about university requirements, academic qualifications, application procedures, and study opportunities.",
    image:engabroad,
    imageAlt: "International university campus",
    location: "INTERNATIONAL",
  },
];

/* =========================================
   STUDY INDIA & ABROAD SECTION
========================================= */

function StudyIndiaAbroadSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const animatedElements = section.querySelectorAll(
      ".study-reveal"
    );

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      animatedElements.forEach((element) => {
        element.classList.add("study-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("study-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="study-india-abroad-section"
      id="study-india-abroad"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div className="study-section-header">

          <div className="study-eyebrow study-reveal">
            <span className="study-eyebrow-line"></span>
            YOUR ENGINEERING JOURNEY
          </div>

          <h2 className="study-section-title study-reveal">
            Study in <span>India</span> & Abroad
          </h2>

          <p className="study-section-description study-reveal">
            Explore engineering education opportunities
            across India and around the world. Discover
            institutions, understand admission requirements,
            and find an academic pathway that matches your
            future goals.
          </p>

          <div className="study-title-accent study-reveal">
            <span></span>
          </div>

        </div>

        {/* DESTINATION CARDS */}

        <div className="row g-4 study-destinations-grid">

          {studyDestinations.map((destination, index) => (
            <div
              className="col-12 col-md-6"
              key={destination.id}
            >
              <article
                className="study-destination-card study-reveal"
                style={{
                  "--study-delay": `${index * 300}ms`,
                }}
              >

                {/* IMAGE */}

                <div className="study-image-wrapper">

                  <img
                    src={destination.image}
                    alt={destination.imageAlt}
                    className="study-destination-image"
                    loading="lazy"
                    draggable="false"
                  />

                  <div className="study-image-overlay"></div>

                  <span className="study-card-number">
                    {destination.number}
                  </span>

                  <span className="study-location-label">
                    {destination.location}
                  </span>

                  <div className="study-image-bottom-accent"></div>

                </div>

                {/* CONTENT */}

                <div className="study-card-content">

                  <div className="study-card-heading">

                    <div>
                      <span className="study-card-subtitle">
                        {destination.subtitle}
                      </span>

                      <h3>{destination.title}</h3>
                    </div>

                    <span className="study-card-arrow">
                      ↗
                    </span>

                  </div>

                  <p className="study-card-description">
                    {destination.description}
                  </p>

                  <div className="study-card-footer">
                    <span className="study-footer-line"></span>
                    <span>ACADEMIC GUIDANCE & ADMISSION SUPPORT</span>
                  </div>

                </div>

              </article>
            </div>
          ))}

        </div>

        {/* BOTTOM INFORMATION */}

        <div className="study-information-note study-reveal">

          <span className="study-information-icon">
            i
          </span>

          <p>
            Admission eligibility, selection procedures, fees,
            recognition, and availability vary by institution,
            program, and country. Final admission decisions
            are made by the respective institutions.
          </p>

        </div>

      </div>
    </section>
  );
}

export default StudyIndiaAbroadSection;
