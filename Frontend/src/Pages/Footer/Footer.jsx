import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from "../../assets/JM Residency Logo.webp"; // adjust path if your assets folder differs
import "./Footer.css";

/* ---------- Footer data (same sections as the navbar) ---------- */
const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Rooms & Suites', href: '/rooms' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

const USEFUL_LINKS = [
  { label: 'Offer', href: '/offer' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Our Happy Clients', href: '/clients' },
  { label: 'FAQ', href: '/faq' },
  { label: 'News', href: '/news' },
];

const ADDRESS_TEXT = 'Near Asha Kalyani Mandap, Puri, 752001';
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `JM Residency Guest House, ${ADDRESS_TEXT}`
)}`;

const CONTACTS = [
  {
    key: 'phone',
    label: 'Call Us Anytime',
    value: '+91 77356 82314',
    href: 'tel:+917735682314',
    icon: 'phone',
    external: false,
  },
  {
    key: 'mail',
    label: 'Send Us An Email',
    value: 'info@jmresidency.com',
    href: 'mailto:info@jmresidency.com',
    icon: 'mail',
    external: false,
  },
  {
    key: 'address',
    label: 'Find Us (Open in Maps)',
    value: ADDRESS_TEXT,
    href: GOOGLE_MAPS_URL,
    icon: 'pin',
    external: true,
  },
];

const SOCIALS = [
  { key: 'facebook', label: 'Facebook', href: '#' },
  { key: 'instagram', label: 'Instagram', href: '#' },
  { key: 'youtube', label: 'YouTube', href: '#' },
  { key: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/917735682314' },
];

/* ---------- Icons ---------- */
const Icon = ({ name }) => {
  const common = {
    viewBox: '0 0 24 24',
    width: 20,
    height: 20,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  switch (name) {
    case 'phone':
      return (
        <svg {...common}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
      );
    case 'link':
      return (
        <svg {...common} width={22} height={22} strokeWidth={2}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common} width={22} height={22} strokeWidth={2}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case 'phone-title':
      return (
        <svg {...common} width={22} height={22} strokeWidth={2}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
      );
    case 'chevron':
      return (
        <svg {...common} width={13} height={13} strokeWidth={3}>
          <path d="M9 5l7 7-7 7" />
        </svg>
      );
    case 'arrow':
      return (
        <svg {...common} width={15} height={15} strokeWidth={2.4}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...common} width={18} height={18}>
          <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common} width={18} height={18}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...common} width={18} height={18}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5z" fill="currentColor" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg {...common} width={18} height={18}>
          <path d="M4 20l1.2-4A8 8 0 1 1 8.2 19L4 20z" />
          <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .7a3 3 0 0 1-1.7-1.7l.7-1-1-2L9 9.5z" />
        </svg>
      );
    default:
      return null;
  }
};

/* ---------- Temple ornament (sits on the wave) ---------- */
const TempleMark = () => (
  <svg className="footer__temple" viewBox="0 0 48 58" aria-hidden="true">
    <path d="M24 1v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M24 1.5l9 2.6-9 2.6z" fill="currentColor" />
    <circle cx="24" cy="12.5" r="2.2" fill="currentColor" />
    <ellipse cx="24" cy="18" rx="7.5" ry="3.2" fill="currentColor" />
    <path d="M14 46C14 33 18 24 24 20c6 4 10 13 10 26z" fill="currentColor" />
    <path d="M17 38h14M16 32h16M18 26h12" stroke="#071a26" strokeWidth="1.1" opacity="0.55" />
    <rect x="9" y="45" width="30" height="4" rx="1" fill="currentColor" />
    <rect x="4" y="49" width="40" height="5" rx="1" fill="currentColor" />
    <path d="M21 45v-4a3 3 0 0 1 6 0v4z" fill="#071a26" />
  </svg>
);

/* ---------- Section: brand + subscribe + socials ---------- */
const FooterBrand = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | done | error

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = /^\S+@\S+\.\S+$/.test(email);
    if (!ok) {
      setStatus('error');
      return;
    }
    // TODO: connect to your newsletter API here
    setStatus('done');
    setEmail('');
  };

  return (
    <div className="footer__brand">
      <div className="footer__brand-top">
        <Link to="/" className="footer__logo" aria-label="JM Residency Guest House - Home">
          <img src={logo} alt="JM Residency Guest House" className="footer__logo-img" draggable="false" />
        </Link>

        <p className="footer__about">
          Pure-veg stay just minutes from Shree Jagannath Temple. Clean rooms, warm service and a calm
          place to return to after darshan.
        </p>
      </div>

      <div className="footer__brand-form">
        <form className="footer__subscribe" onSubmit={onSubmit} noValidate>
          <span className="footer__subscribe-icon">
            <Icon name="mail" />
          </span>
          <label htmlFor="footer-email" className="footer__sr-only">
            Email address
          </label>
          <input
            id="footer-email"
            type="email"
            className="footer__subscribe-input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            aria-invalid={status === 'error'}
          />
          <button type="submit" className="footer__subscribe-btn">
            <span>Subscribe</span>
            <Icon name="arrow" />
          </button>
        </form>
        <p className={`footer__subscribe-note footer__subscribe-note--${status}`} role="status">
          {status === 'done' && 'Thank you. You are subscribed to our updates.'}
          {status === 'error' && 'Enter a valid email address, for example name@email.com.'}
        </p>

        <div className="footer__follow">
          <span className="footer__follow-title">Follow Us</span>
          <span className="footer__follow-line" aria-hidden="true" />
          <ul className="footer__socials">
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  className="footer__social"
                  aria-label={s.label}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <Icon name={s.key} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ---------- Section: link column ---------- */
const FooterLinks = ({ title, links, icon, modifier }) => (
  <nav className={`footer__col footer__col--${modifier}`} aria-label={title}>
    <h3 className="footer__title">
      <span className="footer__title-icon">
        <Icon name={icon} />
      </span>
      <span>{title}</span>
    </h3>
    <ul className="footer__list">
      {links.map((l) => (
        <li key={l.label}>
          <Link to={l.href} className="footer__link">
            <span className="footer__link-chevron">
              <Icon name="chevron" />
            </span>
            <span>{l.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

/* ---------- Section: contact column ---------- */
const FooterContact = () => (
  <div className="footer__col footer__col--contact">
    <h3 className="footer__title">
      <span className="footer__title-icon">
        <Icon name="phone-title" />
      </span>
      <span>Contact Us</span>
    </h3>
    <ul className="footer__contact-list">
      {CONTACTS.map((c) => (
        <li key={c.key}>
          <a
            href={c.href}
            className="footer__contact-card"
            target={c.external ? '_blank' : undefined}
            rel={c.external ? 'noopener noreferrer' : undefined}
            aria-label={c.external ? `${c.label}: ${c.value} (opens in Google Maps)` : `${c.label}: ${c.value}`}
          >
            <span className="footer__contact-icon">
              <Icon name={c.icon} />
            </span>
            <span className="footer__contact-text">
              <span className="footer__contact-label">{c.label}</span>
              <span className="footer__contact-value">{c.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/* ---------- Section: wavy divider above the bottom bar ---------- */
const FooterWave = () => (
  <div className="footer__wave" aria-hidden="true">
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="FooterWaveGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b57a2c" />
          <stop offset="35%" stopColor="#f2b86b" />
          <stop offset="70%" stopColor="#d9a85a" />
          <stop offset="100%" stopColor="#b57a2c" />
        </linearGradient>
      </defs>
      <path
        d="M0 58C220 30 470 22 720 42C970 62 1210 64 1440 18L1440 100L0 100Z"
        fill="url(#FooterWaveGold)"
      />
      <path
        className="footer__wave-navy"
        d="M0 72C220 46 470 38 720 56C970 74 1210 76 1440 34L1440 100L0 100Z"
      />
    </svg>
  </div>
);

/* ---------- Section: bottom bar ---------- */
const FooterBottom = () => (
  <div className="footer__bottom">
    <div className="footer__ornament" aria-hidden="true">
      <span className="footer__ornament-line" />
      <span className="footer__ornament-dot" />
      <TempleMark />
      <span className="footer__ornament-dot" />
      <span className="footer__ornament-line" />
    </div>

    <p className="footer__copy">
      &copy; {new Date().getFullYear()} JM Residency Guest House, Puri. All rights reserved.
    </p>

    <p className="footer__credit">
      Developed by{' '}
      <a
        href="https://prwebstock.com/"
        className="footer__credit-link"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="PR WEBSTOCK (opens in a new tab)"
      >
        PR WEBSTOCK
      </a>
    </p>

    <ul className="footer__legal">
      <li>
        <Link to="/privacy" className="footer__legal-link">Privacy Policy</Link>
      </li>
      <li>
        <Link to="/terms" className="footer__legal-link">Terms &amp; Conditions</Link>
      </li>
    </ul>
  </div>
);

/* ---------- Main component ---------- */
const Footer = () => (
  <footer className="footer">
    <div className="footer__bg" aria-hidden="true">
      <span className="footer__glow footer__glow--sun" />
      <span className="footer__glow footer__glow--gold" />
      <span className="footer__pattern" />
    </div>

    <div className="footer__container footer__container--main">
      <div className="footer__main">
        <FooterBrand />
        <FooterLinks title="Quick Links" links={QUICK_LINKS} icon="link" modifier="quick" />
        <FooterLinks title="Useful Links" links={USEFUL_LINKS} icon="star" modifier="useful" />
        <FooterContact />
      </div>
    </div>

    <FooterWave />

    {/* Bottom bar: leaves safe space for the floating Enquire / Call / WhatsApp buttons */}
    <div className="footer__bottom-wrap">
      <div className="footer__container">
        <FooterBottom />
      </div>
    </div>
  </footer>
);

export default Footer;