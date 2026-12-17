import React, { useEffect, useRef, useState } from "react";
import "./HomepageFifth.css";

const services = [
  {
    title: "Temple & Beach Access",
    description:
      "Conveniently located for easy darshan mornings at Shree Jagannath Temple and relaxing strolls along Puri Sea Beach.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M12 53h40M18 53V27l14-11 14 11v26" />
        <path d="M26 53V39h12v14M32 10v6M28 13h8" />
        <path d="M10 31l8-7 8 7M38 31l8-7 8 7" />
      </svg>
    ),
  },
  {
    title: "Pure-Veg Dining & Tea",
    description:
      "Start your day with fresh morning tea, wholesome meals, and calm dining options suited for pilgrims and families.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M12 34h40c0 11-8 18-20 18S12 45 12 34Z" />
        <path d="M18 34c0-8 6-14 14-14s14 6 14 14M25 16c2-4 7-6 12-4M32 9c5-2 11 1 13 6M9 34h46M22 52v5h20v-5" />
      </svg>
    ),
  },
  {
    title: "24×7 Care & Travel Help",
    description:
      "Round-the-clock front desk assistance, local travel guidance, and thoughtful support whenever you need it.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none">
        <path d="M14 34v-4a18 18 0 0 1 36 0v4" />
        <rect x="10" y="32" width="8" height="14" rx="4" />
        <rect x="46" y="32" width="8" height="14" rx="4" />
        <path d="M46 46a14 14 0 0 1-14 10h-4" />
      </svg>
    ),
  },
  {
    title: "High-Speed Wi-Fi & Power",
    description:
      "Enjoy dependable high-speed connectivity, full power backup, and clean, quiet rooms throughout your stay.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none">
        <rect x="10" y="36" width="44" height="17" rx="3" />
        <path d="M17 36c8-9 22-9 30 0M23 29c5-5 13-5 18 0M29 23c2-2 5-2 7 0" />
        <circle cx="20" cy="45" r="1.5" />
        <path d="M34 45h12M18 53v4M46 53v4" />
      </svg>
    ),
  },
];

const HomepageFifth = () => {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`hotel-services-section ${
        isVisible ? "services-visible" : ""
      }`}
      ref={sectionRef}
    >
      <div className="services-background-overlay"></div>

      <div className="services-layout">
        <div className="services-panel">
          <div className="services-heading">
            <div className="services-ornament">
              <span>✦</span>
              <i></i>
              <span>❧</span>
              <i></i>
              <span>✦</span>
            </div>

            <p className="services-subtitle">JM RESIDENCY · GUEST AMENITIES</p>

            <h2>Thoughtful Care for Every Guest</h2>
          </div>

          <div className="services-list">
            {services.map((service, index) => (
              <div
                className="hotel-service-item"
                key={service.title}
                style={{ "--item-index": index }}
              >
                <div className="hotel-service-icon">{service.icon}</div>

                <div className="hotel-service-info">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="services-bottom-line">
            <span></span>
            <p>Stay closer to peace, comfort, and warmth at JM Residency</p>
            <span></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageFifth;