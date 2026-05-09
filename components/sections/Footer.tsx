"use client";

import IslamicDivider from "@/components/ui/IslamicDivider";

const FOOTER_LINKS = [
  { label: "Buffet",  href: "#buffet"  },
  { label: "Menu",    href: "#menu"    },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit",   href: "#visit"   },
  { label: "Booking", href: "#booking" },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: "var(--color-bg-base)",
        borderTop:  "1px solid var(--color-border-default)",
        padding:    "var(--space-16) 0 var(--space-8)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin:   "0 auto",
          padding:  "0 var(--space-6)",
        }}
      >
        {/* Top section */}
        <div
          style={{
            display:     "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap:         "var(--space-12)",
            marginBottom:"var(--space-12)",
          }}
        >
          {/* Brand column */}
          <div>
            <p
              style={{
                fontFamily:    "var(--font-display)",
                fontStyle:     "italic",
                fontSize:      "var(--text-3xl)",
                fontWeight:    "var(--font-semibold)",
                color:         "var(--color-cream)",
                margin:        "0 0 var(--space-3)",
                lineHeight:    1.1,
              }}
            >
              Sultan&apos;s on Main
            </p>
            <p
              style={{
                fontFamily:    "var(--font-body)",
                fontSize:      "var(--text-xs)",
                letterSpacing: "var(--tracking-widest)",
                textTransform: "uppercase",
                color:         "var(--color-gold-500)",
                margin:        "0 0 var(--space-4)",
              }}
            >
              Premium Halaal Fine Dining
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize:   "var(--text-sm)",
                color:      "var(--color-text-secondary)",
                lineHeight: "var(--leading-relaxed)",
                maxWidth:   "300px",
                margin:     0,
              }}
            >
              Where heritage, hospitality and culinary excellence unite. Every meal is a celebration.
            </p>
          </div>

          {/* Quick links column */}
          <div>
            <h3
              style={{
                fontFamily:    "var(--font-body)",
                fontSize:      "var(--text-xs)",
                letterSpacing: "var(--tracking-widest)",
                textTransform: "uppercase",
                color:         "var(--color-gold-500)",
                margin:        "0 0 var(--space-5)",
              }}
            >
              Quick Links
            </h3>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    style={{
                      fontFamily:  "var(--font-body)",
                      fontSize:    "var(--text-sm)",
                      color:       "var(--color-text-secondary)",
                      textDecoration: "none",
                      letterSpacing: "var(--tracking-wide)",
                      transition:  "color var(--duration-fast)",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--color-gold-500)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--color-text-secondary)")}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3
              style={{
                fontFamily:    "var(--font-body)",
                fontSize:      "var(--text-xs)",
                letterSpacing: "var(--tracking-widest)",
                textTransform: "uppercase",
                color:         "var(--color-gold-500)",
                margin:        "0 0 var(--space-5)",
              }}
            >
              Contact
            </h3>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              <li>
                <address style={{ fontStyle: "normal" }}>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", margin: 0, lineHeight: "var(--leading-relaxed)" }}>
                    24A Main Road<br />
                    Rondebosch, Cape Town 7700
                  </p>
                </address>
              </li>
              <li>
                <a
                  href="tel:+27216851234"
                  style={{
                    fontFamily:  "var(--font-body)",
                    fontSize:    "var(--text-sm)",
                    color:       "var(--color-text-secondary)",
                    textDecoration: "none",
                  }}
                >
                  +27 21 685 1234
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/sultansonmain"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily:  "var(--font-body)",
                    fontSize:    "var(--text-sm)",
                    color:       "var(--color-text-secondary)",
                    textDecoration: "none",
                  }}
                >
                  @sultansonmain
                </a>
              </li>
            </ul>
          </div>
        </div>

        <IslamicDivider />

        {/* Bottom bar */}
        <div
          style={{
            display:        "flex",
            justifyContent: "space-between",
            alignItems:     "center",
            flexWrap:       "wrap",
            gap:            "var(--space-4)",
            paddingTop:     "var(--space-6)",
          }}
        >
          <p
            style={{
              fontFamily:  "var(--font-body)",
              fontSize:    "var(--text-xs)",
              color:       "var(--color-text-secondary)",
              margin:      0,
              letterSpacing: "var(--tracking-wide)",
            }}
          >
            © {new Date().getFullYear()} Sultan&apos;s on Main. All rights reserved.
          </p>
          <p
            style={{
              fontFamily:    "var(--font-body)",
              fontSize:      "var(--text-xs)",
              letterSpacing: "var(--tracking-widest)",
              textTransform: "uppercase",
              color:         "var(--color-text-secondary)",
              margin:        0,
            }}
          >
            100% Halaal — MJC Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
