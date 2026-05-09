"use client";

import { useState, useEffect, useCallback } from "react";

const NAV_LINKS = [
  { label: "Buffet",   href: "#buffet"  },
  { label: "Menu",     href: "#menu"    },
  { label: "Gallery",  href: "#gallery" },
  { label: "Visit",    href: "#visit"   },
  { label: "Booking",  href: "#booking" },
];

const SECTION_IDS = ["hero", "buffet", "menu", "gallery", "visit", "booking"];

export default function Nav() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [activeSection,setActiveSection]= useState("hero");

  /* Scroll shadow + blur */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-50% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Smooth scroll with nav offset */
  const scrollTo = useCallback((href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        role="banner"
        style={{
          position:        "fixed",
          top:             0,
          left:            0,
          right:           0,
          zIndex:          50,
          height:          "var(--nav-height)",
          background:      "var(--nav-bg)",
          backdropFilter:  "var(--nav-blur)",
          WebkitBackdropFilter: "var(--nav-blur)",
          borderBottom:    scrolled ? "var(--nav-border)" : "1px solid transparent",
          transition:      "border-color var(--duration-base) var(--ease-default)",
          display:         "flex",
          alignItems:      "center",
          padding:         "0 1.5rem",
          justifyContent:  "space-between",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          aria-label="Sultan's on Main — go to top"
          style={{
            background: "none",
            border:     "none",
            cursor:     "pointer",
            padding:    "0.5rem 0",
            display:    "flex",
            alignItems: "center",
            gap:        "var(--space-2)",
          }}
        >
          <span
            style={{
              fontFamily:    "var(--font-display)",
              fontSize:      "var(--text-xl)",
              fontWeight:    "var(--font-semibold)",
              color:         "var(--color-cream)",
              letterSpacing: "var(--tracking-wide)",
              lineHeight:    1,
            }}
          >
            Sultan&apos;s
          </span>
          <span
            style={{
              fontFamily:    "var(--font-body)",
              fontSize:      "var(--text-xs)",
              fontWeight:    "var(--font-normal)",
              color:         "var(--color-cream-muted)",
              letterSpacing: "var(--tracking-widest)",
              textTransform: "uppercase",
              lineHeight:    1,
            }}
          >
            on Main
          </span>
        </button>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="desktop-nav">
          <ul
            style={{
              display:    "flex",
              listStyle:  "none",
              margin:     0,
              padding:    0,
              gap:        "var(--space-8)",
              alignItems: "center",
            }}
          >
            {NAV_LINKS.map(({ label, href }) => {
              const sectionId = href.replace("#", "");
              const isActive  = activeSection === sectionId;
              return (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    aria-current={isActive ? "page" : undefined}
                    style={{
                      background:    "none",
                      border:        "none",
                      cursor:        "pointer",
                      fontFamily:    "var(--font-body)",
                      fontSize:      "var(--text-sm)",
                      fontWeight:    "var(--font-medium)",
                      letterSpacing: "var(--tracking-wider)",
                      textTransform: "uppercase",
                      color:         isActive
                        ? "var(--color-gold-500)"
                        : "var(--color-cream-muted)",
                      transition:    "color var(--duration-base) var(--ease-default)",
                      padding:       "var(--space-2) 0",
                      minHeight:     "44px",
                      display:       "flex",
                      alignItems:    "center",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color = "var(--color-gold-500)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color = isActive
                        ? "var(--color-gold-500)"
                        : "var(--color-cream-muted)")
                    }
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA — Reserve a Table (Magnet hover via inline JS) */}
        <button
          onClick={() => scrollTo("#booking")}
          className="nav-cta desktop-nav"
          aria-label="Reserve a table"
          style={{
            background:    "var(--btn-primary-bg)",
            color:         "var(--btn-primary-text)",
            border:        "none",
            borderRadius:  "var(--btn-radius)",
            padding:       "var(--btn-padding)",
            fontFamily:    "var(--font-body)",
            fontSize:      "var(--text-sm)",
            fontWeight:    "var(--font-semibold)",
            letterSpacing: "var(--tracking-wide)",
            cursor:        "pointer",
            minHeight:     "44px",
            transition:    "background var(--duration-fast) var(--ease-spring), transform var(--duration-fast) var(--ease-spring)",
            whiteSpace:    "nowrap",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--btn-primary-hover)";
            (e.currentTarget as HTMLElement).style.transform  = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "var(--btn-primary-bg)";
            (e.currentTarget as HTMLElement).style.transform  = "scale(1)";
          }}
        >
          Reserve a Table
        </button>

        {/* Hamburger — mobile only */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          style={{
            background: "none",
            border:     "none",
            cursor:     "pointer",
            padding:    "var(--space-2)",
            minWidth:   "44px",
            minHeight:  "44px",
            display:    "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap:        "5px",
          }}
        >
          <span
            style={{
              display:         "block",
              width:           "22px",
              height:          "2px",
              background:      "var(--color-cream)",
              transition:      "transform var(--duration-base) var(--ease-default), opacity var(--duration-base)",
              transform:       menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
            }}
          />
          <span
            style={{
              display:  "block",
              width:    "22px",
              height:   "2px",
              background:"var(--color-cream)",
              opacity:  menuOpen ? 0 : 1,
              transition:"opacity var(--duration-base)",
            }}
          />
          <span
            style={{
              display:    "block",
              width:      "22px",
              height:     "2px",
              background: "var(--color-cream)",
              transition: "transform var(--duration-base) var(--ease-default), opacity var(--duration-base)",
              transform:  menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
            }}
          />
        </button>
      </header>

      {/* Mobile overlay menu */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position:   "fixed",
          inset:      0,
          zIndex:     49,
          background: "var(--color-bg-base)",
          display:    "flex",
          flexDirection: "column",
          paddingTop: "var(--nav-height)",
          transform:  menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform var(--duration-slow) var(--ease-default)",
        }}
      >
        <nav aria-label="Mobile navigation" style={{ padding: "var(--space-8) var(--space-6)", flex: 1 }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {NAV_LINKS.map(({ label, href }) => {
              const sectionId = href.replace("#", "");
              const isActive  = activeSection === sectionId;
              return (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    style={{
                      background:    "none",
                      border:        "none",
                      cursor:        "pointer",
                      width:         "100%",
                      textAlign:     "left",
                      fontFamily:    "var(--font-display)",
                      fontSize:      "var(--text-3xl)",
                      fontWeight:    "var(--font-normal)",
                      color:         isActive ? "var(--color-gold-500)" : "var(--color-cream)",
                      padding:       "var(--space-4) 0",
                      borderBottom:  "1px solid var(--color-border-default)",
                      minHeight:     "72px",
                      letterSpacing: "var(--tracking-wide)",
                    }}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom-pinned CTA */}
        <div style={{ padding: "var(--space-6)", paddingBottom: "var(--space-10)" }}>
          <button
            onClick={() => scrollTo("#booking")}
            style={{
              width:         "100%",
              background:    "var(--btn-primary-bg)",
              color:         "var(--btn-primary-text)",
              border:        "none",
              borderRadius:  "var(--btn-radius)",
              padding:       "1rem",
              fontFamily:    "var(--font-body)",
              fontSize:      "var(--text-base)",
              fontWeight:    "var(--font-semibold)",
              letterSpacing: "var(--tracking-wide)",
              cursor:        "pointer",
              minHeight:     "56px",
            }}
          >
            Reserve a Table
          </button>
          <p
            style={{
              textAlign:     "center",
              marginTop:     "var(--space-4)",
              fontSize:      "var(--text-xs)",
              color:         "var(--color-text-secondary)",
              letterSpacing: "var(--tracking-widest)",
              textTransform: "uppercase",
            }}
          >
            @sultansonmain · +27 21 685 1234
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </>
  );
}
