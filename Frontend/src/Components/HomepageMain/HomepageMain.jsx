import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "../../config/api";
import heroImage1 from "../../assets/jagannath-1.webp";
import heroImage2 from "../../assets/jagannath-2.webp";
import heroImage3 from "../../assets/jagannath-3.webp";
import heroImage4 from "../../assets/jagannath-4.webp";
import heroImage5 from "../../assets/jagannath-5.webp";
import heroImage6 from "../../assets/jagannath-6.webp";
import "./HomepageMain.css";

const SLIDE_MS = 6500; // keep in sync with --hm-slide-ms in the CSS

/* ---------- Hero slides (titleLead + titleAccent form the heading) ---------- */
const slides = [
  {
    image: heroImage1,
    subtitle: "JM Residency · Puri, Odisha",
    titleLead: "A Peaceful Stay.",
    titleAccent: "Closer to the Divine.",
    tagline: "Rest where the temple bells can reach you.",
    description:
      "A calm, spotless guest house just minutes from Shree Jagannath Temple, with warm Odia hospitality and honest pricing.",
  },
  {
    image: heroImage2,
    subtitle: "Family & Pilgrim Friendly",
    titleLead: "Comfort.",
    titleAccent: "Just Like Home.",
    tagline: "Spacious, airy rooms for the whole family.",
    description:
      "Thoughtful amenities, peaceful surroundings and genuine care for every guest visiting Puri.",
  },
  {
    image: heroImage3,
    subtitle: "Near Temple & Sea Beach",
    titleLead: "Temple Bells.",
    titleAccent: "Ocean Breeze.",
    tagline: "Darshan in the morning, the sea by evening.",
    description:
      "Stay effortlessly connected to sacred mornings and serene Puri Sea Beach evenings from one convenient address.",
  },
  {
    image: heroImage4,
    subtitle: "Honest Value · Warm Service",
    titleLead: "Clean Rooms.",
    titleAccent: "Stress-Free Stays.",
    tagline: "Sparkling rooms, transparent prices.",
    description:
      "We focus on what matters most: spotless rooms, clear pricing and a friendly team ready to help.",
  },
  {
    image: heroImage5,
    subtitle: "Your Trusted Retreat",
    titleLead: "Rest Easy.",
    titleAccent: "After Every Darshan.",
    tagline: "Quiet comfort for family, elders and friends.",
    description:
      "Whoever you travel with, unwind in peace right in the heart of Puri.",
  },
  {
    image: heroImage6,
    subtitle: "Book Direct · JM Residency",
    titleLead: "Plan Your Visit.",
    titleAccent: "With Complete Ease.",
    tagline: "Reserve your room in seconds.",
    description:
      "Pick your dates and preferred room, and enjoy attentive hospitality for a memorable spiritual getaway.",
  },
];

/* ---------- Trust highlights (single pill under the buttons) ---------- */
const HIGHLIGHTS = [
  "Minutes from the Temple",
  "Spotless, Safe Rooms",
  "Transparent Pricing",
];

/* ---------- Stats band (edit these numbers to match your real data) ---------- */
const STATS = [
  {
    icon: "users",
    label: "Happy guests",
    end: 5000,
    suffix: "+",
    note: "Families and pilgrims hosted at JM Residency.",
  },
  {
    icon: "temple",
    label: "Walk to temple",
    end: 5,
    suffix: " min",
    note: "Close to Shree Jagannath Temple.",
  },
  {
    icon: "shield",
    label: "Direct bookings",
    end: 100,
    suffix: "%",
    note: "No middlemen, no hidden charges.",
  },
  {
    icon: "phone",
    label: "Guest support",
    text: "24/7",
    note: "Our team is always one call away.",
  },
];

