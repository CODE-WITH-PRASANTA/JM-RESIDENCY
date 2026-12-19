import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import offerImage from "../../assets/home-3.webp";
import "./HomepageSixth.css";

const HomepageSixth = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  /* Start the reveal only once, when the section is near the screen */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`offers-section${isVisible ? " offers-visible" : ""}`}
      ref={sectionRef}
    >
      {/* Decorative background */}
      <div className="offers-pattern" aria-hidden="true"></div>

      <div className="offers-container">
        {/* ================= HEADER ================= */}
        <div className="offers-header">
          <div className="offers-heading">
            <span
              className="offers-eyebrow offers-reveal"
              style={{ "--d": "0.02s" }}
            >
              <span className="offers-eyebrow-dot" aria-hidden="true"></span>
              JM RESIDENCY · SEASONAL &amp; DIRECT STAY OFFERS
            </span>

            <h2 className="offers-title offers-reveal" style={{ "--d": "0.1s" }}>
              Special Stays in Puri
              <br className="offers-break" />{" "}
              <em>For Families &amp; Pilgrims</em>
            </h2>

            <span
              className="offers-title-line offers-reveal"
              style={{ "--d": "0.16s" }}
              aria-hidden="true"
            ></span>
          </div>

          <Link
            to="/offer"
            className="all-offers-button offers-reveal"
            style={{ "--d": "0.2s" }}
          >
            <span className="btn-text">VIEW ALL OFFERS</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        {/* ================= OFFER TICKET ================= */}
        <div className="offers-ticket offers-reveal" style={{ "--d": "0.28s" }}>
          {/* IMAGE SIDE */}
          <div className="offers-photo">
            <img
              src={offerImage}
              alt="JM Residency Puri comfortable guest stay offer near temple and sea beach"
              width="900"
              height="700"
              loading="lazy"
              decoding="async"
            />

            <div className="offers-photo-shade" aria-hidden="true"></div>

            <div className="image-floating-badge">
              <span>UP TO</span>
              <strong>25%</strong>
              <small>OFF</small>
            </div>

            <div className="image-caption">
              <span>JM RESIDENCY · PURI, ODISHA</span>
              <h3>Peaceful Comfort, Warm Care &amp; Great Value</h3>
              <i className="image-caption-line" aria-hidden="true"></i>
            </div>
          </div>

          {/* OFFER SIDE */}
          <div className="offers-panel">
            <span className="offers-notch offers-notch--a" aria-hidden="true"></span>
            <span className="offers-notch offers-notch--b" aria-hidden="true"></span>

            <div className="offers-panel-bg" aria-hidden="true"></div>

            {/* Decorative tag */}
            <div className="offer-tag" aria-hidden="true">
              <svg viewBox="0 0 70 100" fill="none">
                <path
                  d="M28 27C10 15 17 3 33 4C49 5 55 21 40 35L31 45"
                  stroke="#d9a85a"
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

            <div className="offers-panel-content">
              <p className="offer-discount">SAVE UP TO 25% · DIRECT STAY</p>

              <h3 className="offer-title">Family &amp; Darshan Retreat</h3>

              <p className="offers-description">
                Plan your trip to Puri with direct-booking privileges, extended
                family stay savings, and peaceful rooms near Jagannath Temple.
              </p>

              <span className="offer-divider" aria-hidden="true"></span>

              <p className="offer-copy">
                Enjoy spotless rooms, calm surroundings, and warm hospitality
                with easy access to Shree Jagannath Temple and Puri Sea Beach.
              </p>

              <Link to="/rooms" className="book-offer-button">
                <span className="btn-text">EXPLORE ROOMS</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageSixth;