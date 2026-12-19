import React, { useEffect, useRef, useState } from "react";
import bgTourImage from "../../assets/jagannath-1.webp";
import "./HomepageTenth.css";

// Paste your YouTube / Vimeo EMBED link here, for example:
// "https://www.youtube.com/embed/YOUR_VIDEO_ID"
const VIDEO_URL = "";

/* Edit these numbers to match your real data */
const stats = [
  { end: 3, suffix: "+", label: "Years of Warm Hospitality" },
  { end: 4, suffix: "k+", label: "Happy Guests & Families" },
  { text: "24×7", label: "Attentive Guest Support" },
];

const points = [
  "Minutes from Shree Jagannath Temple",
  "Spotless rooms, honest pricing",
  "Warm Odia hospitality",
];

/* Animated number (runs once when the section becomes visible) */
const CountUp = ({ end, suffix = "", active }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVal(end);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const dur = 1800;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      setVal(Math.round(end * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, end]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
};

const HomepageTenth = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Scroll reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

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
    if (!isPlaying) return undefined;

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
      {/* Background */}
      <div className="hero-tenth-bg" aria-hidden="true">
        <img src={bgTourImage} alt="" loading="lazy" />
        <div className="hero-tenth-overlay" />
        <div className="hero-tenth-glow" />
      </div>

      <div className="hero-tenth-container">
        {/* ============ LEFT: CONTENT ============ */}
        <div className="hero-tenth-content">
          <span className="hero-tenth-kicker hero-rise" style={{ "--d": 0 }}>
            <i aria-hidden="true" />
            Stay Experience · Puri, Odisha
          </span>

          <h2 className="hero-tenth-title hero-rise" style={{ "--d": 1 }}>
            Experience JM Residency
            <span>In the Sacred City of Puri</span>
          </h2>

          <p className="hero-tenth-description hero-rise" style={{ "--d": 2 }}>
            Unwind in a calm, welcoming retreat designed around your peace of
            mind. At JM Residency, clean rooms, warm service, and easy access
            to Shree Jagannath Temple and Puri Sea Beach come together for an
            unforgettable stay.
          </p>

          <ul className="hero-tenth-points hero-rise" style={{ "--d": 3 }}>
            {points.map((p) => (
              <li key={p}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5 12 4 4L19 6" />
                </svg>
                {p}
              </li>
            ))}
          </ul>

          <div className="hero-tenth-actions hero-rise" style={{ "--d": 4 }}>
            <a href="/contact" className="hero-tenth-btn">
              <span className="hero-btn-text">Book your stay</span>
              <span className="hero-btn-arrow">→</span>
            </a>

            <button
              type="button"
              className="hero-tenth-btn-ghost"
              onClick={() => setIsPlaying(true)}
            >
              <span className="hero-ghost-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.87l11-6.86a1 1 0 0 0 0-1.74l-11-6.86a1 1 0 0 0-1.5.87z" />
                </svg>
              </span>
              Watch tour
            </button>
          </div>
        </div>

        {/* ============ RIGHT: ARCH VISUAL ============ */}
        <div className="hero-tenth-visual">
          <div className="hero-tenth-arch">
            <div className="hero-tenth-arch-frame" aria-hidden="true" />
            <div className="hero-tenth-arch-photo">
              <img
                src={bgTourImage}
                alt="Welcoming room at JM Residency, Puri"
                loading="lazy"
              />
              <span className="hero-tenth-arch-shade" aria-hidden="true" />
            </div>

            {/* Play button with rotating text ring */}
            <button
              className="hero-tenth-play-btn"
              onClick={() => setIsPlaying(true)}
              aria-label="Watch JM Residency Puri stay tour video"
            >
              <svg className="hero-play-ring" viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <path
                    id="heroRingPath"
                    d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                  />
                </defs>
                <text>
                  <textPath href="#heroRingPath" startOffset="0">
                    WATCH STAY TOUR ✦ JM RESIDENCY ✦ WATCH STAY TOUR ✦
                  </textPath>
                </text>
              </svg>
              <span className="play-pulse-ring" />
              <span className="play-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.87l11-6.86a1 1 0 0 0 0-1.74l-11-6.86a1 1 0 0 0-1.5.87z" />
                </svg>
              </span>
            </button>

            {/* Floating badges */}
            <div className="hero-float hero-float--a">
              <span className="hero-float-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v3M9 21V12l3-4 3 4v9M5 21h14M3 21h2M19 21h2" />
                </svg>
              </span>
              <span>
                <strong>5 min walk</strong>
                <small>to Jagannath Temple</small>
              </span>
            </div>

            <div className="hero-float hero-float--b">
              <span className="hero-float-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span>
                <strong>Safe &amp; Spotless</strong>
                <small>Family friendly rooms</small>
              </span>
            </div>
          </div>
        </div>

        {/* ============ STATS BAND ============ */}
        <div className="hero-tenth-stats hero-rise" style={{ "--d": 5 }}>
          {stats.map((item) => (
            <div className="hero-stat" key={item.label}>
              <strong>
                {item.text ? (
                  item.text
                ) : (
                  <CountUp end={item.end} suffix={item.suffix} active={isVisible} />
                )}
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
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

          <div className="hero-modal-box" onClick={(event) => event.stopPropagation()}>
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