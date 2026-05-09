"use client";

import Image from "next/image";
import GoldGradientText from "@/components/ui/GoldGradientText";

// PLACEHOLDER — replace with real Sultan's photo
const BUFFET_IMAGE =
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80&auto=format&fit=crop";

const BUFFET_FEATURES = [
  {
    icon: "✦",
    title: "Unlimited Abundance",
    description: "Dozens of meticulously crafted dishes from the finest Halaal-certified ingredients. A feast without limits.",
  },
  {
    icon: "✦",
    title: "Authentic Flavours",
    description: "From Cape Malay classics to contemporary Middle Eastern cuisine — a journey through a world of taste.",
  },
  {
    icon: "✦",
    title: "Premium Experience",
    description: "White-glove service, curated atmosphere and live chef stations. Every visit is an occasion.",
  },
];

export default function Buffet() {
  return (
    <section
      id="buffet"
      aria-labelledby="buffet-heading"
      style={{
        background: "var(--color-bg-base)",
        padding:    "clamp(var(--space-16), 10vw, var(--space-24)) 0",
        overflow:   "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin:   "0 auto",
          padding:  "0 var(--space-6)",
        }}
      >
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
          Every Friday, Saturday &amp; Sunday
        </p>

        {/* Headline */}
        <h2
          id="buffet-heading"
          style={{
            fontFamily: "var(--font-display)",
            fontSize:   "clamp(var(--text-3xl), 5vw, var(--text-5xl))",
            fontWeight: "var(--font-normal)",
            fontStyle:  "italic",
            lineHeight: "var(--leading-tight)",
            textAlign:  "center",
            color:      "var(--color-cream)",
            marginBottom: "var(--space-4)",
          }}
        >
          The <GoldGradientText>Weekend Buffet</GoldGradientText>
        </h2>

        {/* Price anchor */}
        <p
          style={{
            textAlign:   "center",
            fontFamily:  "var(--font-body)",
            fontSize:    "var(--text-sm)",
            color:       "var(--color-text-secondary)",
            letterSpacing: "var(--tracking-wider)",
            marginBottom: "var(--space-16)",
          }}
        >
          From{" "}
          <span
            style={{
              color:      "var(--color-gold-500)",
              fontWeight: "var(--font-semibold)",
              fontSize:   "var(--text-base)",
            }}
          >
            R550 per person
          </span>{" "}
          · Children under 6 complimentary
        </p>

        {/* Two-column layout: image + features */}
        <div
          style={{
            display:     "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))",
            gap:         "var(--space-16)",
            alignItems:  "center",
          }}
        >
          {/* Image */}
          <div
            style={{
              position:     "relative",
              borderRadius: "var(--radius-lg)",
              overflow:     "hidden",
              aspectRatio:  "4/3",
              boxShadow:    "var(--shadow-lg)",
              border:       "1px solid var(--color-border-accent)",
            }}
          >
            <Image
              src={BUFFET_IMAGE}
              alt="Abundant weekend buffet spread at Sultan's on Main"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              style={{ objectFit: "cover" }}
            />
            {/* Gold overlay tint */}
            <div
              aria-hidden="true"
              style={{
                position:   "absolute",
                inset:      0,
                background: "rgba(12,12,20,0.25)",
              }}
            />

            {/* Buffet badge */}
            <div
              style={{
                position:     "absolute",
                bottom:       "var(--space-6)",
                right:        "var(--space-6)",
                background:   "var(--color-bg-elevated)",
                border:       "1px solid var(--color-border-accent)",
                borderRadius: "var(--radius-md)",
                padding:      "var(--space-3) var(--space-5)",
                backdropFilter: "blur(8px)",
                textAlign:    "center",
              }}
            >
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
                R550+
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
                per person
              </p>
            </div>
          </div>

          {/* Features list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            {BUFFET_FEATURES.map(({ icon, title, description }) => (
              <div
                key={title}
                style={{
                  display:   "flex",
                  gap:       "var(--space-5)",
                  alignItems: "flex-start",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    color:      "var(--color-gold-500)",
                    fontSize:   "var(--text-base)",
                    marginTop:  "0.2em",
                    flexShrink: 0,
                    width:      "1.5em",
                    textAlign:  "center",
                  }}
                >
                  {icon}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize:   "var(--text-xl)",
                      fontWeight: "var(--font-semibold)",
                      color:      "var(--color-cream)",
                      margin:     "0 0 var(--space-2)",
                      lineHeight: "var(--leading-snug)",
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize:   "var(--text-base)",
                      color:      "var(--color-text-secondary)",
                      lineHeight: "var(--leading-relaxed)",
                      margin:     0,
                    }}
                  >
                    {description}
                  </p>
                </div>
              </div>
            ))}

            {/* Divider line */}
            <div
              style={{
                height:     "1px",
                background: "linear-gradient(to right, var(--color-gold-700), transparent)",
                opacity:    0.4,
                margin:     "var(--space-2) 0",
              }}
              aria-hidden="true"
            />

            {/* Buffet times */}
            <div>
              <h3
                style={{
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-widest)",
                  textTransform: "uppercase",
                  color:         "var(--color-cream-muted)",
                  marginBottom:  "var(--space-3)",
                }}
              >
                Buffet Hours
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  margin:    0,
                  padding:   0,
                  display:   "flex",
                  flexDirection: "column",
                  gap:       "var(--space-2)",
                }}
              >
                {[
                  { day: "Friday",   time: "12:30 pm – 3:30 pm" },
                  { day: "Saturday", time: "12:30 pm – 4:00 pm" },
                  { day: "Sunday",   time: "12:30 pm – 4:00 pm" },
                ].map(({ day, time }) => (
                  <li
                    key={day}
                    style={{
                      display:    "flex",
                      justifyContent: "space-between",
                      fontFamily: "var(--font-body)",
                      fontSize:   "var(--text-sm)",
                    }}
                  >
                    <span style={{ color: "var(--color-text-primary)", fontWeight: "var(--font-medium)" }}>{day}</span>
                    <span style={{ color: "var(--color-gold-500)" }}>{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
