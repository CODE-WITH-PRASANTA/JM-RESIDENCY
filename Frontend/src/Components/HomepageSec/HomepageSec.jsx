import React, { useEffect, useRef, useState } from "react";
import homeAbout1 from "../../assets/jagannath-2.webp";
import homeAbout2 from "../../assets/jagannath-1.webp";
import "./HomepageSec.css";

const HomepageSec = () => {
  const sectionRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [experience, setExperience] = useState(0);

  // =====================================
  // SCROLL REVEAL
  // =====================================

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) observer.observe(currentSection);

    return () => observer.disconnect();
  }, []);

  // =====================================
  // EXPERIENCE COUNTER ANIMATION
  // =====================================

  useEffect(() => {
    if (!visible) return;

    let startTime = null;
    const duration = 2200;
    let animationFrame;

    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setExperience(Math.floor(easedProgress * 3));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateCounter);
      } else {
        setExperience(3);
      }
    };

    animationFrame = requestAnimationFrame(animateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [visible]);

  // =====================================
  // FEATURES
  // =====================================

  const features = [
    "Minutes From Shree Jagannath Temple & Sea Beach",
    "Spotless, Airy Rooms & Calm Family Atmosphere",
    "Transparent Pricing With Quick Direct Booking",
    "Helpful Local Guidance & 24×7 Guest Support",
  ];

  return (
    <section
      className={`homepage-about ${visible ? "about-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="about-container">
        {/* =====================================
             LEFT SIDE IMAGE COLLAGE
        ====================================== */}

        <div className="about-visual">
          {/* Main Guest House Image */}
          <div className="about-main-image">
            <img
              src={homeAbout1}
              alt="JM Residency peaceful guest house room in Puri near Jagannath Temple"
            />
            <div className="image-overlay"></div>
            <div className="image-shine"></div>
          </div>

          {/* 3 Years Experience Badge */}
          <div className="experience-badge">
            <span className="experience-number">{experience}+</span>
            <span className="experience-years">years</span>
            <span className="experience-text">Hospitality</span>
            <div className="badge-decoration"></div>
          </div>

          {/* Second Coastal Stay Image */}
          <div className="about-secondary-image">
            <img
              src={homeAbout2}
              alt="JM Residency welcoming stay near Puri Sea Beach and temple"
            />
            <div className="image-overlay"></div>
            <div className="image-shine"></div>
          </div>

          {/* Decorative Background Circle */}
          <div className="about-circle-decoration"></div>
        </div>

        {/* =====================================
             RIGHT SIDE CONTENT
        ====================================== */}

        <div className="about-content">
          {/* Ornament */}
          <div className="about-ornament reveal-item">
            <span></span>
            <div>❧</div>
            <span></span>
          </div>

          {/* About Label */}
          <span className="about-label reveal-item">
            ABOUT JM RESIDENCY · PURI, ODISHA
          </span>

          {/* Heading */}
          <h2 className="about-heading reveal-item">
            A Calm &amp; Welcoming
            <br className="desktop-break" />
            Sanctuary in the Heart
            <br className="desktop-break" />
            of Puri
          </h2>

          {/* Description */}
          <p className="about-description reveal-item">
            At JM Residency, every detail is designed to give you a restful,
            unhurried stay in Puri. Whether you are visiting for early-morning
            darshan at Shree Jagannath Temple, strolling along the golden shore,
            or enjoying a quiet family getaway, our clean rooms and attentive
            team make you feel right at home.
          </p>

          {/* Service Cards */}
          <div className="about-service-cards">
            <div className="about-service-card reveal-item">
              <div className="service-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path
                    d="M13 53H53M20 53V12L31 17V53M31 20H44L52 53M17 12H25M12 53V23M44 20V53"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <span>
                Prime Temple &amp;
                <br />
                Beach Access
              </span>
            </div>

            <div className="about-service-card reveal-item">
              <div className="service-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path
                    d="M32 7L46 12V26C46 37 38 44 32 47C26 44 18 37 18 26V12L32 7Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M26 25L30 29L38 20"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="32"
                    cy="49"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M13 57C13 49 21 45 27 45M51 57C51 49 43 45 37 45M8 55C8 49 12 46 17 46M56 55C56 49 52 46 47 46"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <span>
                Warm Family &amp;
                <br />
                Pilgrim Care
              </span>
            </div>
          </div>

          {/* Features List */}
          <div className="about-features">
            {features.map((feature, index) => (
              <div
                className="about-feature reveal-item"
                key={index}
                style={{ "--item-delay": `${1.25 + index * 0.15}s` }}
              >
                <span className="feature-icon">✧</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Book Room Button */}
          <a href="#booking" className="about-discover-button reveal-item">
            <span>Book Your Stay</span>
            <span className="discover-arrow">→</span>
            <span className="button-shine"></span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomepageSec;