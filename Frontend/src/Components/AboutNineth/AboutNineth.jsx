import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import "./AboutNineth.css";

import jagannath1 from "../../assets/jagannath-1.webp";
import jagannath2 from "../../assets/jagannath-2.webp";
import jagannath3 from "../../assets/jagannath-3.webp";
import jagannath4 from "../../assets/jagannath-4.webp";
import jagannath5 from "../../assets/jagannath-5.webp";
import jagannath6 from "../../assets/jagannath-6.webp";

/* =========================================
   SETTINGS
========================================= */

const CLOSE_DELAY = 380; /* must match the closing animation in CSS */
const SPEED_DESKTOP = 48; /* marquee speed, px per second */
const SPEED_MOBILE = 36;

/* =========================================
   GALLERY IMAGES
========================================= */

const galleryImages = [
  { id: 1, image: jagannath1, title: "Elegant Interiors", alt: "JM Residency gallery view 1" },
  { id: 2, image: jagannath2, title: "Comfort & Calm", alt: "JM Residency gallery view 2" },
  { id: 3, image: jagannath3, title: "Sacred Surroundings", alt: "JM Residency gallery view 3" },
  { id: 4, image: jagannath4, title: "Timeless Luxury", alt: "JM Residency gallery view 4" },
  { id: 5, image: jagannath5, title: "Warm Hospitality", alt: "JM Residency gallery view 5" },
  { id: 6, image: jagannath6, title: "Heritage Charm", alt: "JM Residency gallery view 6" },
];

