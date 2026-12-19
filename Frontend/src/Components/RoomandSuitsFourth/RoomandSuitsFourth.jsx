import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import RoomShowcaseImg from "../../assets/home-4.webp";
import "./RoomandSuitsFourth.css";

const FeatureIcon = ({ type }) => {
  const common = {
    width: 34,
    height: 34,
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "traveller":
      return (
        <svg {...common}>
          <path d="M10 46V26a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v20" />
          <path d="M6 46h52" />
          <path d="M12 46v6M52 46v6" />
          <rect x="16" y="25" width="13" height="8" rx="2" />
          <rect x="35" y="25" width="13" height="8" rx="2" />
          <path d="M10 36h44" />
        </svg>
      );

    case "budget":
      return (
        <svg {...common}>
          <path d="M14 52h36" />
          <path d="M22 52V20l10-8 10 8v32" />
          <path d="M14 52V32h8M42 32h8v20" />
          <path d="M29 28h6M29 36h6" />
          <path d="M28 52v-9a4 4 0 0 1 8 0v9" />
        </svg>
      );

    case "family":
      return (
        <svg {...common}>
          <circle cx="22" cy="18" r="5" />
          <circle cx="42" cy="18" r="5" />
          <circle cx="32" cy="25" r="4" />
          <path d="M12 46c0-7 5-12 10-12s10 5 10 12" />
          <path d="M32 46c0-7 5-12 10-12s10 5 10 12" />
          <path d="M23 50c0-5 4-9 9-9s9 4 9 9" />
        </svg>
      );

    case "modern":
      return (
        <svg {...common}>
          <path d="M32 10l4 8 9 1-6 6 2 9-9-4-9 4 2-9-6-6 9-1 4-8z" />
          <path d="M14 44c5-3 10-3 15 0s10 3 15 0 8-3 10-1" />
          <path d="M14 51c5-3 10-3 15 0s10 3 15 0 8-3 10-1" />
        </svg>
      );

    default:
      return null;
  }
};

const roomHighlights = [
  {
    id: 1,
    type: "traveller",
    tag: "CLEAN ROOMS IN PURI",
    title: "Comfortable and Well-Maintained Rooms for Every Traveller",
    description:
      "Clean and hygienic rooms at JM Residency for a peaceful stay—ideal for solo guests, couples, and group travellers seeking reliable accommodation in Puri.",
    dark: true,
  },
  {
    id: 2,
    type: "budget",
    tag: "BUDGET GUEST HOUSE PURI",
    title: "Affordable Family Rooms and Budget Accommodation in Puri",
    description:
      "Best budget guest house in Puri for families with affordable rooms near Jagannath Temple and easy access to Jagannath Dham.",
    dark: false,
  },
  {
    id: 3,
    type: "family",
    tag: "FAMILY GUEST HOUSE PURI",
    title: "Find the Perfect Room for Your Family Vacation in Puri",
    description:
      "Family-friendly guest house in Puri, Odisha offering spacious bedding, warm hospitality, and a comfortable stay near Puri Sea Beach.",
    dark: false,
  },
  {
    id: 4,
    type: "modern",
    tag: "JM RESIDENCY COMFORT",
    title: "Enjoy a Relaxing Stay with Modern Room Facilities",
    description:
      "Experience AC and non-AC comfort, spotless washrooms, high-speed Wi-Fi, and 24/7 pilgrim support when you book JM Residency online.",
    dark: true,
  },
];

/* One-shot reveal: no scroll listener, observer stops after it fires. */
const useReveal = (threshold = 0.15) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      setShown(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown];
};

const OfferCard = ({ item, index }) => {
  const [ref, shown] = useReveal(0.2);

  return (
    <article
      ref={ref}
      className={`RoomFourth__offer ${item.dark ? "RoomFourth__offer--dark" : ""} ${
        shown ? "is-in" : ""
      }`}
      style={{ "--d": `${(index % 2) * 110}ms` }}
    >
      <div className="RoomFourth__offer-top">
        <span className="RoomFourth__icon">
          <FeatureIcon type={item.type} />
        </span>
        <span className="RoomFourth__tag">{item.tag}</span>
      </div>

      <h3 className="RoomFourth__offer-title">{item.title}</h3>

      <span className="RoomFourth__offer-line" aria-hidden="true">
        <i />
      </span>

      <p className="RoomFourth__offer-text">{item.description}</p>
    </article>
  );
};

const RoomandSuitsFourth = () => {
  const [headRef, headShown] = useReveal(0.2);
  const [stageRef, stageShown] = useReveal(0.15);

  return (
    <section className="RoomFourth">
      <div className="RoomFourth__container">
        {/* SECTION HEADER */}
        <div
          ref={headRef}
          className={`RoomFourth__header ${headShown ? "is-in" : ""}`}
        >
          <div className="RoomFourth__ornament" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <p className="RoomFourth__subtitle">
            JM RESIDENCY · FOR FAMILIES &amp; PILGRIMS IN PURI
          </p>

          <h2 className="RoomFourth__heading">
            Why Choose JM Residency
            <br />
            <em>for Your Puri Trip?</em>
          </h2>

          <p className="RoomFourth__lead">
            Plan your spiritual journey to Jagannath Dham with affordable rooms
            near Jagannath Temple and a comfortable stay near Puri Sea Beach.
          </p>
        </div>

        {/* IMAGE STAGE + FEATURE CARDS */}
        <div className="RoomFourth__bento">
          <div
            ref={stageRef}
            className={`RoomFourth__stage ${stageShown ? "is-in" : ""}`}
          >
            <img
              className="RoomFourth__stage-img"
              src={RoomShowcaseImg}
              alt="Clean and hygienic family guest house rooms at JM Residency Puri near Jagannath Temple and Puri Sea Beach"
              loading="lazy"
              decoding="async"
            />
            <div className="RoomFourth__stage-shade" />

            <span className="RoomFourth__stage-pill">
              <i aria-hidden="true" />
              JM RESIDENCY · PURI
            </span>

            <div className="RoomFourth__stage-body">
              <strong className="RoomFourth__stage-title">
                Near Temple &amp; Beach
              </strong>

              <Link to="/booking" className="RoomFourth__button">
                <span className="RoomFourth__btn-text">
                  BOOK JM RESIDENCY ONLINE
                </span>
                <span className="RoomFourth__btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="RoomFourth__grid">
            {roomHighlights.map((item, index) => (
              <OfferCard item={item} index={index} key={item.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomandSuitsFourth;