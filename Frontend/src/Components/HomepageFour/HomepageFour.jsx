import React, { useEffect, useRef, useState } from "react";
import whyChoose1 from "../../assets/jagannath-3.webp";
import whyChoose2 from "../../assets/jagannath-2.webp";
import "./HomepageFour.css";

const HomepageFour = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`why-section ${isVisible ? "why-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="why-container">
        {/* LEFT CONTENT */}
        <div className="why-content">
          <div className="why-subtitle">
            <div className="why-ornament">
              <span></span>
              <div>❧</div>
              <span></span>
            </div>
            <p>WHY CHOOSE JM RESIDENCY</p>
          </div>

          <h2 className="why-heading">
            Why JM Residency
            <br />
            Feels Like Home in Puri
          </h2>

          <p className="why-description">
            At JM Residency, we blend quiet comfort with heartfelt Odia
            hospitality so every visit to Puri feels effortless. From spotless
            rooms and calm mornings to quick access to Shree Jagannath Temple and
            the sea beach, we look after every detail of your stay.
          </p>

          {/* FEATURES */}
          <div className="why-features">
            <div className="why-feature">
              <div className="why-feature-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path d="M8 55h48M15 55V31l17-13 17 13v24" />
                  <path d="M23 55V40h18v15M27 13l5-7 5 7M32 6v11" />
                  <path d="M8 27l7-10 7 10M4 27h22M46 31h10v24" />
                  <path d="M50 38h3M50 44h3M50 50h3M25 45h4M35 45h4" />
                </svg>
              </div>
              <span>
                Effortless Room
                <br />
                Reservations
              </span>
            </div>

            <div className="why-feature">
              <div className="why-feature-icon">
                <svg viewBox="0 0 64 64" fill="none">
                  <path d="M6 29L32 7l26 22M11 25v32h42V25" />
                  <path d="M18 39h28v12H18zM23 39v-5h18v5" />
                  <path d="M14 57v-6M50 57v-6M25 16h14" />
                  <path d="M42 18l5-5 5 5M47 13v10" />
                  <path d="M22 45h5M37 45h5" />
                </svg>
              </div>
              <span>
                Peaceful Temple
                <br />
                &amp; Beach Stays
              </span>
            </div>
          </div>

          <div className="why-divider"></div>

          <div className="why-highlight">
            <span className="highlight-arrow">→</span>
            <p>
              Clean spaces, honest hospitality, and a calm retreat after darshan
              in Puri.
            </p>
          </div>

          <a href="/about" className="why-button">
            <span className="why-button-text">EXPLORE JM RESIDENCY</span>
            <span className="why-button-arrow">→</span>
          </a>
        </div>

        {/* RIGHT IMAGE CARDS */}
        <div className="why-visuals">
          <div className="why-circle"></div>

          <div className="why-image-card why-image-one">
            <img
              src={whyChoose1}
              alt="JM Residency welcoming hospitality and guest spaces in Puri"
            />
          </div>

          <div className="why-image-card why-image-two">
            <img
              src={whyChoose2}
              alt="JM Residency comfortable rooms near Jagannath Temple and Puri beach"
            />
          </div>

          <div className="customer-badge">
            <h3>4k+</h3>
            <p>
              Happy
              <br />
              Guests
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageFour;