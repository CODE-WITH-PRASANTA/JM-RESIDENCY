import React, { useEffect, useRef, useState } from "react";
import aboutFourthImg from "../../assets/jagannath-3.webp";
import "./AboutFourth.css";

const hotelBenefits = [
  "Minutes From Shree Jagannath Temple",
  "Spotless, Airy Rooms at Honest Rates",
  "Calm, Family-Friendly Atmosphere",
  "Simple & Quick Direct Booking",
];

const AboutFourth = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  /* Start the reveal only once, when the section is near the screen */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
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
      className={`about-fourth${visible ? " about-fourth--visible" : ""}`}
      ref={sectionRef}
    >
      {/* Decorative background */}
      <div className="about-fourth__pattern" aria-hidden="true"></div>

      <div className="about-fourth__container">
        {/* ================= CONTENT ================= */}
        <div className="about-fourth__content">
          <span
            className="about-fourth__eyebrow about-fourth__reveal"
            style={{ "--d": "0.05s" }}
          >
            <span className="about-fourth__eyebrow-dot" aria-hidden="true"></span>
            ABOUT JM RESIDENCY – YOUR PEACEFUL HOME IN PURI
          </span>

          <h2
            className="about-fourth__heading about-fourth__reveal"
            style={{ "--d": "0.12s" }}
          >
            Making Every Guest&apos;s Stay Special with{" "}
            <em>Warm Hospitality in Puri</em>
          </h2>

          <span
            className="about-fourth__divider about-fourth__reveal"
            style={{ "--d": "0.18s" }}
            aria-hidden="true"
          ></span>

          <p
            className="about-fourth__description about-fourth__reveal"
            style={{ "--d": "0.24s" }}
          >
            Welcome to a comfortable and restful stay in Puri, Odisha at JM
            Residency. Designed for families, pilgrims, and leisure travelers
            alike, we bring together clean, well-kept rooms, thoughtful everyday
            amenities, and genuine Odia hospitality just minutes from Shree
            Jagannath Temple and Puri Sea Beach.
          </p>

          {/* Benefits */}
          <ul className="about-fourth__benefits">
            {hotelBenefits.map((benefit, index) => (
              <li
                className="about-fourth__benefit about-fourth__reveal"
                key={benefit}
                style={{ "--d": `${0.3 + index * 0.07}s` }}
              >
                <span className="about-fourth__check">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12.5L10 17.5L19 7.5" />
                  </svg>
                </span>

                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Book Now Button */}
          <a
            href="/rooms"
            className="about-fourth__button about-fourth__reveal"
            style={{ "--d": "0.6s" }}
          >
            <span className="about-fourth__button-text">BOOK YOUR STAY</span>

            <span className="about-fourth__button-arrow">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 12H19M13 6L19 12L13 18" />
              </svg>
            </span>
          </a>
        </div>

        {/* ================= VISUAL ================= */}
        <div className="about-fourth__visual about-fourth__reveal-visual">
          <span className="about-fourth__dots" aria-hidden="true"></span>
          <span className="about-fourth__outline" aria-hidden="true"></span>

          <div className="about-fourth__image-frame">
            <img
              src={aboutFourthImg}
              alt="JM Residency - Peaceful guest house stay in Puri near Jagannath Temple and sea beach"
              className="about-fourth__image"
              width="800"
              height="1000"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Floating caption card */}
          <div className="about-fourth__caption">
            <span className="about-fourth__caption-tag">
              JM RESIDENCY · PURI, ODISHA
            </span>
            <p>Your Peaceful Family Retreat in the Heart of Puri.</p>
            <i className="about-fourth__caption-line" aria-hidden="true"></i>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFourth;