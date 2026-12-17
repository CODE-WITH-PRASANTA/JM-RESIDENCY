import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import offerImage from "../../assets/image-2.webp";
import "./HomepageSixth.css";

const HomepageSixth = () => {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`offers-section ${isVisible ? "offers-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="offers-container">
        {/* SECTION HEADER */}
        <div className="offers-header">
          <div className="offers-heading">
            <div className="offers-ornament">
              <span>✦</span>
              <i></i>
              <span>❧</span>
              <i></i>
              <span>✦</span>
            </div>

            <p className="offers-subtitle">
              JM RESIDENCY · SEASONAL &amp; DIRECT STAY OFFERS
            </p>

            <h2>
              Special Stays in Puri
              <br />
              For Families &amp; Pilgrims
            </h2>
          </div>

          <Link to="/offer" className="all-offers-button">
            <span className="btn-text">VIEW ALL OFFERS</span>
            <span className="btn-arrow">→</span>
          </Link>
        </div>

        {/* MAIN CONTENT */}
        <div className="offers-content">
          {/* LEFT OFFER CONTENT */}
          <div className="offers-left">
            <p className="offers-description">
              Plan your trip to Puri with direct-booking privileges, extended
              family stay savings, and peaceful rooms near Jagannath Temple.
            </p>

            {/* OFFER COUPON */}
            <div className="offer-coupon">
              <div className="offer-details">
                <p className="offer-discount">SAVE UP TO 25% · DIRECT STAY</p>

                <h3>Family &amp; Darshan Retreat</h3>

                <p className="offer-copy">
                  Enjoy spotless rooms, calm surroundings, and warm hospitality
                  with easy access to Shree Jagannath Temple and Puri Sea Beach.
                </p>

                <Link to="/rooms" className="book-offer-button">
                  <span className="btn-text">EXPLORE ROOMS</span>
                  <span className="btn-arrow">→</span>
                </Link>
              </div>

              {/* OFFER TAG */}
              <div className="offer-tag">
                <svg viewBox="0 0 70 100" fill="none">
                  <path
                    d="M28 27C10 15 17 3 33 4C49 5 55 21 40 35L31 45"
                    stroke="#071a26"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M23 34L52 29L65 87L13 96L3 43L23 34Z"
                    fill="#f6efe0"
                    stroke="#b57a2c"
                    strokeWidth="2.2"
                  />
                  <circle cx="27" cy="39" r="4" fill="#c82323" />
                  <text
                    x="37"
                    y="59"
                    textAnchor="middle"
                    fill="#c82323"
                    fontSize="9.5"
                    fontWeight="bold"
                    transform="rotate(-12 37 59)"
                  >
                    JM
                  </text>
                  <text
                    x="37"
                    y="71"
                    textAnchor="middle"
                    fill="#071a26"
                    fontSize="8.5"
                    fontWeight="bold"
                    transform="rotate(-12 37 71)"
                  >
                    OFFER
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="offers-image-wrapper">
            <div className="offers-image">
              <img
                src={offerImage}
                alt="JM Residency Puri comfortable guest stay offer near temple and sea beach"
                loading="lazy"
              />

              <div className="offers-image-overlay"></div>

              <div className="image-caption">
                <span>JM RESIDENCY · PURI, ODISHA</span>
                <h3>Peaceful Comfort, Warm Care &amp; Great Value</h3>
              </div>

              <div className="image-floating-badge">
                <span>UP TO</span>
                <strong>25%</strong>
                <small>OFF</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageSixth;