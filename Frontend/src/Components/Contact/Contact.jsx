import React, { useState } from "react";
import { API_BASE } from "../../config/api";
import "./Contact.css";

/* ---------- Icons ---------- */
const Icon = ({ name, size = 22 }) => {
  const paths = {
    pin: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.6" />
      </>
    ),
    phone: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.2 2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    message: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.7A8 8 0 1 1 21 12z" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    facebook: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
    x: <path d="M4 4l16 16M20 4 4 20" />,
    instagram: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    youtube: (
      <>
        <path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.5a2.8 2.8 0 0 0-1.9 2A29 29 0 0 0 1 11.8a29 29 0 0 0 .5 5.3 2.8 2.8 0 0 0 1.9 2c1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5a2.8 2.8 0 0 0 1.9-2 29 29 0 0 0 .5-5.3 29 29 0 0 0-.5-5.4z" />
        <path d="m9.75 15 5.75-3.25L9.75 8.5z" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

const SOCIALS = [
  { name: "facebook", label: "Facebook", href: "https://facebook.com" },
  { name: "x", label: "X", href: "https://x.com" },
  { name: "instagram", label: "Instagram", href: "https://instagram.com" },
  { name: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com" },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      const res = await fetch(`${API_BASE}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          package: "JM Residency Puri Stay Enquiry",
          source: "Contact Page",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send message.");

      setFeedback({
        type: "success",
        text: "Your message has been submitted successfully! Our JM Residency team in Puri will contact you shortly.",
      });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Could not send message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* ================= HERO ================= */}
      <section className="contact-page__hero">
        <span className="contact-page__eyebrow">
          <i aria-hidden="true" />
          JM Residency · Puri, Odisha
        </span>

        <h1 className="contact-page__title">
          Connect With JM Residency
          <br />
          <em>Near Temple &amp; Sea Beach in Puri</em>
        </h1>

        <span className="contact-page__rule" aria-hidden="true">
          <i />
        </span>

        <p className="contact-page__lead">
          Planning a visit to Shree Jagannath Temple or a relaxing stay near Puri
          Sea Beach? Reach out to JM Residency for room availability, family
          stay details, and friendly local assistance in Puri, Odisha.
        </p>
      </section>

      {/* ================= INFO CARDS ================= */}
      <section className="contact-page__cards" aria-label="Contact details">
        <article className="contact-page__card">
          <span className="contact-page__card-icon">
            <Icon name="pin" />
          </span>
          <h2 className="contact-page__card-title">Location</h2>
          <p className="contact-page__card-text">
            JM Residency
            <br />
            Grand Road &amp; Sea Beach Road Area
            <br />
            Puri, Odisha – 752001, India
          </p>
        </article>

        <article className="contact-page__card">
          <span className="contact-page__card-icon">
            <Icon name="phone" />
          </span>
          <h2 className="contact-page__card-title">Contact</h2>
          <p className="contact-page__card-text">
            <a href="tel:+917735682314">+91 77356 82314</a>
            <br />
            <a href="mailto:jmresidency.puri@gmail.com">jmresidency.puri@gmail.com</a>
          </p>
        </article>

        <article className="contact-page__card">
          <span className="contact-page__card-icon">
            <Icon name="clock" />
          </span>
          <h2 className="contact-page__card-title">Nearby &amp; Stay Hours</h2>
          <p className="contact-page__card-text">
            Near Shree Jagannath Temple &amp; Puri Sea Beach
            <br />
            24/7 Check-In &amp; Guest Support
          </p>
        </article>
      </section>

      {/* ================= FORM + MAP ================= */}
      <section className="contact-page__main">
        {/* Enquiry form */}
        <div className="contact-page__form-card">
          <div className="contact-page__form-head">
            <h2 className="contact-page__form-title">Send an Enquiry to JM Residency</h2>
            <p className="contact-page__form-sub">
              Share your dates and we will get back to you shortly.
            </p>
          </div>

          <form className="contact-page__form" onSubmit={handleSubmit}>
            <div className="contact-page__row">
              <label className="contact-page__field">
                <span className="contact-page__label">Your name *</span>
                <span className="contact-page__control">
                  <Icon name="user" size={18} />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name*"
                    autoComplete="name"
                    required
                  />
                </span>
              </label>

              <label className="contact-page__field">
                <span className="contact-page__label">Mobile number *</span>
                <span className="contact-page__control">
                  <Icon name="phone" size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Your Mobile Number (+91)*"
                    autoComplete="tel"
                    required
                  />
                </span>
              </label>
            </div>

            <label className="contact-page__field">
              <span className="contact-page__label">Your email *</span>
              <span className="contact-page__control">
                <Icon name="mail" size={18} />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email*"
                  autoComplete="email"
                  required
                />
              </span>
            </label>

            <label className="contact-page__field contact-page__field--grow">
              <span className="contact-page__label">Your message *</span>
              <span className="contact-page__control contact-page__control--area">
                <Icon name="message" size={18} />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us your check-in dates, family size, or room preference for your stay at JM Residency, Puri*"
                  rows="5"
                  required
                ></textarea>
              </span>
            </label>

            {feedback.text && (
              <p
                className={`contact-page__feedback ${
                  feedback.type === "error"
                    ? "contact-page__feedback--error"
                    : "contact-page__feedback--success"
                }`}
                role="alert"
              >
                {feedback.text}
              </p>
            )}

            <button type="submit" className="contact-page__submit" disabled={submitting}>
              <span>{submitting ? "Sending..." : "Send a message"}</span>
              <Icon name="arrow" size={19} />
            </button>
          </form>
        </div>

        {/* Map + social */}
        <aside className="contact-page__side">
          <div className="contact-page__map">
            <iframe
              title="JM Residency Puri Odisha Location Map"
              src="https://maps.google.com/maps?q=Puri%2C%20Odisha%20752001&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            <a
              className="contact-page__map-chip"
              href="https://www.google.com/maps/search/?api=1&query=Puri%2C%20Odisha%20752001"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-page__map-chip-icon">
                <Icon name="pin" size={18} />
              </span>
              <span className="contact-page__map-chip-text">
                <strong>JM Residency</strong>
                <small>Puri, Odisha – 752001</small>
              </span>
              <Icon name="arrow" size={17} />
            </a>
          </div>

          <div className="contact-page__social">
            <span className="contact-page__social-label">Social</span>
            <div className="contact-page__social-links">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                >
                  <Icon name={s.name} size={18} />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Contact;