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

  // Start the animations only when the section is on screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-fourth ${visible ? "about-fourth--visible" : ""}`}
      ref={sectionRef}
    >
      <div className="about-fourth__container">
        {/* Left Content */}
        <div className="about-fourth__content">
          {/* Decorative Ornament */}
          <div className="about-fourth__ornament">
            <span></span>
            <b>❧</b>
            <span></span>
          </div>

          <p className="about-fourth__eyebrow">
            ABOUT JM RESIDENCY – YOUR PEACEFUL HOME IN PURI
          </p>

          <h2 className="about-fourth__heading">
            Making Every Guest&apos;s Stay Special
            <br className="about-fourth__desktop-break" />
            with Warm Hospitality in Puri
          </h2>

          <p className="about-fourth__description">
            Welcome to a comfortable and restful stay in Puri, Odisha at JM
            Residency. Designed for families, pilgrims, and leisure travelers
            alike, we bring together clean, well-kept rooms, thoughtful everyday
            amenities, and genuine Odia hospitality just minutes from Shree
            Jagannath Temple and Puri Sea Beach.
          </p>

          {/* Benefits */}
          <div className="about-fourth__benefits">
            {hotelBenefits.map((benefit, index) => (
              <div className="about-fourth__benefit" key={index}>
                <span className="about-fourth__check">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12.5L10 17.5L19 7.5" />
                  </svg>
                </span>

                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* Book Now Button */}
          <a href="/rooms" className="about-fourth__button">
            <span className="about-fourth__button-text">BOOK YOUR STAY</span>

            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12H19M13 6L19 12L13 18" />
            </svg>
          </a>
        </div>

        {/* Right Image */}
        <div className="about-fourth__visual">
          <div className="about-fourth__image-frame">
            <img
              src={aboutFourthImg}
              alt="JM Residency - Peaceful guest house stay in Puri near Jagannath Temple and sea beach"
              className="about-fourth__image"
              loading="lazy"
            />

            <div className="about-fourth__image-overlay"></div>

            <div className="about-fourth__image-caption">
              <span>JM RESIDENCY · PURI, ODISHA</span>
              <p>Your Peaceful Family Retreat in the Heart of Puri.</p>
              <i className="about-fourth__caption-line"></i>
            </div>
          </div>

          {/* Decorative frame behind the image */}
          <div className="about-fourth__corner"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutFourth;