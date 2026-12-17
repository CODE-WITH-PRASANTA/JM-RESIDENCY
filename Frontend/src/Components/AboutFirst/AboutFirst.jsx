
import React, { useEffect, useRef, useState } from "react";
import "./AboutFirst.css";

const highlights = [
  { value: "3+", label: "Years of Warm Hospitality" },
  { value: "4.9★", label: "Loved by Guests & Families" },
  { value: "24/7", label: "Attentive Guest Support" },
];

const AboutFirst = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    // Respect reduced motion settings
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-first ${visible ? "about-first--visible" : ""}`}
      ref={sectionRef}
    >
      <div className="about-first__container">

        <div className="about-first__ornament about-first__reveal">
          <span className="about-first__ornament-line"></span>
          <span className="about-first__ornament-symbol">❧</span>
          <span className="about-first__ornament-line"></span>
        </div>

        <p className="about-first__subtitle about-first__reveal">
          ABOUT JM RESIDENCY · YOUR PEACEFUL HOME IN PURI
        </p>

        <h1 className="about-first__heading about-first__reveal">
          Warm Odia Hospitality &amp; Restful Comfort in Puri
        </h1>

        <div className="about-first__content about-first__reveal">
          <span className="about-first__quote" aria-hidden="true">
            “
          </span>

          <p className="about-first__lead">
            Welcome to JM Residency — a calm, spotless guest house in Puri
            designed to make every pilgrim and family stay feel effortless and
            special.
          </p>

          <p>
            Thoughtfully located for easy access to Shree Jagannath Temple and
            Puri Sea Beach, JM Residency brings together quiet, well-kept rooms,
            genuine warmth, and dependable everyday comforts. Whether you are
            planning a short darshan trip or a relaxed coastal holiday with
            loved ones, we keep your stay simple, comfortable, and stress-free.
          </p>

          <p>
            From friendly local guidance and clean interiors to transparent
            direct booking and round-the-clock care, our team is dedicated to
            making JM Residency the place you love returning to every time you
            visit Puri.
          </p>
        </div>

        <div className="about-first__highlights">
          {highlights.map((item, index) => (
            <div
              className="about-first__highlight"
              key={item.value}
              style={{
                "--about-delay": `${index * 0.08}s`,
              }}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="about-first__signature about-first__reveal">
          <div className="about-first__signature-name">
            JM Residency
          </div>

          <p className="about-first__manager">
            Hospitality &amp; Guest Care Team
            <span>JM Residency, Puri, Odisha</span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutFirst;