/* ---------- Icons ---------- */
const Icon = ({ name, size = 18 }) => {
  const paths = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    bed: (
      <>
        <path d="M3 5v14M3 16h18v3M3 11h18v5M7 11V8h5a3 3 0 0 1 3 3" />
        <path d="M15 11h3a3 3 0 0 1 3 3" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.2A6.5 6.5 0 0 1 21.5 20" />
      </>
    ),
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
    chevronDown: <path d="m6 9 6 6 6-6" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    temple: (
      <>
        <path d="M12 3v3M9 21V12l3-4 3 4v9M5 21h14M3 21h2M19 21h2" />
        <path d="M10.5 21v-4h3v4" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    phone: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

/* ---------- Date helpers (all dates are "YYYY-MM-DD") ---------- */
const pad = (n) => String(n).padStart(2, "0");
const toISO = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;

const getToday = () => {
  const d = new Date();
  return toISO(d.getFullYear(), d.getMonth(), d.getDate());
};

const addDays = (iso, n) => {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  return toISO(d.getFullYear(), d.getMonth(), d.getDate());
};

const diffNights = (a, b) =>
  Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);

const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/* =========================================================
   CUSTOM SELECT
========================================================= */
const Select = ({ id, ariaLabel, value, options, open, onToggle, onChange }) => {
  const current = options.find((o) => o.value === value);

  const handleKeyDown = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();

    if (!open) {
      onToggle();
      return;
    }

    const items = Array.from(e.currentTarget.querySelectorAll(".homepage-main__option"));
    const idx = items.indexOf(document.activeElement);
    let next;
    if (e.key === "ArrowDown") {
      next = items[(idx + 1) % items.length];
    } else {
      next = idx === -1 ? items[items.length - 1] : items[(idx - 1 + items.length) % items.length];
    }
    if (next) next.focus();
  };

  return (
    <div
      className={`homepage-main__select ${open ? "is-open" : ""}`}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        id={id}
        className="homepage-main__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={onToggle}
      >
        <span className="homepage-main__value is-filled">{current ? current.label : ""}</span>
        <span className="homepage-main__chevron">
          <Icon name="chevronDown" size={16} />
        </span>
      </button>

      <ul className="homepage-main__menu" role="listbox" aria-hidden={!open}>
        {options.map((o, i) => {
          const active = o.value === value;
          return (
            <li key={o.value} role="option" aria-selected={active} style={{ "--i": i }}>
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                className={`homepage-main__option ${active ? "is-active" : ""}`}
                onClick={() => onChange(o.value)}
              >
                <span>{o.label}</span>
                {active && <Icon name="check" size={15} />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

/* =========================================================
   CALENDAR
========================================================= */
const Calendar = ({ open, title, value, min, rangeStart, rangeEnd, onSelect, onClose }) => {
  const today = getToday();

  const seed = () => {
    const d = new Date((value || min || today) + "T00:00:00");
    return { y: d.getFullYear(), m: d.getMonth() };
  };

  const [view, setView] = useState(seed);

  useEffect(() => {
    if (open) setView(seed());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const minDate = new Date(min + "T00:00:00");
  const canGoPrev =
    view.y > minDate.getFullYear() ||
    (view.y === minDate.getFullYear() && view.m > minDate.getMonth());

  const shift = (delta) =>
    setView((v) => {
      const d = new Date(v.y, v.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const firstDay = new Date(view.y, view.m, 1).getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const nights = rangeStart && rangeEnd ? diffNights(rangeStart, rangeEnd) : 0;

  return (
    <div className="homepage-main__calendar">
      <div className="homepage-main__cal-title">
        <Icon name="calendar" size={15} />
        <span>{title}</span>
        <button
          type="button"
          className="homepage-main__cal-close"
          onClick={onClose}
          aria-label="Close calendar"
        >
          <Icon name="close" size={13} />
        </button>
      </div>

      <div className="homepage-main__cal-nav">
        <button
          type="button"
          className="homepage-main__cal-arrow"
          onClick={() => shift(-1)}
          disabled={!canGoPrev}
          aria-label="Previous month"
        >
          <Icon name="chevronLeft" size={16} />
        </button>
        <strong>
          {MONTHS[view.m]} {view.y}
        </strong>
        <button
          type="button"
          className="homepage-main__cal-arrow"
          onClick={() => shift(1)}
          aria-label="Next month"
        >
          <Icon name="chevronRight" size={16} />
        </button>
      </div>

      <div className="homepage-main__cal-grid homepage-main__cal-week">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="homepage-main__cal-grid">
        {cells.map((day, i) => {
          if (!day) return <span key={`e${i}`} />;
          const iso = toISO(view.y, view.m, day);
          const disabled = iso < min;
          const selected = iso === value;
          const inRange = rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd;
          const cls = [
            "homepage-main__day",
            selected && "is-selected",
            inRange && "is-range",
            iso === today && "is-today",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={iso}
              type="button"
              className={cls}
              disabled={disabled}
              onClick={() => onSelect(iso)}
              aria-label={formatDate(iso)}
              aria-pressed={selected}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="homepage-main__cal-foot">
        <span className="homepage-main__cal-dot" aria-hidden="true" />
        {nights > 0
          ? `${nights} ${nights === 1 ? "night" : "nights"} selected`
          : "Select your stay dates"}
      </div>
    </div>
  );
};

/* Date field = trigger + calendar popover */
const DatePicker = ({
  id,
  title,
  value,
  min,
  placeholder,
  rangeStart,
  rangeEnd,
  open,
  align = "left",
  onToggle,
  onSelect,
  onClose,
}) => (
  <div className="homepage-main__date">
    <button
      type="button"
      id={id}
      className="homepage-main__trigger"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={onToggle}
    >
      <span className={`homepage-main__value ${value ? "is-filled" : ""}`}>
        {value ? formatDate(value) : placeholder}
      </span>
      <span className={`homepage-main__chevron ${open ? "is-open" : ""}`}>
        <Icon name="chevronDown" size={16} />
      </span>
    </button>

    <div
      className={`homepage-main__pop homepage-main__pop--${align} ${open ? "is-open" : ""}`}
      role="dialog"
      aria-label={title}
      aria-hidden={!open}
    >
      <Calendar
        open={open}
        title={title}
        value={value}
        min={min}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        onSelect={onSelect}
        onClose={onClose}
      />
    </div>
  </div>
);

/* =========================================================
   COUNT-UP (animates once when scrolled into view)
========================================================= */
const CountUp = ({ end, suffix = "" }) => {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setVal(end);
      return undefined;
    }

    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1700;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          setVal(Math.round(end * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

/* =========================================================
   HERO CONTENT (staggered entrance / graceful exit)
   - the active slide's text animates in word by word
   - the previous slide's text stays on top as a "leaving" layer
     and fades out while the new image slides in
========================================================= */
const Words = ({ text, start = 0 }) => {
  const words = text.split(" ");
  return words.map((w, i) => (
    <React.Fragment key={`${w}-${i}`}>
      <span className="homepage-main__word" style={{ "--w": start + i }}>
        {w}
      </span>
      {i < words.length - 1 ? " " : ""}
    </React.Fragment>
  ));
};

const SlideContent = ({ slide: s, leaving = false }) => {
  const Title = leaving ? "div" : "h1";
  const leadCount = s.titleLead.split(" ").length;
  const tab = leaving ? -1 : undefined;

  return (
    <div
      className={`homepage-main__content ${leaving ? "is-leaving" : ""}`}
      aria-hidden={leaving ? "true" : undefined}
    >
      <span className="homepage-main__kicker homepage-main__reveal" style={{ "--d": 0 }}>
        <span className="homepage-main__kicker-dot" aria-hidden="true" />
        {s.subtitle}
      </span>

      <Title className="homepage-main__title">
        <span className="homepage-main__title-lead">
          <Words text={s.titleLead} start={1} />
        </span>{" "}
        <em className="homepage-main__title-accent">
          <Words text={s.titleAccent} start={1 + leadCount} />
        </em>
      </Title>

      <p className="homepage-main__tagline homepage-main__reveal" style={{ "--d": 6 }}>
        {s.tagline}
      </p>
      <p className="homepage-main__description homepage-main__reveal" style={{ "--d": 7 }}>
        {s.description}
      </p>

      <div className="homepage-main__actions homepage-main__reveal" style={{ "--d": 8 }}>
        <a href="#booking" tabIndex={tab} className="homepage-main__btn-primary">
          <span>Book your stay</span>
          <Icon name="arrow" size={18} />
        </a>

        <div className="homepage-main__btn-pill">
          <a href="#booking" tabIndex={tab}>
            Check availability
          </a>
          <a href="/rooms" tabIndex={tab} className="homepage-main__btn-pill-accent">
            Rooms
            <Icon name="arrow" size={15} />
          </a>
        </div>
      </div>

      <ul className="homepage-main__chips homepage-main__reveal" style={{ "--d": 9 }}>
        {HIGHLIGHTS.map((label) => (
          <li key={label} className="homepage-main__chip">
            <Icon name="check" size={15} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */
const HomepageMain = () => {
  const navigate = useNavigate();

  /* active = slide on screen, prev = slide currently leaving to the left */
  const [slide, setSlide] = useState({ active: 0, prev: -1 });

  const [dbRooms, setDbRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [openMenu, setOpenMenu] = useState(null);
  const [error, setError] = useState("");

  const today = getToday();

  /* ---------- Preload every hero image so slides never flash/pop in ---------- */
  useEffect(() => {
    slides.forEach((s) => {
      const img = new Image();
      img.decoding = "async";
      img.src = s.image;
    });
  }, []);

  /* ---------- Load active rooms ---------- */
  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE}/api/rooms?status=Active`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.rooms) && data.rooms.length > 0) {
          setDbRooms(data.rooms);
          setSelectedRoomId(data.rooms[0]._id);
        }
      })
      .catch(() => {
        if (!cancelled) setDbRooms([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedRoom = useMemo(
    () => dbRooms.find((r) => r._id === selectedRoomId) || dbRooms[0] || null,
    [dbRooms, selectedRoomId]
  );

  const dynamicRoomOptions = useMemo(() => {
    if (!dbRooms.length) return [{ value: "", label: "No rooms available" }];
    return dbRooms.map((r) => ({ value: r._id, label: r.title }));
  }, [dbRooms]);

  const maxGuests = Math.max(1, Number(selectedRoom?.maxPersons) || 6);

  useEffect(() => {
    setAdults((prev) => String(Math.min(Math.max(1, Number(prev) || 1), maxGuests)));
  }, [maxGuests]);

  /* ---------- Hero slider: always slides right -> left ---------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      setSlide((s) => ({ active: (s.active + 1) % slides.length, prev: s.active }));
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [slide.active]);

  const goTo = (index) =>
    setSlide((s) => (index === s.active ? s : { active: index, prev: s.active }));

  /* ---------- Close dropdowns on outside click ---------- */
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (!e.target.closest("[data-hm-field]")) setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [openMenu]);

  /* ---------- Escape key ---------- */
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const toggleMenu = (key) => setOpenMenu((prev) => (prev === key ? null : key));

  const handleCheckInSelect = (iso) => {
    setCheckIn(iso);
    if (checkOut && iso >= checkOut) setCheckOut("");
    setError("");
    setOpenMenu("checkOut");
  };

  const handleCheckOutSelect = (iso) => {
    setCheckOut(iso);
    setError("");
    setOpenMenu(null);
  };

  /* ---------- Check availability -> booking review page ---------- */
  const handleBooking = (e) => {
    e.preventDefault();

    if (!checkIn) {
      setError("Please select your check-in date.");
      setOpenMenu("checkIn");
      return;
    }
    if (!checkOut) {
      setError("Please select your check-out date.");
      setOpenMenu("checkOut");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Check-out date must be after check-in date.");
      setOpenMenu("checkOut");
      return;
    }
    if (!selectedRoom) {
      setError("No active room is available right now.");
      return;
    }

    setError("");
    setOpenMenu(null);

    const pendingPayload = {
      room: selectedRoom,
      name: "",
      phone: "",
      email: "",
      checkIn,
      checkOut,
      guests: Number(adults) || 1,
    };

    sessionStorage.setItem("pendingBooking", JSON.stringify(pendingPayload));
    navigate("/booking-review", { state: pendingPayload });
  };

  const nightsSelected =
    checkIn && checkOut && checkOut > checkIn ? diffNights(checkIn, checkOut) : 0;

  const current = slides[slide.active];

  return (
    <div className="homepage-main">
      {/* ================= HERO ================= */}
      <section className="homepage-main__hero" aria-roledescription="carousel">
        <div className="homepage-main__slides" aria-hidden="true">
          {slides.map((s, index) => {
            const state =
              index === slide.active ? "is-active" : index === slide.prev ? "is-prev" : "";
            return (
              <div key={index} className={`homepage-main__slide ${state}`}>
                <div className="homepage-main__slide-inner">
                  <div
                    className="homepage-main__slide-img"
                    style={{ backgroundImage: `url(${s.image})` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="homepage-main__veil" />

        <div className="homepage-main__stage">
          {slide.prev >= 0 && (
            <SlideContent key={`out-${slide.prev}`} slide={slides[slide.prev]} leaving />
          )}
          <SlideContent key={`in-${slide.active}`} slide={current} />
        </div>

        <div className="homepage-main__controls">
          <div className="homepage-main__indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={slide.active === index ? "true" : undefined}
                className={`homepage-main__indicator ${slide.active === index ? "is-selected" : ""}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <div className="homepage-main__counter" aria-hidden="true">
            <strong>0{slide.active + 1}</strong>
            <span />
            <small>0{slides.length}</small>
          </div>
        </div>
      </section>

      {/* ================= BOOKING ================= */}
      <section className="homepage-main__booking" id="booking">
        <form className="homepage-main__booking-card" onSubmit={handleBooking} noValidate>
          <div className="homepage-main__booking-head">
            <div className="homepage-main__booking-text">
              <span className="homepage-main__booking-kicker">
                <i aria-hidden="true" />
                Best rate · Direct booking
              </span>
              <h2 className="homepage-main__booking-title">Reserve your stay at JM Residency</h2>
              <p>Choose your dates and preferred room for a peaceful, comfortable visit to Puri.</p>
            </div>

            <div className="homepage-main__booking-badge" aria-live="polite">
              <span className="homepage-main__booking-badge-icon">
                <Icon name="moon" size={18} />
              </span>
              <span className="homepage-main__booking-badge-text">
                <strong>
                  {nightsSelected > 0
                    ? `${nightsSelected} ${nightsSelected === 1 ? "Night" : "Nights"}`
                    : "Your stay"}
                </strong>
                <small>{nightsSelected > 0 ? "Selected" : "Pick your dates"}</small>
              </span>
            </div>
          </div>

          <div className="homepage-main__booking-grid">
            {/* Check In */}
            <div
              className={`homepage-main__field ${openMenu === "checkIn" ? "is-open" : ""}`}
              data-hm-field
            >
              <label htmlFor="checkIn">Check in</label>
              <div className="homepage-main__input">
                <span className="homepage-main__input-icon">
                  <Icon name="calendar" />
                </span>
                <DatePicker
                  id="checkIn"
                  title="Select check-in date"
                  placeholder="Select date"
                  value={checkIn}
                  min={today}
                  rangeStart={checkIn}
                  rangeEnd={checkOut}
                  open={openMenu === "checkIn"}
                  align="left"
                  onToggle={() => toggleMenu("checkIn")}
                  onSelect={handleCheckInSelect}
                  onClose={() => setOpenMenu(null)}
                />
              </div>
            </div>

            {/* Check Out */}
            <div
              className={`homepage-main__field ${openMenu === "checkOut" ? "is-open" : ""}`}
              data-hm-field
            >
              <label htmlFor="checkOut">Check out</label>
              <div className="homepage-main__input">
                <span className="homepage-main__input-icon">
                  <Icon name="calendar" />
                </span>
                <DatePicker
                  id="checkOut"
                  title="Select check-out date"
                  placeholder="Select date"
                  value={checkOut}
                  min={addDays(checkIn || today, 1)}
                  rangeStart={checkIn}
                  rangeEnd={checkOut}
                  open={openMenu === "checkOut"}
                  align="out"
                  onToggle={() => toggleMenu("checkOut")}
                  onSelect={handleCheckOutSelect}
                  onClose={() => setOpenMenu(null)}
                />
              </div>
            </div>

            {/* Room (dynamic from database) */}
            <div
              className={`homepage-main__field ${openMenu === "rooms" ? "is-open" : ""}`}
              data-hm-field
            >
              <label htmlFor="rooms">Select room</label>
              <div className="homepage-main__input">
                <span className="homepage-main__input-icon">
                  <Icon name="bed" />
                </span>
                <Select
                  id="rooms"
                  ariaLabel="Select room"
                  value={selectedRoomId}
                  options={dynamicRoomOptions}
                  open={openMenu === "rooms"}
                  onToggle={() => toggleMenu("rooms")}
                  onChange={(v) => {
                    setSelectedRoomId(v);
                    setOpenMenu(null);
                  }}
                />
              </div>
            </div>

            {/* Guests counter */}
            <div className="homepage-main__field" data-hm-field>
              <label>Guests (max {maxGuests})</label>
              <div className="homepage-main__input homepage-main__input--counter">
                <span className="homepage-main__input-icon">
                  <Icon name="users" />
                </span>

                <div className="homepage-main__counter-controls">
                  <button
                    type="button"
                    className="homepage-main__counter-btn"
                    onClick={() =>
                      setAdults((prev) => String(Math.max(1, (Number(prev) || 1) - 1)))
                    }
                    disabled={Number(adults) <= 1}
                    aria-label="Decrease guests"
                  >
                    −
                  </button>
                  <span className="homepage-main__counter-val" aria-live="polite">
                    {adults} {Number(adults) === 1 ? "Guest" : "Guests"}
                  </span>
                  <button
                    type="button"
                    className="homepage-main__counter-btn"
                    onClick={() =>
                      setAdults((prev) => String(Math.min(maxGuests, (Number(prev) || 1) + 1)))
                    }
                    disabled={Number(adults) >= maxGuests}
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="homepage-main__submit">
              <button type="submit">
                <span>Check now</span>
                <Icon name="arrow" size={20} />
              </button>
            </div>
          </div>

          {error && (
            <p className="homepage-main__error" role="alert">
              {error}
            </p>
          )}

          <ul className="homepage-main__perks">
            <li>
              <Icon name="check" size={14} />
              No hidden charges
            </li>
            <li>
              <Icon name="check" size={14} />
              Instant confirmation call
            </li>
            <li>
              <Icon name="check" size={14} />
              Family &amp; pilgrim friendly
            </li>
          </ul>
        </form>
      </section>

      {/* ================= STATS ================= */}
      <section className="homepage-main__stats" aria-label="JM Residency at a glance">
        <div className="homepage-main__stats-head">
          <span className="homepage-main__stats-kicker">Why guests choose us</span>
          <h2 className="homepage-main__stats-title">Trusted by families and pilgrims</h2>
          <span className="homepage-main__stats-rule" aria-hidden="true">
            <i />
          </span>
        </div>

        <div className="homepage-main__stats-grid">
          {STATS.map((s) => (
            <article key={s.label} className="homepage-main__stat">
              <span className="homepage-main__stat-icon">
                <Icon name={s.icon} size={24} />
              </span>
              <strong className="homepage-main__stat-value">
                {s.text ? s.text : <CountUp end={s.end} suffix={s.suffix} />}
              </strong>
              <span className="homepage-main__stat-label">{s.label}</span>
              <p className="homepage-main__stat-note">{s.note}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomepageMain;