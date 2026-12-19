import React, { useEffect, useRef, useState } from "react";
import homeAbout1 from "../../assets/jagannath-5.webp";
import homeAbout2 from "../../assets/jagannath-2.webp";
import serviceImage from "../../assets/image-2.webp";
import "./ServiceFirst.css";

/* =========================================
   FACILITY ICONS
========================================= */

const FacilityIcon = ({ type }) => {
  const common = {
    width: 40,
    height: 40,
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "air":
      return (
        <svg {...common}>
          <rect x="8" y="12" width="48" height="25" rx="4" />
          <path d="M14 29h36M20 44c0 5-2 8-6 11M29 44v12M38 44v12M47 44c0 5 2 8 6 11" />
          <circle cx="45" cy="20" r="1" fill="currentColor" />
          <circle cx="50" cy="20" r="1" fill="currentColor" />
        </svg>
      );

    case "wifi":
      return (
        <svg {...common}>
          <rect x="5" y="38" width="54" height="16" rx="4" />
          <path d="M12 38V10h4l2 28M48 38V10h4l2 28M24 20c5-5 11-5 16 0M20 26c7-7 17-7 24 0M27 32c3-3 7-3 10 0M13 46h3M22 46h3M31 46h3M40 46h3" />
        </svg>
      );

    case "lock":
      return (
        <svg {...common}>
          <rect x="9" y="8" width="39" height="48" rx="4" />
          <path d="M20 17h4v4h-4zM30 17h4v4h-4zM40 17h2v4h-2zM20 27h4v4h-4zM30 27h4v4h-4zM40 27h2v4h-2zM20 37h4v4h-4zM30 37h4v4h-4zM40 37h2v4h-2zM24 49h28" />
          <path d="M49 20c4-4 8-4 12 0M52 25c2-2 4-2 6 0" />
        </svg>
      );

    case "gym":
      return (
        <svg {...common}>
          <path d="M9 48h44M14 48l5-9h25l6 9M22 39l14-29M36 10l5 2-5 8M18 39l-3-4M42 39l-4-3M9 48c-3 0-5 2-5 5s2 5 5 5h45c3 0 5-2 5-5s-2-5-5-5" />
        </svg>
      );

    case "food":
      return (
        <svg {...common}>
          <circle cx="32" cy="34" r="17" />
          <circle cx="32" cy="34" r="12" />
          <path d="M9 9v18M5 9v9M13 9v9M9 27v28M54 9c-5 5-6 12-6 18v7h8V9h-2zM56 34v21" />
        </svg>
      );

    case "pool":
      return (
        <svg {...common}>
          <path d="M9 27h46M14 27V17a9 9 0 0118 0v10M34 27V17a9 9 0 0118 0v10" />
          <path d="M20 27V18M26 27V18M40 27V18M46 27V18M7 38c5-4 9 4 14 0s9 4 14 0 9 4 14 0 7 2 8 0M7 47c5-4 9 4 14 0s9 4 14 0 9 4 14 0 7 2 8 0M7 56c5-4 9 4 14 0s9 4 14 0 9 4 14 0 7 2 8 0" />
        </svg>
      );

    default:
      return null;
  }
};

/* =========================================
   FACILITY OVERVIEW DATA
========================================= */

const facilities = [
  {
    icon: "air",
    title: "Temple & Beach Access",
    subtitle: "Convenient stay near Jagannath Temple & Puri Beach",
  },
  {
    icon: "wifi",
    title: "Connected & Comfy",
    subtitle: "Smooth stay essentials for work, family & travel",
  },
  {
    icon: "lock",
    title: "Family-Friendly Stays",
    subtitle: "Spacious, welcoming rooms for families & groups",
  },
  {
    icon: "gym",
    title: "Easy Direct Booking",
    subtitle: "Hassle-free room inquiries & stay planning in Puri",
  },
  {
    icon: "food",
    title: "Spotless Housekeeping",
    subtitle: "Clean, tidy rooms & fresh linens for restful sleep",
  },
  {
    icon: "pool",
    title: "24×7 Guest Support",
    subtitle: "Attentive local assistance throughout your Puri visit",
  },
];

/* =========================================
   DETAILED FACILITY DATA
========================================= */

const detailedFacilities = [
  {
    number: "01",
    category: "JM RESIDENCY · PURI",
    title: "A Calm, Restful Stay Near Shree Jagannath Temple",
    description:
      "Make your visit to Puri effortless at JM Residency. Designed with quiet interiors, tidy rooms, and thoughtful touches, our stay gives pilgrims and travelers a peaceful place to rest before and after darshan.",
    image: homeAbout1,
    imageAlt: "JM Residency peaceful stay in Puri near Shree Jagannath Temple",
    features: [
      "Easy reach to Shree Jagannath Temple & Puri Sea Beach",
      "Clean, well-kept rooms with comfortable bedding",
      "Calm surroundings ideal for rest after darshan",
      "Simple, direct booking with transparent details",
    ],
    imagePosition: "left",
    tag: "PEACEFUL & WELCOMING",
  },
  {
    number: "02",
    category: "FAMILY & GROUP HOSPITALITY",
    title: "Thoughtful Comfort for Families & Travelling Groups",
    description:
      "Whether you are travelling with elders, children, or a family group, JM Residency focuses on warmth, cleanliness, and practical everyday convenience so everyone in your group feels at home in Puri.",
    image: homeAbout2,
    imageAlt: "JM Residency family-friendly rooms and hospitality in Puri, Odisha",
    features: [
      "Spacious, comfortable layouts suited for families & elders",
      "Warm Odia hospitality and helpful local guidance",
      "Tidy washrooms and dependable daily housekeeping",
      "Smooth coordination for multi-room family stays",
    ],
    imagePosition: "right",
    tag: "FAMILY & GROUP READY",
  },
  {
    number: "03",
    category: "GUEST CARE & CONVENIENCE",
    title: "Everyday Essentials & Round-the-Clock Care at JM Residency",
    description:
      "From quick check-in assistance and reliable room care to helpful directions around Puri's temples and coastline, JM Residency keeps every part of your trip simple and stress-free.",
    image: serviceImage,
    imageAlt: "JM Residency guest services and comfortable stay experience in Puri",
    features: [
      "24×7 front desk support for arrival & local queries",
      "Clean rooms prepared with care before every arrival",
      "Close to Puri Sea Beach, markets & key landmarks",
      "Friendly team dedicated to a memorable stay in Puri",
    ],
    imagePosition: "left",
    tag: "COMFORT & CONVENIENCE",
  },
];

