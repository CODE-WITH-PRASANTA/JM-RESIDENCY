import React from "react";

import { Phone, MapPin, Clock } from "lucide-react";

import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";

import "./Topbar.css";

const Topbar = () => {
  return (
    <div
      className="Topbar"
      role="region"
      aria-label="Contact and social information"
    >
      <div className="Topbar__container">
        {/* LEFT: CONTACT INFORMATION */}
        <div className="Topbar__left">
          {/* PHONE */}
          <a href="tel:+917735682314" className="Topbar__item Topbar__phone">
            <span className="Topbar__icon-wrap Topbar__icon-wrap--gold">
              <Phone size={14} strokeWidth={2.4} aria-hidden="true" />
            </span>

            <span className="Topbar__phone-number">+91 77356 82314</span>
          </a>

          <span className="Topbar__divider" aria-hidden="true" />

          {/* LOCATION */}
          <div className="Topbar__item Topbar__location">
            <span className="Topbar__icon-wrap">
              <MapPin size={14} strokeWidth={2.2} aria-hidden="true" />
            </span>

            <span className="Topbar__text">
              Puri, Odisha · Near Temple &amp; Sea Beach
            </span>
          </div>

          <span
            className="Topbar__divider Topbar__divider--hours"
            aria-hidden="true"
          />

          {/* FRONT DESK HOURS */}
          <div className="Topbar__item Topbar__hours">
            <span className="Topbar__icon-wrap">
              <Clock size={14} strokeWidth={2.2} aria-hidden="true" />
              <span className="Topbar__pulse" aria-hidden="true" />
            </span>

            <span className="Topbar__text">24/7 Front Desk</span>
          </div>
        </div>

        {/* CENTER: TAGLINE (wide screens only) */}
        <p className="Topbar__tagline">
          <i aria-hidden="true" />
          <span>Stay Closer to the Divine</span>
          <i aria-hidden="true" />
        </p>

        {/* RIGHT: SOCIAL MEDIA */}
        <div className="Topbar__right">
          <span className="Topbar__follow-label">Connect</span>

          <div className="Topbar__socials">
            {/* WHATSAPP */}
            <a
              href="https://wa.me/917735682314"
              target="_blank"
              rel="noopener noreferrer"
              className="Topbar__social-link Topbar__social-link--whatsapp"
              aria-label="Chat with us on WhatsApp"
              title="WhatsApp"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="Topbar__social-link Topbar__social-link--instagram"
              aria-label="Follow us on Instagram"
              title="Instagram"
            >
              <FaInstagram size={16} aria-hidden="true" />
            </a>

            {/* YOUTUBE */}
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="Topbar__social-link Topbar__social-link--youtube"
              aria-label="Subscribe on YouTube"
              title="YouTube"
            >
              <FaYoutube size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;