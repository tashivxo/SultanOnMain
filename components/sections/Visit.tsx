"use client";

import Image from "next/image";
import GoldGradientText from "@/components/ui/GoldGradientText";

// PLACEHOLDER — replace with real Sultan's photo
const MAP_IMAGE =
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&auto=format&fit=crop";

const HOURS = [
  { day: "Monday",                 lunch: "12:00 – 15:00", dinner: "18:00 – 22:00" },
  { day: "Tuesday",                lunch: "12:00 – 15:00", dinner: "18:00 – 22:00" },
  { day: "Wednesday",              lunch: "12:00 – 15:00", dinner: "18:00 – 22:00" },
  { day: "Thursday",               lunch: "12:00 – 15:00", dinner: "18:00 – 22:30" },
  { day: "Friday (Buffet + Dinner)", lunch: "12:30 – 15:30", dinner: "18:00 – 22:30" },
  { day: "Saturday (Buffet)",      lunch: "12:30 – 16:00", dinner: "18:00 – 22:30" },
  { day: "Sunday (Buffet)",        lunch: "12:30 – 16:00", dinner: "Closed" },
];

export default function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      style={{
        background: "var(--color-bg-surface)",
        padding:    "clamp(var(--space-16), 10vw, var(--space-24)) 0",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 var(--space-6)" }}>
        {/* Section tag */}
        <p
          style={{
            fontFamily:    "var(--font-body)",
            fontSize:      "var(--text-xs)",
            letterSpacing: "var(--tracking-widest)",
            textTransform: "uppercase",
            color:         "var(--color-cream-muted)",
            marginBottom:  "var(--space-4)",
            textAlign:     "center",
          }}
        >
          Find Us
        </p>

        <h2
          id="visit-heading"
          style={{
            fontFamily:   "var(--font-display)",
            fontSize:     "clamp(var(--text-3xl), 5vw, var(--text-5xl))",
            fontWeight:   "var(--font-normal)",
            fontStyle:    "italic",
            lineHeight:   "var(--leading-tight)",
            textAlign:    "center",
            color:        "var(--color-cream)",
            marginBottom: "var(--space-16)",
          }}
        >
          Visit <GoldGradientText>Sultan&apos;s on Main</GoldGradientText>
        </h2>

        <div
          style={{
            display:     "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))",
            gap:         "var(--space-12)",
            alignItems:  "start",
          }}
        >
          {/* Info column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-10)" }}>

            {/* Address card */}
            <div
              style={{
                background:   "var(--card-bg)",
                border:       "var(--card-border)",
                borderRadius: "var(--card-radius)",
                padding:      "var(--space-8)",
                boxShadow:    "var(--card-shadow)",
              }}
            >
              <h3
                style={{
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-widest)",
                  textTransform: "uppercase",
                  color:         "var(--color-gold-500)",
                  marginBottom:  "var(--space-4)",
                }}
              >
                Address
              </h3>
              <address
                style={{
                  fontStyle:  "normal",
                  fontFamily: "var(--font-display)",
                  fontSize:   "var(--text-xl)",
                  fontWeight: "var(--font-semibold)",
                  color:      "var(--color-cream)",
                  lineHeight: "var(--leading-snug)",
                  marginBottom: "var(--space-4)",
                }}
              >
                24A Main Road
                <br />
                Rondebosch, Cape Town
                <br />
                7700
              </address>
              <a
                href="https://maps.google.com/?q=24A+Main+Road+Rondebosch+Cape+Town"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-sm)",
                  color:         "var(--color-gold-500)",
                  textDecoration:"none",
                  letterSpacing: "var(--tracking-wide)",
                  display:       "inline-flex",
                  alignItems:    "center",
                  gap:           "var(--space-2)",
                }}
              >
                Get Directions →
              </a>
            </div>

            {/* Contact card */}
            <div
              style={{
                background:   "var(--card-bg)",
                border:       "var(--card-border)",
                borderRadius: "var(--card-radius)",
                padding:      "var(--space-8)",
                boxShadow:    "var(--card-shadow)",
              }}
            >
              <h3
                style={{
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-widest)",
                  textTransform: "uppercase",
                  color:         "var(--color-gold-500)",
                  marginBottom:  "var(--space-4)",
                }}
              >
                Contact
              </h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                <li>
                  <a
                    href="tel:+27216851234"
                    style={{
                      fontFamily:  "var(--font-body)",
                      fontSize:    "var(--text-base)",
                      color:       "var(--color-cream)",
                      textDecoration: "none",
                      display:     "flex",
                      alignItems:  "center",
                      gap:         "var(--space-3)",
                    }}
                  >
                    <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>☎</span>
                    +27 21 685 1234
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/27216851234"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily:  "var(--font-body)",
                      fontSize:    "var(--text-base)",
                      color:       "var(--color-cream)",
                      textDecoration: "none",
                      display:     "flex",
                      alignItems:  "center",
                      gap:         "var(--space-3)",
                    }}
                  >
                    <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>💬</span>
                    WhatsApp us
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/sultansonmain"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily:  "var(--font-body)",
                      fontSize:    "var(--text-base)",
                      color:       "var(--color-cream)",
                      textDecoration: "none",
                      display:     "flex",
                      alignItems:  "center",
                      gap:         "var(--space-3)",
                    }}
                  >
                    <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>◈</span>
                    @sultansonmain
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours card */}
            <div
              style={{
                background:   "var(--card-bg)",
                border:       "var(--card-border)",
                borderRadius: "var(--card-radius)",
                padding:      "var(--space-8)",
                boxShadow:    "var(--card-shadow)",
              }}
            >
              <h3
                style={{
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-widest)",
                  textTransform: "uppercase",
                  color:         "var(--color-gold-500)",
                  marginBottom:  "var(--space-4)",
                }}
              >
                Opening Hours
              </h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {HOURS.map(({ day, lunch, dinner }) => (
                  <li
                    key={day}
                    style={{
                      display:       "grid",
                      gridTemplateColumns: "1fr auto auto",
                      gap:           "var(--space-4)",
                      fontFamily:    "var(--font-body)",
                      fontSize:      "var(--text-xs)",
                      borderBottom:  "1px solid var(--color-border-default)",
                      paddingBottom: "var(--space-2)",
                      alignItems:    "baseline",
                    }}
                  >
                    <span style={{ color: "var(--color-cream)", fontWeight: "var(--font-medium)" }}>{day}</span>
                    <span style={{ color: "var(--color-text-secondary)", textAlign: "right" }}>{lunch}</span>
                    <span style={{ color: dinner === "Closed" ? "var(--color-cream-muted)" : "var(--color-gold-500)", textAlign: "right" }}>{dinner}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map / exterior image */}
          <div
            style={{
              position:     "relative",
              borderRadius: "var(--radius-lg)",
              overflow:     "hidden",
              aspectRatio:  "3/4",
              boxShadow:    "var(--shadow-lg)",
              border:       "1px solid var(--color-border-accent)",
            }}
          >
            <Image
              src={MAP_IMAGE}
              alt="Interior of Sultan's on Main restaurant"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              style={{ objectFit: "cover" }}
            />
            <div
              aria-hidden="true"
              style={{
                position:   "absolute",
                inset:      0,
                background: "rgba(12,12,20,0.3)",
              }}
            />

            {/* Halaal badge */}
            <div
              style={{
                position:     "absolute",
                top:          "var(--space-6)",
                right:        "var(--space-6)",
                background:   "var(--color-bg-elevated)",
                border:       "1px solid var(--color-gold-700)",
                borderRadius: "var(--radius-md)",
                padding:      "var(--space-3) var(--space-5)",
                backdropFilter: "blur(8px)",
                textAlign:    "center",
              }}
            >
              <p
                style={{
                  fontFamily:    "var(--font-display)",
                  fontStyle:     "italic",
                  fontSize:      "var(--text-xl)",
                  fontWeight:    "var(--font-semibold)",
                  color:         "var(--color-gold-500)",
                  margin:        0,
                  lineHeight:    1.1,
                }}
              >
                100% Halaal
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
                MJC Certified
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
