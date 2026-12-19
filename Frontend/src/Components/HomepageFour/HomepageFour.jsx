import React, { useEffect, useRef, useState } from "react";
import whyChoose1 from "../../assets/jagannath-3.webp";
import whyChoose2 from "../../assets/jagannath-2.webp";
import "./HomepageFour.css";

const FEATURES = [
  {
    title: "Effortless room reservations",
    text: "Book in minutes and arrive to a room that is ready for you.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="4" y="6" width="24" height="22" rx="3" />
        <path d="M4 13h24M10 3v6M22 3v6M12 20l3 3 5-6" />
      </svg>
    ),
  },
  {
    title: "Peaceful temple & beach stays",
    text: "Quiet rooms close to Shree Jagannath Temple and the sea beach.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3v5M13 6h6M7 28V15l9-7 9 7v13M3 28h26" />
        <path d="M13 28v-7a3 3 0 0 1 6 0v7" />
      </svg>
    ),
  },
  {
    title: "Spotless rooms, calm mornings",
    text: "Fresh linen, clean spaces and honest Odia hospitality.",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 4l2.6 6.4L25 13l-6.4 2.6L16 22l-2.6-6.4L7 13l6.4-2.6L16 4z" />
        <path d="M25 21l1.2 2.8L29 25l-2.8 1.2L25 29l-1.2-2.8L21 25l2.8-1.2L25 21z" />
      </svg>
    ),
  },
];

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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`why-section ${isVisible ? "why-visible" : ""}`}
      ref={sectionRef}
      aria-labelledby="why-heading"
    >
      <div className="why-container">
        {/* LEFT CONTENT */}
        <div className="why-content">
          <p className="why-eyebrow">Why choose JM Residency</p>

          <h2 className="why-heading" id="why-heading">
            Why JM Residency feels like <em>home</em> in Puri
          </h2>

          <p className="why-description">
            At JM Residency, we blend quiet comfort with heartfelt Odia
            hospitality so every visit to Puri feels effortless. From spotless
            rooms and calm mornings to quick access to Shree Jagannath Temple
            and the sea beach, we look after every detail of your stay.
          </p>

          <ul className="why-features">
            {FEATURES.map((f) => (
              <li className="why-feature" key={f.title}>
                <span className="why-feature-icon">{f.icon}</span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="why-actions">
            <a href="/about" className="why-button">
              <span>Explore JM Residency</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </a>
            <p className="why-note">
              Clean spaces, honest hospitality, and a calm retreat after darshan.
            </p>
          </div>
        </div>

        {/* RIGHT VISUALS */}
        <div className="why-visuals">
          <div className="why-arch-frame" aria-hidden="true"></div>

          <div className="why-arch">
            <img
              src={whyChoose1}
              alt="JM Residency welcoming guest room in Puri"
              loading="lazy"
            />
          </div>

          <div className="why-inset">
            <img
              src={whyChoose2}
              alt="JM Residency comfortable room near Jagannath Temple and Puri beach"
              loading="lazy"
            />
          </div>

          <div className="customer-badge">
            <h3>4k+</h3>
            <p>Happy guests</p>
          </div>

          <div className="why-tag">
            <span className="why-tag-dot" aria-hidden="true"></span>
            Close to Shree Jagannath Temple
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageFour;