import React, { useEffect, useRef, useState } from "react";
import "./AboutFirst.css";

const highlights = [
  { value: "3+", suffix: "", label: "Years of Warm Hospitality" },
  { value: "4.9", suffix: "★", label: "Loved by Guests & Families" },
  { value: "24/7", suffix: "", label: "Attentive Guest Support" },
];

const chips = [
  "Near Shree Jagannath Temple",
  "Easy Puri Sea Beach access",
  "Transparent direct booking",
  "Round-the-clock care",
];

const AboutFirst = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    /* Respect reduced motion + browsers without IntersectionObserver */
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
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`about-first${visible ? " about-first--visible" : ""}`}
      ref={sectionRef}
    >
      {/* Decorative background */}
      <div className="about-first__pattern" aria-hidden="true"></div>
      <span className="about-first__watermark" aria-hidden="true">JM</span>

      <div className="about-first__container">
        {/* ================= LEFT : STORY ================= */}
        <div className="about-first__text">
          <span
            className="about-first__eyebrow about-first__reveal"
            style={{ "--d": "0s" }}
          >
            <span className="about-first__eyebrow-dot" aria-hidden="true"></span>
            ABOUT JM RESIDENCY
          </span>

          <p
            className="about-first__kicker about-first__reveal"
            style={{ "--d": "0.06s" }}
          >
            Your peaceful home in Puri
          </p>

          <h1
            className="about-first__heading about-first__reveal"
            style={{ "--d": "0.12s" }}
          >
            Warm Odia Hospitality <em>&amp; Restful Comfort</em> in Puri
          </h1>

          <span
            className="about-first__divider about-first__reveal"
            style={{ "--d": "0.18s" }}
            aria-hidden="true"
          ></span>

          <blockquote
            className="about-first__lead about-first__reveal"
            style={{ "--d": "0.24s" }}
          >
            Welcome to JM Residency — a calm, spotless guest house in Puri
            designed to make every pilgrim and family stay feel effortless and
            special.
          </blockquote>

          <p
            className="about-first__para about-first__reveal"
            style={{ "--d": "0.3s" }}
          >
            Thoughtfully located for easy access to Shree Jagannath Temple and
            Puri Sea Beach, JM Residency brings together quiet, well-kept rooms,
            genuine warmth, and dependable everyday comforts. Whether you are
            planning a short darshan trip or a relaxed coastal holiday with
            loved ones, we keep your stay simple, comfortable, and stress-free.
          </p>

          <p
            className="about-first__para about-first__reveal"
            style={{ "--d": "0.36s" }}
          >
            From friendly local guidance and clean interiors to transparent
            direct booking and round-the-clock care, our team is dedicated to
            making JM Residency the place you love returning to every time you
            visit Puri.
          </p>

          <ul
            className="about-first__chips about-first__reveal"
            style={{ "--d": "0.42s" }}
          >
            {chips.map((chip) => (
              <li key={chip}>
                <span aria-hidden="true">✦</span>
                {chip}
              </li>
            ))}
          </ul>
        </div>

        {/* ================= RIGHT : PROMISE PANEL ================= */}
        <aside
          className="about-first__panel about-first__reveal"
          style={{ "--d": "0.2s" }}
        >
          <span className="about-first__panel-glow" aria-hidden="true"></span>

          <div className="about-first__panel-head">
            <span className="about-first__panel-tag">OUR PROMISE</span>
            <span className="about-first__panel-star" aria-hidden="true">❧</span>
          </div>

          <ul className="about-first__stats">
            {highlights.map((item) => (
              <li className="about-first__stat" key={item.value}>
                <strong>
                  {item.value}
                  {item.suffix && <i>{item.suffix}</i>}
                </strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="about-first__signature">
            <div className="about-first__signature-name">JM Residency</div>
            <p className="about-first__manager">
              Hospitality &amp; Guest Care Team
              <span>JM Residency, Puri, Odisha</span>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default AboutFirst;