"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import GoldGradientText from "@/components/ui/GoldGradientText";

// PLACEHOLDER — replace with real Sultan's photos
const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80&auto=format&fit=crop",
    alt: "Intimate candlelit dining room at Sultan's on Main",
    caption: "The Main Dining Room",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&q=80&auto=format&fit=crop",
    alt: "Premium Halaal mezze spread at Sultan's on Main",
    caption: "Mezze Selection",
  },
  {
    src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1200&q=80&auto=format&fit=crop",
    alt: "Chef's special lamb dish at Sultan's on Main",
    caption: "Chef's Signature Lamb",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80&auto=format&fit=crop",
    alt: "Artisan dessert selection at Sultan's on Main",
    caption: "Artisan Desserts",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=80&auto=format&fit=crop",
    alt: "Elegant private dining area at Sultan's on Main",
    caption: "Private Dining Lounge",
  },
  {
    src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1200&q=80&auto=format&fit=crop",
    alt: "Colourful spice arrangement at Sultan's on Main kitchen",
    caption: "Our Spice Palette",
  },
];

export default function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", dragFree: false },
    [Autoplay({ delay: 4500, stopOnInteraction: true, stopOnMouseEnter: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps]     = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo   = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      style={{
        background: "var(--color-bg-base)",
        padding:    "clamp(var(--space-16), 10vw, var(--space-24)) 0",
        overflow:   "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          maxWidth:    "1200px",
          margin:      "0 auto",
          padding:     "0 var(--space-6)",
          textAlign:   "center",
          marginBottom: "var(--space-12)",
        }}
      >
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
          Step Inside
        </p>
        <h2
          id="gallery-heading"
          style={{
            fontFamily: "var(--font-display)",
            fontSize:   "clamp(var(--text-3xl), 5vw, var(--text-5xl))",
            fontWeight: "var(--font-normal)",
            fontStyle:  "italic",
            lineHeight: "var(--leading-tight)",
            color:      "var(--color-cream)",
            margin:     0,
          }}
        >
          A Taste of the <GoldGradientText>Atmosphere</GoldGradientText>
        </h2>
      </div>

      {/* Carousel */}
      <div
        style={{ position: "relative" }}
        aria-label="Photo gallery carousel"
      >
        <div
          ref={emblaRef}
          style={{ overflow: "hidden", cursor: "grab" }}
        >
          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            {GALLERY_IMAGES.map(({ src, alt, caption }, i) => (
              <div
                key={src}
                style={{
                  flex:         "0 0 min(85vw, 700px)",
                  position:     "relative",
                  borderRadius: "var(--radius-lg)",
                  overflow:     "hidden",
                  aspectRatio:  "16/9",
                  border:       "1px solid var(--color-border-accent)",
                  boxShadow:    i === selectedIndex ? "var(--shadow-gold)" : "var(--shadow-md)",
                  transform:    i === selectedIndex ? "scale(1.01)" : "scale(0.97)",
                  transition:   "transform var(--duration-slow) var(--ease-default), box-shadow var(--duration-slow)",
                }}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="min(85vw, 700px)"
                  style={{ objectFit: "cover" }}
                />
                {/* Dark overlay */}
                <div
                  aria-hidden="true"
                  style={{
                    position:   "absolute",
                    inset:      0,
                    background: "rgba(12,12,20,0.4)",
                  }}
                />
                {/* Caption */}
                <div
                  style={{
                    position:       "absolute",
                    bottom:         0,
                    left:           0,
                    right:          0,
                    padding:        "var(--space-4) var(--space-6)",
                    background:     "linear-gradient(to top, rgba(12,12,20,0.85), transparent)",
                  }}
                >
                  <p
                    style={{
                      fontFamily:    "var(--font-display)",
                      fontStyle:     "italic",
                      fontSize:      "var(--text-lg)",
                      color:         "var(--color-cream)",
                      margin:        0,
                      letterSpacing: "var(--tracking-wide)",
                    }}
                  >
                    {caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prev/Next controls */}
        {(["prev", "next"] as const).map((dir) => (
          <button
            key={dir}
            onClick={dir === "prev" ? scrollPrev : scrollNext}
            aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
            style={{
              position:     "absolute",
              top:          "50%",
              transform:    "translateY(-50%)",
              [dir === "prev" ? "left" : "right"]: "var(--space-4)",
              zIndex:       3,
              background:   "rgba(12,12,20,0.7)",
              border:       "1px solid var(--color-border-accent)",
              borderRadius: "var(--radius-full)",
              width:        "48px",
              height:       "48px",
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
              cursor:       "pointer",
              color:        "var(--color-cream)",
              backdropFilter: "blur(8px)",
              transition:   "background var(--duration-fast), border-color var(--duration-fast)",
              fontSize:     "1.2rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background    = "rgba(201,160,82,0.2)";
              (e.currentTarget as HTMLElement).style.borderColor   = "var(--color-gold-500)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background    = "rgba(12,12,20,0.7)";
              (e.currentTarget as HTMLElement).style.borderColor   = "var(--color-border-accent)";
            }}
          >
            {dir === "prev" ? "←" : "→"}
          </button>
        ))}
      </div>

      {/* Dot indicators */}
      <div
        style={{
          display:        "flex",
          justifyContent: "center",
          gap:            "var(--space-2)",
          marginTop:      "var(--space-6)",
        }}
        role="tablist"
        aria-label="Gallery slide indicators"
      >
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === selectedIndex}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            style={{
              width:        i === selectedIndex ? "24px" : "8px",
              height:       "8px",
              borderRadius: "var(--radius-full)",
              background:   i === selectedIndex ? "var(--color-gold-500)" : "var(--color-border-default)",
              border:       "none",
              cursor:       "pointer",
              padding:      0,
              transition:   "all var(--duration-base) var(--ease-default)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
