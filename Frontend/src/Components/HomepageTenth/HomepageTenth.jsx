import React, { useEffect, useRef, useState } from "react";
import bgTourImage from "../../assets/jagannath-1.webp";
import "./HomepageTenth.css";

// Paste your YouTube / Vimeo EMBED link here, for example:
// "https://www.youtube.com/embed/YOUR_VIDEO_ID"
const VIDEO_URL = "";

const stats = [
  { value: "3+", label: "Years of Warm Hospitality" },
  { value: "4k+", label: "Happy Guests & Families" },
  { value: "24×7", label: "Attentive Guest Support" },
];

const HomepageTenth = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Scroll reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Close video with Escape + stop page scrolling behind it
  useEffect(() => {
    if (!isPlaying) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsPlaying(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPlaying]);

  return (
    <section
      className={`hero-tenth-section ${isVisible ? "hero-visible" : ""}`}
      ref={sectionRef}
    >
      {/* Background Image with Overlay */}
      <div className="hero-tenth-bg">
        <img
          src={bgTourImage}
          alt="JM Residency Puri stay near Jagannath Temple and sea beach"
          loading="lazy"
        />
        <div className="hero-tenth-overlay"></div>
      </div>

      {/* Main Content Container */}
      <div className="hero-tenth-container">
        {/* Left Text Content */}
        <div className="hero-tenth-content">
          <div className="hero-tenth-ornament">
            <span>✦</span>
            <i></i>
            <span>❧</span>
            <i></i>
            <span>✦</span>
          </div>

          <h1 className="hero-tenth-title">
            Experience JM Residency <br />
            <span>In the Sacred City of Puri</span>
          </h1>

          <p className="hero-tenth-description">
            Unwind in a calm, welcoming retreat designed around your peace of
            mind. At JM Residency, clean rooms, warm service, and easy access
            to Shree Jagannath Temple and Puri Sea Beach come together for an
            unforgettable stay.
          </p>

          <div className="hero-tenth-actions">
            <a href="/contact" className="hero-tenth-btn">
              <span className="hero-btn-text">BOOK YOUR STAY</span>
              <span className="hero-btn-arrow">→</span>
            </a>
          </div>

          {/* Quick stats */}
          <div className="hero-tenth-stats">
            {stats.map((item) => (
              <div className="hero-stat" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Play Button */}
        <div className="hero-tenth-right">
          <button
            className="hero-tenth-play-btn"
            onClick={() => setIsPlaying(true)}
            aria-label="Watch JM Residency Puri stay tour video"
          >
            <span className="play-pulse-ring"></span>
            <span className="play-pulse-ring-two"></span>
            <span className="play-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.87l11-6.86a1 1 0 0 0 0-1.74l-11-6.86a1 1 0 0 0-1.5.87z" />
              </svg>
            </span>
          </button>
          <span className="hero-play-label">Watch Stay Tour</span>
        </div>
      </div>

      {/* VIDEO MODAL */}
      {isPlaying && (
        <div
          className="hero-modal"
          onClick={() => setIsPlaying(false)}
          role="dialog"
          aria-modal="true"
          aria-label="JM Residency Puri stay tour video"
        >
          <button
            className="hero-modal-close"
            onClick={() => setIsPlaying(false)}
            aria-label="Close video"
          >
            ×
          </button>

          <div
            className="hero-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            {VIDEO_URL ? (
              <iframe
                src={`${VIDEO_URL}${VIDEO_URL.includes("?") ? "&" : "?"}autoplay=1`}
                title="JM Residency Puri stay tour video"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="hero-modal-empty">
                <h3>JM Residency Tour Coming Soon</h3>
                <p>Add your video embed link in VIDEO_URL to play it here.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default HomepageTenth;