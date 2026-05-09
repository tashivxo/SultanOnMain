"use client";

import Image from "next/image";
import GoldGradientText from "@/components/ui/GoldGradientText";

// PLACEHOLDER — replace with real Sultan's photo
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format&fit=crop";

export default function Hero() {
  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const scrollToBuffet = () => {
    const el = document.getElementById("buffet");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      aria-label="Hero — Sultan's on Main"
      style={{
        position:       "relative",
        minHeight:      "100vh",
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        justifyContent: "center",
        overflow:       "hidden",
        paddingTop:     "var(--nav-height)",
      }}
    >
      {/* Background image */}
      <Image
        src={HERO_IMAGE}
        alt="Luxurious Halaal fine dining atmosphere at Sultan's on Main"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />

      {/* Dark overlay */}
      <div
        aria-hidden="true"
        style={{
          position:   "absolute",
          inset:      0,
          background: "linear-gradient(to bottom, rgba(12,12,20,0.65) 0%, rgba(12,12,20,0.5) 40%, rgba(12,12,20,0.85) 100%)",
          zIndex:     1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position:  "relative",
          zIndex:    2,
          textAlign: "center",
          padding:   "0 var(--space-6)",
          maxWidth:  "860px",
          margin:    "0 auto",
        }}
      >
        {/* Location tag */}
        <p
          style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "var(--text-xs)",
            letterSpacing: "var(--tracking-widest)",
            textTransform: "uppercase",
            color:         "var(--color-cream-muted)",
            marginBottom:  "var(--space-4)",
          }}
        >
          Rondebosch, Cape Town
        </p>

        {/* Main headline */}
        <h1
          style={{
            fontFamily:    "var(--font-display)",
            fontSize:      "clamp(2.5rem, 8vw, 5rem)",
            fontWeight:    "var(--font-normal)",
            fontStyle:     "italic",
            lineHeight:    "var(--leading-tight)",
            color:         "var(--color-cream)",
            marginBottom:  "var(--space-4)",
          }}
        >
          Elegance &amp;{" "}
          <GoldGradientText>Abundance</GoldGradientText>
        </h1>

        {/* Sub-headline */}
        <p
          style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "clamp(var(--text-base), 2.5vw, var(--text-xl))",
            fontWeight:    "var(--font-normal)",
            color:         "var(--color-cream-muted)",
            letterSpacing: "var(--tracking-wide)",
            lineHeight:    "var(--leading-relaxed)",
            marginBottom:  "var(--space-10)",
            maxWidth:      "600px",
            margin:        "0 auto var(--space-10)",
          }}
        >
          Premium Halaal fine dining on Main Road Rondebosch.
          <br />
          Crafted for the discerning palate.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display:        "flex",
            gap:            "var(--space-4)",
            justifyContent: "center",
            flexWrap:       "wrap",
          }}
        >
          <button
            onClick={scrollToBooking}
            aria-label="Reserve a table at Sultan's on Main"
            style={{
              background:    "var(--btn-primary-bg)",
              color:         "var(--btn-primary-text)",
              border:        "none",
              borderRadius:  "var(--btn-radius)",
              padding:       "1rem 2.5rem",
              fontFamily:    "var(--font-body)",
              fontSize:      "var(--text-sm)",
              fontWeight:    "var(--font-semibold)",
              letterSpacing: "var(--tracking-wide)",
              cursor:        "pointer",
              minHeight:     "52px",
              transition:    "background var(--duration-fast) var(--ease-spring), transform var(--duration-fast) var(--ease-spring), box-shadow var(--duration-fast)",
              boxShadow:     "var(--shadow-gold)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background  = "var(--btn-primary-hover)";
              (e.currentTarget as HTMLElement).style.transform   = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow   = "0 0 32px rgba(201,160,82,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background  = "var(--btn-primary-bg)";
              (e.currentTarget as HTMLElement).style.transform   = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow   = "var(--shadow-gold)";
            }}
          >
            Reserve a Table
          </button>

          <button
            onClick={scrollToBuffet}
            aria-label="Explore our weekend buffet"
            style={{
              background:    "transparent",
              color:         "var(--color-cream)",
              border:        "1px solid rgba(201,160,82,0.5)",
              borderRadius:  "var(--btn-radius)",
              padding:       "1rem 2.5rem",
              fontFamily:    "var(--font-body)",
              fontSize:      "var(--text-sm)",
              fontWeight:    "var(--font-medium)",
              letterSpacing: "var(--tracking-wide)",
              cursor:        "pointer",
              minHeight:     "52px",
              transition:    "border-color var(--duration-fast), background var(--duration-fast), transform var(--duration-fast) var(--ease-spring)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--color-gold-500)";
              (e.currentTarget as HTMLElement).style.background  = "rgba(201,160,82,0.08)";
              (e.currentTarget as HTMLElement).style.transform   = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,160,82,0.5)";
              (e.currentTarget as HTMLElement).style.background  = "transparent";
              (e.currentTarget as HTMLElement).style.transform   = "translateY(0)";
            }}
          >
            Explore the Buffet
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position:  "absolute",
          bottom:    "var(--space-8)",
          left:      "50%",
          transform: "translateX(-50%)",
          zIndex:    2,
          display:   "flex",
          flexDirection: "column",
          alignItems: "center",
          gap:        "var(--space-2)",
          opacity:    0.6,
        }}
      >
        <span
          style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "var(--text-xs)",
            letterSpacing: "var(--tracking-widest)",
            textTransform: "uppercase",
            color:         "var(--color-cream-muted)",
          }}
        >
          Scroll
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--color-cream-muted)" }} />
          <rect
            x="7"
            y="5"
            width="2"
            height="6"
            rx="1"
            fill="var(--color-gold-500)"
            style={{
              animation: "scroll-indicator 1.8s ease-in-out infinite",
            }}
          />
        </svg>
        <style>{`
          @keyframes scroll-indicator {
            0%   { transform: translateY(0); opacity: 1; }
            60%  { transform: translateY(6px); opacity: 0.3; }
            100% { transform: translateY(0); opacity: 1; }
          }
        `}</style>
      </div>

      {/* Stats strip */}
      <div
        style={{
          position:       "absolute",
          bottom:         0,
          left:           0,
          right:          0,
          zIndex:         2,
          background:     "rgba(12,12,20,0.7)",
          backdropFilter: "blur(12px)",
          display:        "flex",
          justifyContent: "center",
          gap:            "clamp(var(--space-8), 8vw, var(--space-24))",
          padding:        "var(--space-4) var(--space-6)",
          flexWrap:       "wrap",
        }}
      >
        {[
          { value: "100%", label: "Halaal Certified" },
          { value: "R550",  label: "Weekend Buffet From" },
          { value: "20+",   label: "Years of Excellence" },
          { value: "Fri–Sun", label: "Buffet Days" },
        ].map(({ value, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize:   "var(--text-2xl)",
                fontWeight: "var(--font-semibold)",
                color:      "var(--color-gold-500)",
                margin:     0,
                lineHeight: 1.1,
              }}
            >
              {value}
            </p>
            <p
              style={{
                fontFamily:    "var(--font-body)",
                fontSize:      "var(--text-xs)",
                letterSpacing: "var(--tracking-wider)",
                textTransform: "uppercase",
                color:         "var(--color-cream-muted)",
                margin:        "var(--space-1) 0 0",
              }}
            >
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
