import React from "react";
import "./EngineeringHeroSection.css";
import { useEffect, useState } from "react";
import engineeringbg3 from "../../assets/engineeringbg3.png";
import googleplay from "../../assets/googleplay.png";
import appstore from "../../assets/appstore.png";
import engineeringbg4 from "../../assets/engineeringbg4.png";

function EngineeringHeroSection() {


const [badgesVisible, setBadgesVisible] = useState(false);

useEffect(() => {
  const timer = setTimeout(() => {
    setBadgesVisible(true);
  }, 300);

  return () => clearTimeout(timer);
}, []);

  return (
    <section
      className="engv2-hero"
      style={{
        backgroundImage: `url(${engineeringbg4})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="engg-overlay"></div>

      <div className="container">
        <div className="row align-items-center">
          {/* LEFT CONTENT */}
          <div className="col-lg-6">
            <span className="engv2-badge">
              IN Trusted Engineering Consultancy
            </span>

            <h1 className="engv2-title">
              Build Your future in Engineering.
            </h1>

            <p className="engv2-desc">
              Explore Engineering education pathways in India and Abroad with academic guidance
              and support throughtout the admission process. 
            </p>


{/* ENGINEERING HERO BADGES */}
<div
  className={`engineering-hero-badges ${
    badgesVisible ? "is-visible" : ""
  }`}
>
  <span className="engineering-hero-badge">
    India
  </span>

  <span className="engineering-hero-badge">
    Abroad
  </span>

  <span className="engineering-hero-badge">
    Undergraduate Programs
  </span>

  <span className="engineering-hero-badge">
    Postgraduate Programs
  </span>
</div>


            <button className="engv2-btn">Sign Up</button>

            <div className="engv2-store">
              <span>Apply On the Go!</span>

              <div className="engv2-store-btns">
                <img src={googleplay} alt="playstore" />
                <img src={appstore} alt="appstore" />
              </div>
            </div>

            <p className="engv2-trust">
              <i className="bi bi-shield-check"></i>
              We follow Indian education compliance standards and transparent
              admission practices.
            </p>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="engv2-strip">
          <div>⭐ Explore Engineering Programs without confusion</div>
          <div>⭐ Scholarships, Fees & ROI in INR</div>
          <div>⭐ Apply Online, Track Admissions</div>
        </div>
      </div>
    </section>
  );
}

export default EngineeringHeroSection;
