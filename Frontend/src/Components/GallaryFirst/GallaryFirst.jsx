import React, { useEffect, useRef, useState } from "react";
import { API_BASE } from "../../config/api";
import "./GallaryFirst.css";

const GallaryFirst = ({ photos = [], loading = false }) => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`GallaryFirst-section ${
        visible ? "GallaryFirst-visible" : ""
      }`}
      ref={sectionRef}
    >
      <div className="GallaryFirst-container">
        {/* Section Heading */}
        <div className="GallaryFirst-heading">
          <div className="GallaryFirst-heading-left">
            <div className="GallaryFirst-decoration">
              <span></span>
              <span className="GallaryFirst-ornament">❧</span>
              <span></span>
            </div>

            <p className="GallaryFirst-subtitle">JM RESIDENCY · PURI GALLERY</p>

            <h2>Our Modern Spaces</h2>
          </div>

          <div className="GallaryFirst-heading-right">
            <p>
              Take a visual tour of JM Residency in Puri—featuring clean rooms,
              calm interiors, and thoughtful comforts crafted for a peaceful stay
              near Shree Jagannath Temple and Puri Sea Beach.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <p className="GallaryFirst-status">
            Loading JM Residency gallery photos...
          </p>
        ) : photos.length === 0 ? (
          <p className="GallaryFirst-status">
            No gallery photos uploaded yet.
          </p>
        ) : (
          <div className="GallaryFirst-grid">
            {photos.map((item, index) => (
              <div
                className={`GallaryFirst-card GallaryFirst-card-${(index % 6) + 1}`}
                key={item._id}
                style={{ "--delay": `${index * 120}ms` }}
              >
                <img
                  src={`${API_BASE}${item.image}`}
                  alt={`${item.title} - JM Residency Puri`}
                  loading="lazy"
                />

                <div className="GallaryFirst-overlay">
                  <div className="GallaryFirst-overlay-content">
                    <span className="GallaryFirst-overlay-line"></span>
                    <h3>{item.title}</h3>
                    <p>{item.category || item.location || "JM Residency, Puri"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default GallaryFirst;