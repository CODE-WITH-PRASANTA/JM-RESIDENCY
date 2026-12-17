
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

import logo from "../../assets/JM Residency Logo.webp";
import "./Navbar.css";

/* =========================================
   NAVIGATION DATA
========================================= */

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Services", href: "/services" },
  { label: "Offer", href: "/offer" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Happy Clients", href: "/clients" },
  { label: "FAQ", href: "/faq" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

/* Desktop breakpoint */
const DESKTOP_MIN = 1480;

/* =========================================
   CLOSE ICON
========================================= */

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    aria-hidden="true"
  >
    <path
      d="M6 6l12 12M18 6L6 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

/* =========================================
   ARROW ICON
========================================= */

const ArrowIcon = () => (
  <svg
    className="navbar__cta-arrow"
    viewBox="0 0 24 24"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <path
      d="M5 12h14m-7-7l7 7-7 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* =========================================
   NAVBAR COMPONENT
========================================= */

const Navbar = () => {
  const { pathname } = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navRef = useRef(null);

  /* =========================================
     ACTIVE LINK
  ========================================= */

  const isActive = (href) => {
    return href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);
  };

  /* =========================================
     ROUTE CHANGE
  ========================================= */

  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  /* =========================================
     SCROLL EFFECT + PROGRESS BAR
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || 0;

      setScrolled(scrollY > 24);

      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        maxScroll > 0
          ? Math.min(scrollY / maxScroll, 1)
          : 0;

      if (navRef.current) {
        navRef.current.style.setProperty(
          "--progress",
          progress.toFixed(3)
        );
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  /* =========================================
     BODY SCROLL LOCK
  ========================================= */

  useEffect(() => {
    document.body.style.overflow = drawerOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  /* =========================================
     ESCAPE KEY + RESIZE
  ========================================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= DESKTOP_MIN) {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* =========================================
     CLOSE DRAWER
  ========================================= */

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <>
      {/* =====================================
          MAIN NAVBAR
      ===================================== */}

      <header
        ref={navRef}
        className={`navbar ${
          scrolled ? "navbar--scrolled" : ""
        }`}
      >
        <div className="navbar__container">

          {/* LOGO */}

          <Link
            to="/"
            className="navbar__brand"
            aria-label="JM Residency Guest House Home"
          >
            <span className="navbar__logo">
              <img
                src={logo}
                alt="JM Residency Guest House"
                className="navbar__logo-img"
                draggable="false"
              />
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav
            className="navbar__nav"
            aria-label="Primary navigation"
          >
            <ul className="navbar__menu">

              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);

                return (
                  <li
                    key={item.label}
                    className="navbar__item"
                  >
                    <Link
                      to={item.href}
                      className={`navbar__link ${
                        active
                          ? "navbar__link--active"
                          : ""
                      }`}
                      aria-current={
                        active ? "page" : undefined
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}

            </ul>
          </nav>

          {/* RIGHT ACTIONS */}

          <div className="navbar__actions">

            {/* BOOKING BUTTON */}

            <Link
              to="/contact"
              className="navbar__cta"
            >
              <span>Book Your Stay</span>
              <ArrowIcon />
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              className={`navbar__toggle ${
                drawerOpen
                  ? "navbar__toggle--active"
                  : ""
              }`}
              aria-label={
                drawerOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={drawerOpen}
              aria-controls="navbar-mobile-drawer"
              onClick={() =>
                setDrawerOpen((previous) => !previous)
              }
            >
              <span className="navbar__toggle-line" />
              <span className="navbar__toggle-line" />
              <span className="navbar__toggle-line" />
            </button>

          </div>
        </div>

        {/* SCROLL PROGRESS */}

        <span
          className="navbar__progress"
          aria-hidden="true"
        />
      </header>

      {/* =====================================
          MOBILE OVERLAY
      ===================================== */}

      <div
        className={`navbar__overlay ${
          drawerOpen
            ? "navbar__overlay--show"
            : ""
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* =====================================
          MOBILE DRAWER
      ===================================== */}

      <aside
        id="navbar-mobile-drawer"
        className={`navbar__drawer ${
          drawerOpen
            ? "navbar__drawer--open"
            : ""
        }`}
        aria-hidden={!drawerOpen}
        aria-label="Mobile navigation"
        inert={!drawerOpen}
      >

        {/* DRAWER HEADER */}

        <div className="navbar__drawer-head">

          <Link
            to="/"
            onClick={closeDrawer}
            className="navbar__drawer-brand"
          >
            <span className="navbar__drawer-logo">
              <img
                src={logo}
                alt="JM Residency"
                className="navbar__drawer-logo-img"
              />
            </span>
          </Link>

          <button
            type="button"
            className="navbar__drawer-close"
            onClick={closeDrawer}
            aria-label="Close navigation"
          >
            <CloseIcon />
          </button>

        </div>

        {/* DRAWER NAVIGATION */}

        <ul className="navbar__drawer-list">

          {NAV_ITEMS.map((item, index) => {
            const active = isActive(item.href);

            return (
              <li
                key={item.label}
                style={{ "--i": index }}
                className={`navbar__drawer-item ${
                  active
                    ? "navbar__drawer-item--active"
                    : ""
                }`}
              >
                <Link
                  to={item.href}
                  className="navbar__drawer-link"
                  onClick={closeDrawer}
                  aria-current={
                    active ? "page" : undefined
                  }
                >
                  <span className="navbar__drawer-label">
                    {item.label}
                  </span>

                  <ArrowIcon />
                </Link>
              </li>
            );
          })}

        </ul>

        {/* DRAWER FOOTER */}

        <div className="navbar__drawer-foot">

          <Link
            to="/contact"
            className="navbar__cta navbar__cta--block"
            onClick={closeDrawer}
          >
            <span>Book Your Stay</span>
            <ArrowIcon />
          </Link>

          <p className="navbar__drawer-tagline">
            Stay Closer to the Divine
          </p>

        </div>
      </aside>
    </>
  );
};

export default Navbar;
