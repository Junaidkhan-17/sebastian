import React, { useEffect, useState } from "react";
import herobg from "../../assets/herobg.jpg";

import { UsersRoundIcon } from "@animateicons/react/lucide";
//import { MedalIcon } from "@animateicons/react/lucide";
//import { GraduationCapIcon } from "@animateicons/react/lucide";
//import { LaptopMinimalCheckIcon } from "@animateicons/react/lucide";

import "./HeroSection.css";

/* ================= ANIMATED COUNTER ================= */
function Counter({ end, suffix = "", duration = 1800 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(end * easedProgress);

      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <h3>
      {count.toLocaleString("en-IN")}
      {suffix}
    </h3>
  );
}

/* ================= STAT CARD ================= */
function StatCard({
  icon: Icon,
  number,
  suffix = "",
  title,
  description,
  isText = false,
}) {
  return (
    <div className="hero-stat-wrapper">
      <div className="hero-stat-card">

        {/* ANIMATED ICON */}
        <div className="hero-stat-icon">
          {Icon && (
            <Icon
              size={48}
              duration={1}
              color="#142e59"
            />
          )}
        </div>

        {/* CONTENT */}
        <div className="hero-stat-info">

          {isText ? (
            <h3 className="hero-stat-text">{number}</h3>
          ) : (
            <Counter end={number} suffix={suffix} />
          )}

          <p className="hero-stat-title">
            {title}
          </p>

          {description && (
            <span className="hero-stat-description">
              {description}
            </span>
          )}

        </div>
      </div>
    </div>
  );
}

/* ================= HERO SECTION ================= */
function HeroSection() {
  const stats = [
    {
      icon: UsersRoundIcon,
      number: 5000,
      suffix: "+",
      title: "Students Guided",
      description: "Successful student journeys",
    },
    {
      icon: UsersRoundIcon,
      number: 10,
      suffix: "+",
      title: "Years Experience",
      description: "Academic guidance",
    },
    {
      icon: UsersRoundIcon,
      number: 95,
      suffix: "%",
      title: "Admission Success",
      description: "Exam-oriented learning",
    },
    {
      icon: UsersRoundIcon,
      number: "Live Classes",
      title: "Online & Offline",
      description: "Flexible learning modes",
      isText: true,
    },
  ];

  const courses = [
    "MBA",
    "PGDM",
    "MCA",
    "Engineering",
    "MBBS",
    "BAMS",
  ];

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `url(${herobg})`,
      }}
    >

      {/* BACKGROUND OVERLAY */}
      <div className="hero-overlay"></div>

      {/* DECORATIONS */}
      <div className="hero-decoration hero-decoration-one"></div>
      <div className="hero-decoration hero-decoration-two"></div>

      <div className="container hero-content">

        {/* LEFT CONTENT */}
        <div className="hero-left">

          {/* EYEBROW */}
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line"></span>
            <span>YOUR FUTURE STARTS HERE</span>
          </div>

          {/* MAIN HEADING */}
          <h1 className="hero-title">
            Welcome To

            <span className="hero-brand-name">
              Sebastian
            </span>

            <span className="hero-institute-name">
              Institute Of Education
            </span>
          </h1>

          {/* UNDERLINE */}
          <div className="hero-title-underline">
            <span></span>
          </div>

          {/* SECONDARY HEADING */}
          <h2 className="hero-title-sec">
            Learn. <span>Level Up.</span> Lead.
          </h2>

          {/* SUBTITLE */}
          <p className="hero-subtitle">
            A trusted educational institute for coaching,
            career guidance and academic support.
          </p>

          {/* DESCRIPTION */}
          <p className="hero-description">
            We provide quality education, professional coaching
            and academic guidance for students pursuing:
          </p>

          {/* COURSES */}
          <div className="hero-course-list">
            {courses.map((course, index) => (
              <span
                key={course}
                style={{ "--course-index": index }}
              >
                {course}
              </span>
            ))}
          </div>

          {/* TRUST MESSAGE */}
          <div className="hero-trust-message">
            <i className="bi bi-mortarboard-fill"></i>

            <p>
              Helping students achieve their dream of studying
              in top colleges across India and abroad with
              comprehensive admission guidance.
            </p>
          </div>

        </div>

        {/* STAT CARDS */}
        <div className="hero-stats-container">
          <div className="row hero-stats-row">

            {stats.map((stat, index) => (
              <div
                className="col-6 col-lg-3"
                key={index}
              >
                <StatCard {...stat} />
              </div>
            ))}

          </div>
        </div>

      </div>

      {/* BOTTOM ACCENT */}
      <div className="hero-bottom-accent"></div>

    </section>
  );
}

export default HeroSection;