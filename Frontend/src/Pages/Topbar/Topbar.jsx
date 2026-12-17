
import React from "react";

import {
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import {
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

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

          <a
            href="tel:+917735682314"
            className="Topbar__item Topbar__phone"
          >
            <span className="Topbar__icon-wrap">
              <Phone
                size={13}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </span>

            <span>+91 77356 82314</span>
          </a>

          <span
            className="Topbar__divider"
            aria-hidden="true"
          />

          <div className="Topbar__item Topbar__location">
            <MapPin
              size={13}
              strokeWidth={2.2}
              aria-hidden="true"
            />

            <span>
              Puri, Odisha · Near Temple &amp; Sea Beach
            </span>
          </div>

          <span
            className="Topbar__divider Topbar__divider--hours"
            aria-hidden="true"
          />

          <div className="Topbar__item Topbar__hours">
            <Clock
              size={13}
              strokeWidth={2.2}
              aria-hidden="true"
            />

            <span>24/7 Front Desk</span>
          </div>

        </div>

        {/* RIGHT: SOCIAL MEDIA */}
        <div className="Topbar__right">

          <span className="Topbar__follow-label">
            Connect:
          </span>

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
              <FaWhatsapp
                size={14}
                aria-hidden="true"
              />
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
              <FaInstagram
                size={14}
                aria-hidden="true"
              />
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
              <FaYoutube
                size={14}
                aria-hidden="true"
              />
            </a>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Topbar;
