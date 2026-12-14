
import React, { useEffect, useRef, useState } from "react";
import "./StudyLocationSection.css";
import india from "../../assets/india.png";
import abroad from "../../assets/abroad.png"

/* =========================================
   STUDY LOCATION DATA
========================================= */

const studyLocations = [
  {
    id: "india",
    number: "01",
    title: "Study in India",
    description:
      "Explore management and computer applications programs at institutions across India.",
    image:india,
    imageAlt: "University campus in India with students",
    locationLabel: "INDIA",
  },
  {
    id: "abroad",
    number: "02",
    title: "Study Abroad",
    description:
      "Explore international study pathways and understand country- and institution-specific requirements.",
    image:abroad,
    imageAlt: "International university students on campus",
    locationLabel: "INTERNATIONAL",
  },
];

/* =========================================
   STUDY LOCATION SECTION
========================================= */

function StudyLocationSection() {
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
      ref={sectionRef}
      className={`study-location-section ${
        isVisible ? "study-location-visible" : ""
      }`}
      id="study-locations"
    >
      <div className="container">

        {/* SECTION HEADER */}
        <div className="study-location-header">

          <div className="study-location-eyebrow study-reveal">
            <span className="study-eyebrow-line" />
            EXPLORE YOUR EDUCATION OPTIONS
          </div>

          <h2 className="study-location-heading study-reveal study-delay-1">
            Study in <span>India & Abroad</span>
          </h2>

          <p className="study-location-subtitle study-reveal study-delay-2">
            Explore professional education pathways in management
            and computer applications. Get academic guidance and
            support throughout the admission process for programs
            in India and abroad.
          </p>

          <div className="study-heading-accent study-reveal study-delay-3">
            <span />
          </div>

        </div>

        {/* LOCATION CARDS */}
        <div className="row g-4 study-location-grid">

          {studyLocations.map((location, index) => (
            <div
              className="col-12 col-md-6"
              key={location.id}
            >
              <article
                className="study-location-card"
                style={{
                  "--study-card-index": index,
                }}
              >

                {/* IMAGE */}
                <div className="study-location-image-wrapper">

                  <img
                    src={location.image}
                    alt={location.imageAlt}
                    className="study-location-image"
                    loading="lazy"
                    draggable="false"
                  />

                  <div className="study-location-image-overlay" />

                  <span className="study-location-number">
                    {location.number}
                  </span>

                  <span className="study-location-badge">
                    {location.locationLabel}
                  </span>

                  <div className="study-image-caption">
                    <span>EXPLORE EDUCATION</span>
                  </div>

                </div>

                {/* CONTENT */}
                <div className="study-location-content">

                  <div className="study-location-title-row">

                    <div>
                      <span className="study-location-kicker">
                        YOUR STUDY DESTINATION
                      </span>

                      <h3>{location.title}</h3>
                    </div>

                    <div className="study-location-arrow">
                      <span>↗</span>
                    </div>

                  </div>

                  <p>{location.description}</p>

                  <div className="study-location-card-line" />

                </div>

              </article>
            </div>
          ))}

        </div>

        {/* IMPORTANT INFORMATION */}
        <div className="study-location-note study-reveal study-delay-5">

          <div className="study-note-icon">
            <span>i</span>
          </div>

          <p>
            Admission eligibility, selection procedures, fees,
            recognition, and availability vary by institution,
            program, and country. Final admission decisions are
            made by the respective institutions.
          </p>

        </div>

      </div>
    </section>
  );
}

export default StudyLocationSection;