/* =========================================
   SMALL SVG ICONS
========================================= */

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const ArrowIcon = ({ dir = "right" }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    style={{ transform: dir === "left" ? "rotate(180deg)" : "none" }}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

/* =========================================
   SINGLE PHOTO CARD
========================================= */

const GalleryCard = React.memo(({ item, index, onOpen, hidden = false }) => (
  <button
    type="button"
    className="about-nineth-card"
    onClick={() => onOpen(index)}
    aria-label={`Open ${item.title}`}
    tabIndex={hidden ? -1 : 0}
  >
    <div className="about-nineth-frame">
      <img
        src={item.image}
        alt={item.alt}
        width="340"
        height="240"
        loading="eager"
        decoding="async"
        draggable="false"
      />

      <div className="about-nineth-caption">
        <span className="about-nineth-number">
          {String(item.id).padStart(2, "0")}
        </span>
        <span className="about-nineth-caption-title">{item.title}</span>
      </div>
    </div>
  </button>
));

/* =========================================
   LIGHTBOX (rendered on document.body)
========================================= */

const Lightbox = ({ index, anim, closing, onClose, onNext, onPrev, onSelect }) => {
  const item = galleryImages[index];
  const touchStart = useRef(null);
  const closeBtnRef = useRef(null);

  /* Focus the close button when opened */
  useEffect(() => {
    closeBtnRef.current?.focus({ preventScroll: true });
  }, []);

  /* Preload neighbouring images so next/prev never flashes */
  useEffect(() => {
    const total = galleryImages.length;
    [(index + 1) % total, (index - 1 + total) % total].forEach((i) => {
      const img = new Image();
      img.src = galleryImages[i].image;
    });
  }, [index]);

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;

    /* Only horizontal swipes count */
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) onNext();
    else onPrev();
  };

  return createPortal(
    <div
      className={`about-nineth-lightbox${closing ? " is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      {/* Top bar: counter + CLOSE */}
      <div className="about-nineth-lb-top" onClick={(e) => e.stopPropagation()}>
        <span className="about-nineth-lb-counter">
          <b>{String(index + 1).padStart(2, "0")}</b>
          <i /> {String(galleryImages.length).padStart(2, "0")}
        </span>

        <button
          ref={closeBtnRef}
          type="button"
          className="about-nineth-lb-close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          <span>CLOSE</span>
          <CloseIcon />
        </button>
      </div>

      {/* Previous */}
      <button
        type="button"
        className="about-nineth-lb-arrow about-nineth-lb-prev"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
      >
        <ArrowIcon dir="left" />
      </button>

      {/* Image */}
      <figure
        className="about-nineth-lb-figure"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="about-nineth-lb-imgwrap" key={index} data-anim={anim}>
          <img src={item.image} alt={item.alt} draggable="false" decoding="async" />
        </div>

        <figcaption>
          <span className="about-nineth-lb-line" />
          {item.title}
          <span className="about-nineth-lb-line" />
        </figcaption>
      </figure>

      {/* Next */}
      <button
        type="button"
        className="about-nineth-lb-arrow about-nineth-lb-next"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
      >
        <ArrowIcon dir="right" />
      </button>

      {/* Thumbnails */}
      <div className="about-nineth-lb-thumbs" onClick={(e) => e.stopPropagation()}>
        {galleryImages.map((thumb, i) => (
          <button
            key={thumb.id}
            type="button"
            className={`about-nineth-lb-thumb${i === index ? " is-active" : ""}`}
            onClick={() => onSelect(i)}
            aria-label={`Show ${thumb.title}`}
          >
            <img src={thumb.image} alt="" draggable="false" decoding="async" />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
};

/* =========================================
   ABOUT NINETH COMPONENT
========================================= */

const AboutNineth = () => {
  const [active, setActive] = useState(null);
  const [anim, setAnim] = useState("open");
  const [closing, setClosing] = useState(false);
  const [inView, setInView] = useState(true);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const groupRef = useRef(null);
  const closeTimer = useRef(null);
  const activeRef = useRef(null);

  activeRef.current = active;

  /* ---------- Lightbox controls ---------- */

  const open = useCallback((i) => {
    setAnim("open");
    setClosing(false);
    setActive(i);
  }, []);

  const close = useCallback(() => {
    if (closeTimer.current) return;
    setClosing(true);
    closeTimer.current = setTimeout(() => {
      setActive(null);
      setClosing(false);
      closeTimer.current = null;
    }, CLOSE_DELAY);
  }, []);

  const next = useCallback(() => {
    setAnim("next");
    setActive((i) => (i === null ? i : (i + 1) % galleryImages.length));
  }, []);

  const prev = useCallback(() => {
    setAnim("prev");
    setActive((i) =>
      i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  const select = useCallback((i) => {
    const current = activeRef.current;
    if (current === null || i === current) return;
    setAnim(i > current ? "next" : "prev");
    setActive(i);
  }, []);

  /* ---------- Keyboard + page scroll lock ---------- */

  useEffect(() => {
    if (active === null) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
    };
  }, [active, close, next, prev]);

  /* ---------- Constant marquee speed on every screen size ---------- */

  useEffect(() => {
    const group = groupRef.current;
    const track = trackRef.current;
    if (!group || !track || typeof ResizeObserver === "undefined") return undefined;

    const update = () => {
      const width = group.getBoundingClientRect().width;
      if (!width) return;
      const speed = window.innerWidth <= 768 ? SPEED_MOBILE : SPEED_DESKTOP;
      track.style.setProperty("--nineth-duration", `${(width / speed).toFixed(2)}s`);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(group);

    return () => observer.disconnect();
  }, []);

  /* ---------- Pause marquee when the section is offscreen ---------- */

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  /* ---------- Cleanup ---------- */

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    []
  );

  const paused = active !== null || !inView;

  return (
    <section
      ref={sectionRef}
      className={`about-nineth${paused ? " about-nineth--paused" : ""}`}
    >
      {/* Decorative background */}
      <div className="about-nineth-pattern" aria-hidden="true"></div>
      <span className="about-nineth-glow about-nineth-glow--amber" aria-hidden="true"></span>
      <span className="about-nineth-glow about-nineth-glow--crimson" aria-hidden="true"></span>

      {/* HEADER */}
      <div className="about-nineth-heading">
        <span className="about-nineth-eyebrow">
          <span className="about-nineth-eyebrow-dot" aria-hidden="true"></span>
          OUR GALLERY
        </span>

        <h2 className="about-nineth-title">
          Glimpses of <em>Elegance</em>
        </h2>

        <span className="about-nineth-title-line" aria-hidden="true"></span>

        <p className="about-nineth-subtitle">
          Discover our world of beautiful spaces and timeless luxury.
        </p>
      </div>

      {/* INFINITE GALLERY */}
      <div className="about-nineth-gallery" aria-label="Photo gallery">
        <div className="about-nineth-track" ref={trackRef}>
          <div className="about-nineth-group" ref={groupRef}>
            {galleryImages.map((item, index) => (
              <GalleryCard key={item.id} item={item} index={index} onOpen={open} />
            ))}
          </div>

          {/* Duplicate group for a seamless loop */}
          <div className="about-nineth-group" aria-hidden="true">
            {galleryImages.map((item, index) => (
              <GalleryCard
                key={`dup-${item.id}`}
                item={item}
                index={index}
                onOpen={open}
                hidden
              />
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM DETAIL */}
      <div className="about-nineth-bottom">
        <span className="about-nineth-bottom-line" />
        <span className="about-nineth-bottom-text">INSPIRED BY BEAUTIFUL LIVING</span>
        <span className="about-nineth-bottom-line" />
      </div>

      {/* LIGHTBOX */}
      {active !== null && (
        <Lightbox
          index={active}
          anim={anim}
          closing={closing}
          onClose={close}
          onNext={next}
          onPrev={prev}
          onSelect={select}
        />
      )}
    </section>
  );
};

export default AboutNineth;