/* =========================================
   REVEAL HOOK
   One tiny IntersectionObserver per block. It fires once, then stops
   watching, so there is no scroll listener and no work while scrolling.
========================================= */

const useReveal = (threshold = 0.14) => {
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

/* =========================================
   SMALL COMPONENTS
========================================= */

const FacilityCard = ({ item, index }) => {
  const [ref, shown] = useReveal(0.2);

  return (
    <article
      ref={ref}
      className={`service-first__facility-card ${shown ? "is-in" : ""}`}
      style={{ "--d": `${(index % 3) * 90}ms` }}
    >
      <span className="service-first__facility-icon">
        <FacilityIcon type={item.icon} />
      </span>

      <span className="service-first__facility-line" aria-hidden="true">
        <i />
      </span>

      <h3 className="service-first__facility-name">{item.title}</h3>
      <p className="service-first__facility-text">{item.subtitle}</p>
    </article>
  );
};

const DetailRow = ({ item }) => {
  const [ref, shown] = useReveal(0.12);
  const reverse = item.imagePosition === "right";

  return (
    <article
      ref={ref}
      className={`service-first__detail-row ${
        reverse ? "service-first__detail-row--reverse" : ""
      } ${shown ? "is-in" : ""}`}
    >
      {/* IMAGE */}
      <div className="service-first__image-wrap">
        <div className="service-first__image-frame" aria-hidden="true" />

        <div className="service-first__image">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            decoding="async"
          />
          <div className="service-first__image-shade" />
        </div>

        <div className="service-first__image-badge">
          <span>JM RESIDENCY · PURI, ODISHA</span>
          <strong>{item.number} / 03</strong>
        </div>
      </div>

      {/* CONTENT */}
      <div className="service-first__detail-content">
        <span className="service-first__number" aria-hidden="true">
          {item.number}
        </span>

        <span className="service-first__category">{item.category}</span>

        <h3 className="service-first__detail-title">{item.title}</h3>

        <span className="service-first__divider" aria-hidden="true">
          <i />
        </span>

        <p className="service-first__description">{item.description}</p>

        <ul className="service-first__features">
          {item.features.map((feature, i) => (
            <li
              className="service-first__feature"
              key={feature}
              style={{ "--i": i }}
            >
              <span className="service-first__feature-check" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12 4.5 4.5L19 7" />
                </svg>
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="service-first__detail-bottom">
          <span className="service-first__detail-tag">{item.tag}</span>

          <a
            href="/rooms"
            className="service-first__cta"
            aria-label={`Explore rooms for ${item.category}`}
          >
            <span>Explore rooms</span>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
};

/* =========================================
   MAIN COMPONENT
========================================= */

const ServiceFirst = () => {
  const [headRef, headShown] = useReveal(0.2);
  const [detailHeadRef, detailHeadShown] = useReveal(0.2);

  return (
    <section className="service-first">
      {/* =================================
          FACILITIES OVERVIEW
      ================================= */}
      <div className="service-first__overview">
        <div
          ref={headRef}
          className={`service-first__heading ${headShown ? "is-in" : ""}`}
        >
          <div className="service-first__ornament" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <p className="service-first__eyebrow">
            JM RESIDENCY · HOSPITALITY &amp; FACILITIES IN PURI
          </p>

          <h2 className="service-first__title">
            Thoughtful Services at JM Residency
            <br />
            <em>in Puri, Odisha</em>
          </h2>

          <p className="service-first__intro">
            Stay close to Shree Jagannath Temple, Puri Sea Beach, and key spots
            around the city—supported by clean rooms, warm service, and
            dependable care at JM Residency.
          </p>
        </div>

        <div className="service-first__facility-grid">
          {facilities.map((item, index) => (
            <FacilityCard item={item} index={index} key={item.title} />
          ))}
        </div>
      </div>

      {/* =================================
          DETAILED FACILITIES
      ================================= */}
      <div className="service-first__details">
        <div
          ref={detailHeadRef}
          className={`service-first__details-heading ${detailHeadShown ? "is-in" : ""}`}
        >
          <span className="service-first__details-kicker">
            EXPLORE PURI FROM JM RESIDENCY
          </span>

          <h2 className="service-first__details-title">
            Comfort, Warmth &amp; Ease
            <br />
            <em>for Your Stay in Puri.</em>
          </h2>

          <p className="service-first__details-text">
            Stay close to Shree Jagannath Temple, Puri Sea Beach, and local
            highlights—with clean, welcoming rooms at JM Residency for
            families, pilgrims, and guests.
          </p>

          <span className="service-first__heading-line" aria-hidden="true" />
        </div>

        {detailedFacilities.map((item) => (
          <DetailRow item={item} key={item.number} />
        ))}
      </div>
    </section>
  );
};

export default ServiceFirst;