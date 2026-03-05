"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const BASE = "http://demo.highhay.com/atelieux";

/* ─── Pipe / manufacturing images (Unsplash) ─── */
const IMG = {
  heroBg:  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80",
  proj1:   "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
  proj2:   "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80",
  prod1:   "https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?w=900&q=80",
  prod2:   "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=900&q=80",
  prod3:   "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=80",
  news1:   "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
  news2:   "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80",
  news3:   "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=400&q=80",
  news4:   "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80",
  ev1:     "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80",
  ev2:     "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
  ev3:     "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1600&q=80",
  /* Indian team portraits */
  team1:   "https://plus.unsplash.com/premium_photo-1661631235126-d692141653c7?w=600&q=80",
  team2:   "https://plus.unsplash.com/premium_photo-1661637743614-a0aea42073c1?w=600&q=80",
  team3:   "https://plus.unsplash.com/premium_photo-1667511078552-1854f9d6d339?w=600&q=80",
};

/* ─── Section order for dot-nav ─── */
const ALL_SECTIONS = [
  "home","about",
  "services",
  "team",
  "projects",
  "products",
  "news-event","posts","events",
  "contact","contact-info","register",
];

/* ─── Left sidebar anchors ─── */
const SIDEBAR = [
  { id: "home",           label: "Home",     icon: <HouseIcon /> },
  { id: "projects",        label: "Projects", icon: <GridIcon />  },
  { id: "contact-info",  label: "Contact",   icon: <MailIcon />  },
];

function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  );
}
function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

/* ─── Reusable section-title divider ─── */
function SectionTitle({ label, id }: { label: string; id?: string }) {
  return (
    <section
      data-section-id={id ?? label.toLowerCase().replace(/\s+/g, "-")}
      className="at2-snap flex items-center justify-center"
      style={{ minHeight: "40vh" }}
    >
      <div className="flex items-center gap-5">
        <div className="h-px w-16" style={{ background: "rgba(255,255,255,0.2)" }} />
        <h5 style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.7rem", letterSpacing: "0.4em", textTransform: "uppercase", margin: 0 }}>
          {label}
        </h5>
        <div className="h-px w-16" style={{ background: "rgba(255,255,255,0.2)" }} />
      </div>
    </section>
  );
}

/* ─── Scroll-down indicator ─── */
function ScrollCue({ label = "Scroll" }: { label?: string }) {
  return (
    <div className="at2-scrollcue hidden lg:flex flex-col items-center gap-2" style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)" }}>
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>{label}</span>
      <div style={{ width: 20, height: 20, borderLeft: "2px solid rgba(255,255,255,0.35)", borderBottom: "2px solid rgba(255,255,255,0.35)", transform: "rotate(-45deg)" }} />
    </div>
  );
}

export default function AteliuxPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [bgDark, setBgDark] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeSectionRef = useRef("home");

  /* ── Track active section via scroll position ── */
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrollTop = root.scrollTop + 80; // 80px offset so title triggers early
        let current = ALL_SECTIONS[0];
        for (const id of ALL_SECTIONS) {
          const el = root.querySelector(`[data-section-id="${id}"]`) as HTMLElement | null;
          if (el && el.offsetTop <= scrollTop) current = id;
        }
        if (current !== activeSectionRef.current) {
          activeSectionRef.current = current;
          setActiveSection(current);
          setBgDark(current !== "home");
        }
      });
    };
    root.addEventListener("scroll", handleScroll, { passive: true });
    return () => { root.removeEventListener("scroll", handleScroll); cancelAnimationFrame(raf); };
  }, []);

  /* ── Smooth scroll to section ── */
  const scrollTo = useCallback((id: string) => {
    const root = containerRef.current;
    if (!root) return;
    const el = root.querySelector(`[data-section-id="${id}"]`) as HTMLElement | null;
    if (el) root.scrollTo({ top: el.offsetTop, behavior: "smooth" });
    setMenuOpen(false);
  }, []);


  /* ── Lock body scroll when menu open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* ── Global styles ── */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@300;400;500;600;700;800;900&family=Open+Sans:wght@300;400;600&family=Roboto+Condensed:wght@300;400;700&display=swap');

        .at2-root { font-family: 'Open Sans', system-ui, sans-serif; }
        .at2-display { font-family: 'Montserrat', sans-serif; }
        .at2-playfair { font-family: 'Playfair Display', Georgia, serif; }
        .at2-condensed { font-family: 'Roboto Condensed', 'Oswald', sans-serif; }

        /* hide scrollbar */
        .at2-root::-webkit-scrollbar { display: none; }
        .at2-root { -ms-overflow-style: none; scrollbar-width: none; }

        /* scroll snap */
        .at2-snap { scroll-snap-align: start; position: relative; }

        /* decor underline */
        .at2-decor::after {
          content: '';
          display: block;
          width: 40px;
          height: 2px;
          background: #0094D8;
          margin-top: 14px;
        }

        /* buttons */
        .at2-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 32px;
          border: 1px solid rgba(255,255,255,0.6);
          color: #fff;
          background: transparent;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.3s, color 0.3s;
          text-decoration: none;
        }
        .at2-btn:hover { background: #fff; color: #02030a; }
        .at2-btn.pill { border-radius: 9999px; }

        /* sidebar nav icon box */
        .at2-sidebar-icon {
          width: 48px; height: 48px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(255,255,255,0.2);
          color: #fff;
          transition: background 0.3s, border-color 0.3s;
          cursor: pointer;
          background: none;
        }
        .at2-sidebar-icon:hover { background: #fff; color: #02030a; border-color: #fff; }
        .at2-sidebar-icon.active { background: rgba(255,255,255,0.18); border-color: #fff; }

        /* right fp-nav dashes */
        .at2-fpnav-dash {
          display: block;
          width: 10px; height: 2px;
          background: currentColor;
          opacity: 0.25;
          transition: width 0.3s, opacity 0.3s;
          cursor: pointer;
        }
        .at2-fpnav-dash.active,
        .at2-fpnav-dash:hover { width: 20px; opacity: 1; }

        /* inputs */
        .at2-input {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.25);
          color: #fff;
          width: 100%;
          padding: 14px 0;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.3s;
          font-family: 'Open Sans', sans-serif;
        }
        .at2-input::placeholder { color: rgba(255,255,255,0.25); }
        .at2-input:focus { border-bottom-color: rgba(255,255,255,0.7); }
        textarea.at2-input { resize: none; }

        /* hamburger bars */
        .at2-bar {
          display: block; width: 24px; height: 2px;
          background: #fff;
          transition: all 0.35s ease;
        }
        .at2-bar-1.open { transform: rotate(45deg) translate(5px, 5px); }
        .at2-bar-2.open { opacity: 0; transform: scaleX(0); }
        .at2-bar-3.open { transform: rotate(-45deg) translate(5px, -5px); }

        /* image hover */
        .at2-img-zoom { transition: transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94); }
        .at2-img-zoom:hover { transform: scale(1.05); }

        /* menu overlay items */
        .at2-menu-link {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 300;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
          transition: color 0.3s;
          background: none; border: none; cursor: pointer;
          display: block;
          padding: 12px 0;
        }
        .at2-menu-link:hover { color: #0094D8; }

        /* post card */
        .at2-post { display: flex; gap: 20px; align-items: flex-start; cursor: pointer; transition: opacity 0.3s; text-decoration: none; }
        .at2-post:hover { opacity: 0.8; }

        /* scrollcue bounce */
        @keyframes at2-bounce {
          0%, 100% { transform: rotate(-45deg) translateY(0); }
          50% { transform: rotate(-45deg) translateY(4px); }
        }
        .at2-scrollcue > div { animation: at2-bounce 2s infinite; }

        /* section entrance animation */
        .at2-enter { opacity: 0; transform: translateY(28px); transition: opacity 0.75s ease, transform 0.75s ease; }
        .at2-enter.visible { opacity: 1; transform: translateY(0); }
        .at2-enter-d1 { transition-delay: 0.1s; }
        .at2-enter-d2 { transition-delay: 0.2s; }
        .at2-enter-d3 { transition-delay: 0.35s; }
        .at2-enter-d4 { transition-delay: 0.5s; }
      `}</style>

      {/* ════════ ROOT OVERLAY ════════ */}
      <div
        ref={containerRef}
        className="at2-root fixed inset-0 z-[999] overflow-y-scroll"
        style={{ background: "#02030a", scrollSnapType: "y mandatory" }}
      >
        {/* ── Fixed bg image + dark overlay ── */}
        <div className="fixed inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${IMG.heroBg})` }} />
        <div className="fixed inset-0 z-0 pointer-events-none"
          style={{ background: bgDark ? "rgba(2,3,10,0.95)" : "rgba(2,3,10,0.72)", transition: "background 2s ease" }} />

        {/* ════════ FIXED: NAVBAR ════════ */}
        <header className="fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-6 lg:px-12 py-5">
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-[6px] p-2 z-[300]"
            aria-label="Toggle menu"
          >
            <span className={`at2-bar at2-bar-1 ${menuOpen ? "open" : ""}`} />
            <span className={`at2-bar at2-bar-2 ${menuOpen ? "open" : ""}`} />
            <span className={`at2-bar at2-bar-3 ${menuOpen ? "open" : ""}`} />
          </button>

          {/* Logo */}
          <button onClick={() => scrollTo("home")}
            className="absolute left-1/2 -translate-x-1/2"
            style={{ background: "none", border: "none", cursor: "pointer" }}>
            <span style={{ fontFamily: "Montserrat,sans-serif", color: "#fff", fontSize: "0.78rem", letterSpacing: "0.38em", textTransform: "uppercase", fontWeight: 700 }}>
              Om Industries
            </span>
          </button>

          {/* Top-right links */}
          <nav className="hidden lg:flex gap-8">
            {[["Contact", "contact-info"], ["About", "about"]].map(([label, id]) => (
              <button key={label} onClick={() => scrollTo(id)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.6)", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", transition: "color 0.3s", fontFamily: "Montserrat,sans-serif" }}
                onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              >{label}</button>
            ))}
          </nav>
        </header>

        {/* ════════ FIXED: LEFT SIDEBAR NAV ════════ */}
        <nav className="hidden lg:flex flex-col gap-2 fixed z-[200]"
          style={{ left: 48, top: "50%", transform: "translateY(-50%)" }}>
          {SIDEBAR.map((s) => (
            <button key={s.id} onClick={() => scrollTo(s.id)} title={s.label}
              className={`at2-sidebar-icon ${activeSection === s.id ? "active" : ""}`}>
              {s.icon}
            </button>
          ))}
        </nav>

        {/* ════════ FIXED: RIGHT FP-NAV DASHES ════════ */}
        <nav className="hidden lg:flex flex-col gap-[10px] items-end fixed z-[200]"
          style={{ right: 16, top: "50%", transform: "translateY(-50%)", color: "#fff" }}>
          {ALL_SECTIONS.map((id) => (
            <button key={id} onClick={() => scrollTo(id)}
              title={id}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "4px 0", display: "flex", alignItems: "center", justifyContent: "flex-end" }}
            >
              <span className={`at2-fpnav-dash ${activeSection === id ? "active" : ""}`} />
            </button>
          ))}
        </nav>

        {/* ════════ FIXED: FOOTER ════════ */}
        <footer className="hidden lg:block fixed z-[200]" style={{ left: 48, bottom: 44, color: "rgba(255,255,255,0.5)" }}>
          <p style={{ fontSize: "0.8rem", margin: 0, fontFamily: "Montserrat,sans-serif", letterSpacing: "0.1em" }}>
            © 2026 <span style={{ color: "#fff", fontWeight: 700 }}>Om Industries</span>
          </p>
        </footer>
        <footer className="hidden lg:flex items-center gap-4 fixed z-[200]" style={{ right: 48, bottom: 44 }}>
          {[
            { href: "//facebook.com/omindustries", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
            { href: "//twitter.com/omindustries",  icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
            { href: "//instagram.com/omindustries",icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg> },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noreferrer"
              style={{ color: "rgba(255,255,255,0.45)", transition: "color 0.3s" }}
              onMouseOver={e => (e.currentTarget.style.color = "#fff")}
              onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
            >{s.icon}</a>
          ))}
        </footer>

        {/* ════════ FULL-SCREEN MENU OVERLAY ════════ */}
        <div className="fixed inset-0 z-[150] flex items-center justify-center transition-all duration-500"
          style={{ background: menuOpen ? "rgba(2,3,10,0.97)" : "rgba(2,3,10,0)", pointerEvents: menuOpen ? "all" : "none", opacity: menuOpen ? 1 : 0 }}>
          <nav>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, textAlign: "center" }}>
              {[["Home","home"],["About","about"],["Services","services"],["Team","team"],["Projects","projects"],["Products","products"],["News","news-event"],["Contact","contact"]].map(([label, id]) => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)} className="at2-menu-link">{label}</button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ════════════════════════════════
                   SECTIONS
        ════════════════════════════════ */}
        <main style={{ position: "relative", zIndex: 10 }}>

          {/* ══ HOME ══ */}
          <section data-section-id="home"
            className="at2-snap flex items-center justify-center text-center"
            style={{ minHeight: "100svh" }}>
            <div style={{ padding: "0 24px", maxWidth: 900, margin: "0 auto" }}>
              <h1 className="at2-playfair"
                style={{ fontSize: "clamp(4.5rem, 11vw, 9rem)", fontWeight: 400, color: "#fff", lineHeight: 1, margin: "0 0 24px" }}>
                Om Industries
              </h1>
              <p className="at2-display"
                style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8rem", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: 48 }}>
                Pipes · Fittings · Water Solutions · Made in India
              </p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => scrollTo("about")} className="at2-btn">About</button>
                <button onClick={() => scrollTo("projects")} className="at2-btn">Works</button>
              </div>
            </div>
            <ScrollCue label="Learn more about us" />
          </section>

          {/* ══ ABOUT US ══ */}
          <section data-section-id="about" className="at2-snap"
            style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>

            {/* Large centered serif title */}
            <div style={{ textAlign: "center", padding: "80px 40px 48px", flexShrink: 0 }}>
              <h2 className="at2-playfair"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 400, color: "#fff", lineHeight: 1, margin: 0 }}>
                About us
              </h2>
            </div>

            {/* Two content rows — fill remaining height */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

              {/* Row 1: Design art (left text) + Cube wireframe (right image) */}
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "36vh" }}>
                <div style={{ display: "flex", alignItems: "center", padding: "48px 80px 48px 80px" }}>
                  <div>
                    <h3 className="at2-playfair at2-decor"
                      style={{ fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.05, marginBottom: 28 }}>
                      Trusted Pipes
                    </h3>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: 36, maxWidth: 380 }}>
                      Leading manufacturer of UPVC, CPVC, and HDPE pipes trusted by thousands of households and industries across India. ISI certified and BIS compliant.
                    </p>
                    <button onClick={() => scrollTo("projects")} className="at2-btn">
                      Our works <span style={{ fontSize: "1.1em" }}>→</span>
                    </button>
                  </div>
                </div>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${BASE}/img/sections/bg-2.png)`, backgroundSize: "cover", backgroundPosition: "center" }} />
                  <div style={{ position: "absolute", inset: 0, background: "rgba(2,3,10,0.35)" }} />
                </div>
              </div>

              {/* Row 2: Torus wireframe (left image) + Help brands (right text) */}
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "36vh" }}>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${BASE}/img/sections/bg-1.png)`, backgroundSize: "cover", backgroundPosition: "center" }} />
                  <div style={{ position: "absolute", inset: 0, background: "rgba(2,3,10,0.35)" }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", padding: "48px 80px 48px 80px" }}>
                  <div>
                    <h3 className="at2-playfair at2-decor"
                      style={{ fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.05, marginBottom: 28 }}>
                      Built to Last
                    </h3>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: 36, maxWidth: 380 }}>
                      Every pipe we manufacture meets the highest standards of pressure resistance, durability, and longevity — engineered for India's toughest conditions.
                    </p>
                    <button onClick={() => scrollTo("projects")} className="at2-btn">
                      Our works <span style={{ fontSize: "1.1em" }}>→</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* ══ SERVICES ══ */}
          <section data-section-id="services" className="at2-snap"
            style={{ minHeight: "100svh", display: "flex", flexDirection: "column", justifyContent: "center" }}>

            {/* Large centered title */}
            <div style={{ textAlign: "center", padding: "80px 40px 64px", flexShrink: 0 }}>
              <h2 className="at2-playfair"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 700, color: "#fff", lineHeight: 1, margin: 0 }}>
                Services
              </h2>
            </div>

            {/* 3-column cards between two horizontal rules */}
            <div style={{ position: "relative", zIndex: 10, padding: "0 80px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1280, margin: "0 auto", width: "100%" }}>
              {/* Top border */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }} />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
                {[
                  { title: "UPVC Pipes",   desc: "High-grade UPVC pipes for water supply, drainage, and irrigation — available in all standard pressure ratings and diameters." },
                  { title: "CPVC Systems", desc: "Premium CPVC piping for hot and cold water distribution in residential and commercial buildings, rated up to 93°C." },
                  { title: "HDPE Pipes",   desc: "Heavy-duty HDPE pipes for industrial water supply, sewage networks, and gas distribution — flexible and corrosion-free." },
                ].map((s, i) => (
                  <div key={s.title} style={{
                    padding: "56px 40px",
                    textAlign: "center",
                    borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
                  }}>
                    <h3 className="at2-display"
                      style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 800, color: "#fff", textTransform: "uppercase", letterSpacing: "0.08em", lineHeight: 1, marginBottom: 24 }}>
                      {s.title}
                    </h3>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", lineHeight: 1.8, margin: 0, maxWidth: 280, marginLeft: "auto", marginRight: "auto" }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom border */}
              <div style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }} />
            </div>

            {/* Spacer to push content up slightly */}
            <div style={{ flexShrink: 0, height: 80 }} />
          </section>

          {/* ══ TEAM ══ */}
          <section data-section-id="team" className="at2-snap relative"
            style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>

            {/* Wireframe cube — decorative right bg */}
            <div className="absolute right-0 top-0 bottom-0 hidden lg:block"
              style={{ width: "45%", backgroundImage: `url(${BASE}/img/sections/bg-2.png)`, backgroundSize: "cover", backgroundPosition: "center left" }} />
            <div className="absolute right-0 top-0 bottom-0 hidden lg:block"
              style={{ width: "45%", background: "rgba(2,3,10,0.25)" }} />

            {/* Large centered title */}
            <div style={{ textAlign: "center", padding: "80px 40px 56px", flexShrink: 0 }}>
              <h2 className="at2-playfair"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 700, color: "#fff", lineHeight: 1, margin: 0 }}>
                Team
              </h2>
            </div>

            {/* Photos row */}
            <div style={{ position: "relative", zIndex: 10, flex: 1, padding: "0 80px 80px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 240px))", gap: 32 }}>
                {[
                  { img: IMG.team1, name: "Aria Sharma",   role: "Head of Operations" },
                  { img: IMG.team2, name: "Rajan Mehta",   role: "Production Manager" },
                  { img: IMG.team3, name: "Priya Nair",    role: "Quality Control Lead" },
                ].map((m) => (
                  <div key={m.name}>
                    {/* Photo */}
                    <div style={{ overflow: "hidden", aspectRatio: "3/4", marginBottom: 20 }}>
                      <img src={m.img} alt={m.name} className="at2-img-zoom"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(100%)" }} />
                    </div>
                    {/* Info below photo */}
                    <div style={{ textAlign: "center" }}>
                      <div style={{ width: 28, height: 2, background: "#0094D8", margin: "0 auto 14px" }} />
                      <h5 className="at2-playfair" style={{ color: "#fff", fontSize: "1.05rem", fontWeight: 600, margin: "0 0 6px" }}>{m.name}</h5>
                      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", margin: 0 }}>{m.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ PROJECTS ══ */}
          <section data-section-id="projects" className="at2-snap"
            style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>

            {/* Large centered title */}
            <div style={{ textAlign: "center", padding: "72px 40px 48px", flexShrink: 0 }}>
              <h2 className="at2-playfair"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 700, color: "#fff", lineHeight: 1, margin: 0 }}>
                Projects
              </h2>
            </div>

            {/* Two full-width image panels */}
            <div style={{ flex: 1, display: "flex" }}>
              {[
                { img: IMG.proj1, title: "Residential Supply",  desc: "Complete UPVC pipeline systems delivered for large housing projects across Maharashtra, Gujarat, and Rajasthan." },
                { img: IMG.proj2, title: "Industrial Pipeline", desc: "End-to-end HDPE pipe supply for heavy-duty industrial water distribution and sewage networks across India." },
              ].map((p) => (
                <div key={p.title} style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", overflow: "hidden", minHeight: "50vh" }}>
                  <div className="at2-img-zoom absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${BASE}/img/items/${p.img})` }} />
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(135deg, rgba(2,3,10,0.75) 0%, rgba(2,3,10,0.35) 100%)" }} />
                  <div style={{ position: "relative", zIndex: 10, padding: "0 56px" }}>
                    <h2 className="at2-playfair"
                      style={{ fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1, marginBottom: 8 }}>
                      {p.title}
                    </h2>
                    <div style={{ width: 36, height: 2, background: "#0094D8", marginBottom: 20 }} />
                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: 280, marginBottom: 28 }}>{p.desc}</p>
                    <a href="#" className="at2-btn" style={{ fontSize: "0.65rem", letterSpacing: "0.2em" }}>View Project →</a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ══ PRODUCTS ══ */}
          <section data-section-id="products" className="at2-snap"
            style={{ minHeight: "100svh" }}>
            <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "72px 80px 120px" }}>

              {/* Large centered title */}
              <h2 className="at2-playfair"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", fontWeight: 700, color: "#fff", textAlign: "center", lineHeight: 1, marginBottom: 64 }}>
                Products
              </h2>

              {/* Sub-heading "Arts" */}
              <h3 className="at2-playfair"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1, marginBottom: 14 }}>
                Our Range
              </h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: 36 }}>
                A comprehensive range of pipes, fittings, and water system components for every need — domestic, commercial, and industrial.
              </p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginBottom: 64 }} />

              {/* 3 alternating product rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
                {[
                  { img: IMG.prod1, title: "UPVC Pipes",    price: "From ₹45 / mtr",   flip: false },
                  { img: IMG.prod2, title: "CPVC Systems",  price: "From ₹120 / mtr",  flip: true  },
                  { img: IMG.prod3, title: "Pipe Fittings", price: "From ₹15 / unit",  flip: false },
                ].map((p) => (
                  <div key={p.title} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
                    {/* Image */}
                    <div style={{ order: p.flip ? 2 : 1, overflow: "hidden" }}>
                      <img src={`${BASE}/img/items/${p.img}`} alt={p.title} className="at2-img-zoom"
                        style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
                    </div>
                    {/* Text */}
                    <div style={{ order: p.flip ? 1 : 2 }}>
                      <h3 className="at2-playfair"
                        style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1, marginBottom: 12 }}>
                        {p.title}
                      </h3>
                      <p style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.72rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 20 }}>
                        {p.price}
                      </p>
                      <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.8, marginBottom: 28 }}>
                        High-quality pipes and fittings engineered for reliability, certified to Indian Standards, and built for every application.
                      </p>
                      <a href="#" className="at2-btn">Buy now →</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══ NEWS TITLE ══ */}
          <SectionTitle label="News And Events" id="news-event" />

          {/* ══ POSTS ══ */}
          <section data-section-id="posts" className="at2-snap" style={{ paddingTop: 100, paddingBottom: 100 }}>
            <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 80px" }}>
              <h2 className="at2-display" style={{ fontSize: "clamp(2.5rem,5vw,5rem)", fontWeight: 900, color: "#fff", textTransform: "uppercase", marginBottom: 12 }}>News &amp; Updates</h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem", marginBottom: 40 }}>Latest news, product launches, and industry updates from Om Industries.</p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginBottom: 40 }} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))", gap: 32 }}>
                {[
                  { img: IMG.news1, title: "ISI Certification",  sub: "Quality" },
                  { img: IMG.news2, title: "New Plant Launch",   sub: "Expansion" },
                  { img: IMG.news3, title: "PlumbEx 2026",       sub: "Trade Fair" },
                  { img: IMG.news4, title: "Export Milestone",   sub: "Achievement" },
                ].map((post) => (
                  <a key={post.title} href="#" className="at2-post">
                    <div style={{ flexShrink: 0, width: 110, height: 75, overflow: "hidden", position: "relative" }}>
                      <img src={`${BASE}/img/items/${post.img}`} alt={post.title} className="at2-img-zoom"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: "rgba(2,3,10,0.3)" }} />
                    </div>
                    <div>
                      <h3 className="at2-display" style={{ color: "#fff", fontSize: "1rem", fontWeight: 700, marginBottom: 4 }}>{post.title}</h3>
                      <h4 style={{ color: "#0094D8", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8, fontWeight: 400 }}>{post.sub}</h4>
                      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", lineHeight: 1.6, margin: 0 }}>Explore Om Industries' latest product innovations, certifications, and manufacturing milestones.</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ══ EVENTS ══ */}
          <section data-section-id="events" className="at2-snap" style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>
            {[
              { img: IMG.ev1, title: "PlumbEx India 2026",   date: "15 Mar 2026", desc: "Meet the Om Industries team at PlumbEx India — showcasing our full range of UPVC, CPVC, and HDPE pipe systems." },
              { img: IMG.ev2, title: "Build India Fair 2026", date: "22 Apr 2026", desc: "Join us at Build India Fair to explore our latest innovations in water management and pipeline infrastructure." },
              { img: IMG.ev3, title: "Water Tech Summit",     date: "10 Jun 2026", desc: "Om Industries presents at the Water Tech Summit — a platform for advancing India's water supply and sanitation goals." },
            ].map((ev) => (
              <div key={ev.title} style={{ flex: 1, position: "relative", display: "flex", alignItems: "flex-end", minHeight: "33.33vh", overflow: "hidden" }}>
                {/* Full-width background image */}
                <div className="at2-img-zoom absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${BASE}/img/items/${ev.img})` }} />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(2,3,10,0.92) 0%, rgba(2,3,10,0.35) 60%, rgba(2,3,10,0.15) 100%)" }} />
                {/* Content overlaid on image */}
                <div style={{ position: "relative", zIndex: 10, width: "100%", padding: "40px 80px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
                  <div>
                    <p style={{ color: "#0094D8", fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 10, margin: "0 0 10px" }}>{ev.date}</p>
                    <h3 className="at2-display" style={{ color: "#fff", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 900, textTransform: "uppercase", lineHeight: 1, margin: "0 0 12px" }}>{ev.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.6, maxWidth: 520, margin: 0 }}>{ev.desc}</p>
                  </div>
                  <a href="#" className="at2-btn" style={{ flexShrink: 0, fontSize: "0.65rem", letterSpacing: "0.2em" }}>Details →</a>
                </div>
              </div>
            ))}
          </section>

          {/* ══ CONTACT TITLE ══ */}
          <SectionTitle label="Contact" />

          {/* ══ CONTACT INFO ══ */}
          <section data-section-id="contact-info" className="at2-snap flex items-center"
            style={{ minHeight: "100svh" }}>
            <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "80px 80px", width: "100%" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 80, alignItems: "start" }}>
                {/* Left info */}
                <div>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem", marginBottom: 48, lineHeight: 1.8 }}>
                    Looking for quality pipes and fittings for your project? Contact Om Industries — our team will help you find the right product at the best price.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                    <div>
                      <h4 className="at2-condensed" style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 16, fontWeight: 300 }}>Contact</h4>
                      <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", marginBottom: 4 }}>Call: 01 234 567 89</p>
                      <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", marginBottom: 24 }}>Email: hello@omindustries.com</p>
                      <div style={{ display: "flex", gap: 12 }}>
                        {[
                          <svg key="ig" viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
                          <svg key="tw" viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                        ].map((icon, i) => (
                          <a key={i} href="#" style={{ color: "rgba(255,255,255,0.35)", transition: "color 0.3s" }}
                            onMouseOver={e => (e.currentTarget.style.color="#fff")}
                            onMouseOut={e => (e.currentTarget.style.color="rgba(255,255,255,0.35)")}>{icon}</a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="at2-condensed" style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 16, fontWeight: 300 }}>Address</h4>
                      <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", lineHeight: 1.8 }}>
                        Om Industries HQ<br />42 Innovation Drive<br />Mumbai, India
                      </p>
                    </div>
                  </div>
                </div>
                {/* Right form */}
                <div>
                  <form onSubmit={(e) => e.preventDefault()} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", padding: 40 }}>
                    <div style={{ marginBottom: 24 }}><input type="text" placeholder="Name" className="at2-input" /></div>
                    <div style={{ marginBottom: 24 }}><input type="email" placeholder="Email" className="at2-input" /></div>
                    <div style={{ marginBottom: 24 }}><textarea placeholder="Message ..." rows={4} className="at2-input" /></div>
                    <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 8 }}>
                      <button type="submit" className="at2-btn pill">Send Now →</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <ScrollCue label="Subscribe" />
          </section>

          {/* ══ REGISTER ══ */}
          <section data-section-id="register" className="at2-snap flex items-center"
            style={{ minHeight: "28vh", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ position: "relative", zIndex: 10, maxWidth: 1280, margin: "0 auto", padding: "0 80px", width: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap", maxWidth: 700 }}>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", flexShrink: 0, margin: 0 }}>
                  Get updates on new product launches, price lists, and trade events from Om Industries:
                </p>
                <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", gap: 16, flex: 1, minWidth: 280 }}>
                  <input type="email" placeholder="your@email.address" className="at2-input" style={{ flex: 1 }} />
                  <button type="submit" className="at2-btn" style={{ flexShrink: 0 }}>Accept</button>
                </form>
              </div>
            </div>
          </section>

        </main>
      </div>
    </>
  );
}
