"use client";

import { useState } from "react";
import Image from "next/image";
import GoldGradientText from "@/components/ui/GoldGradientText";

const MENU_CATEGORIES = [
  {
    id: "starters",
    label: "Starters",
    // PLACEHOLDER — replace with real Sultan's photo
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format&fit=crop",
    items: [
      { name: "Harissa Lamb Kofta",         price: "R145", description: "Spiced minced lamb on rosemary skewers, pomegranate molasses drizzle" },
      { name: "Mezze Platter",              price: "R185", description: "Hummus, baba ganoush, muhammara, warm pita, za'atar oil" },
      { name: "Burrata &amp; Heirloom Tomato", price: "R165", description: "Buffalo mozzarella, basil oil, fleur de sel, aged balsamic" },
      { name: "Lobster Bisque",             price: "R195", description: "Cognac-flamed bisque, cream, rouille crostini" },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    // PLACEHOLDER — replace with real Sultan's photo
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop",
    items: [
      { name: "24h Braised Lamb Shank",      price: "R385", description: "Slow-cooked in aromatic broth, saffron risotto, gremolata" },
      { name: "Cape Malay Curry",            price: "R295", description: "Slow-cooked chicken thighs, aromatic spice blend, roti, fragrant rice" },
      { name: "Grilled Norwegian Salmon",    price: "R345", description: "Za'atar crust, lemon caper beurre blanc, wilted spinach" },
      { name: "Wagyu Rump 300g",             price: "R495", description: "Grain-fed Wagyu, roasted bone marrow butter, truffle jus, chips" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    // PLACEHOLDER — replace with real Sultan's photo
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80&auto=format&fit=crop",
    items: [
      { name: "Malva Pudding",               price: "R95",  description: "Classic South African dessert, warm apricot sauce, Chantilly cream" },
      { name: "Rosewater Panna Cotta",       price: "R105", description: "Delicate rose infusion, pistachios, saffron honey drizzle" },
      { name: "Chocolate Fondant",           price: "R115", description: "70% Valrhona dark chocolate, salted caramel ice cream" },
      { name: "Knafeh",                      price: "R125", description: "Shredded filo, sweet cheese, rose syrup, crushed pistachios" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    // PLACEHOLDER — replace with real Sultan's photo
    image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=800&q=80&auto=format&fit=crop",
    items: [
      { name: "Mocktail of the Season",     price: "R85",  description: "Chef's rotating seasonal creation — non-alcoholic, always inspired" },
      { name: "Fresh Mango Lassi",           price: "R65",  description: "Alphonso mango, cardamom, rose water, creamy yoghurt" },
      { name: "Moroccan Mint Tea",           price: "R45",  description: "Gunpowder green tea, fresh spearmint, served ceremony-style" },
      { name: "Pomegranate Spritz",          price: "R75",  description: "Fresh pomegranate, ginger, citrus, sparkling water" },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState("starters");
  const current = MENU_CATEGORIES.find((c) => c.id === active)!;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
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
          À La Carte
        </p>

        <h2
          id="menu-heading"
          style={{
            fontFamily:   "var(--font-display)",
            fontSize:     "clamp(var(--text-3xl), 5vw, var(--text-5xl))",
            fontWeight:   "var(--font-normal)",
            fontStyle:    "italic",
            lineHeight:   "var(--leading-tight)",
            textAlign:    "center",
            color:        "var(--color-cream)",
            marginBottom: "var(--space-12)",
          }}
        >
          Our <GoldGradientText>Menu</GoldGradientText>
        </h2>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          style={{
            display:        "flex",
            justifyContent: "center",
            gap:            "var(--space-2)",
            flexWrap:       "wrap",
            marginBottom:   "var(--space-12)",
          }}
        >
          {MENU_CATEGORIES.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${id}`}
                id={`tab-${id}`}
                onClick={() => setActive(id)}
                style={{
                  background:    isActive ? "var(--color-gold-500)" : "transparent",
                  color:         isActive ? "var(--color-charcoal)" : "var(--color-cream-muted)",
                  border:        isActive ? "1px solid var(--color-gold-500)" : "1px solid var(--color-border-default)",
                  borderRadius:  "var(--radius-full)",
                  padding:       "var(--space-2) var(--space-6)",
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-sm)",
                  fontWeight:    isActive ? "var(--font-semibold)" : "var(--font-normal)",
                  letterSpacing: "var(--tracking-wider)",
                  cursor:        "pointer",
                  minHeight:     "40px",
                  transition:    "all var(--duration-base) var(--ease-default)",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Menu panel */}
        <div
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          style={{
            display:     "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap:         "var(--space-12)",
            alignItems:  "start",
          }}
        >
          {/* Dish image */}
          <div
            style={{
              position:     "relative",
              borderRadius: "var(--radius-lg)",
              overflow:     "hidden",
              aspectRatio:  "3/2",
              boxShadow:    "var(--shadow-lg)",
              border:       "1px solid var(--color-border-accent)",
            }}
          >
            <Image
              src={current.image}
              alt={`${current.label} at Sultan's on Main`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              style={{ objectFit: "cover", transition: "opacity 0.3s" }}
            />
            <div
              aria-hidden="true"
              style={{
                position:   "absolute",
                inset:      0,
                background: "rgba(12,12,20,0.3)",
              }}
            />
          </div>

          {/* Dish list */}
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0" }}>
            {current.items.map(({ name, price, description }, i) => (
              <li
                key={name}
                style={{
                  display:       "flex",
                  gap:           "var(--space-4)",
                  padding:       "var(--space-5) 0",
                  borderBottom:  i < current.items.length - 1 ? "1px solid var(--color-border-default)" : "none",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display:        "flex",
                      justifyContent: "space-between",
                      alignItems:     "baseline",
                      marginBottom:   "var(--space-2)",
                      gap:            "var(--space-4)",
                    }}
                  >
                    <h3
                      dangerouslySetInnerHTML={{ __html: name }}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize:   "var(--text-lg)",
                        fontWeight: "var(--font-semibold)",
                        color:      "var(--color-cream)",
                        margin:     0,
                        lineHeight: "var(--leading-snug)",
                      }}
                    />
                    <span
                      style={{
                        fontFamily:  "var(--font-body)",
                        fontSize:    "var(--text-base)",
                        fontWeight:  "var(--font-semibold)",
                        color:       "var(--color-gold-500)",
                        flexShrink:  0,
                        whiteSpace:  "nowrap",
                      }}
                    >
                      {price}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize:   "var(--text-sm)",
                      color:      "var(--color-text-secondary)",
                      lineHeight: "var(--leading-relaxed)",
                      margin:     0,
                    }}
                  >
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Full menu note */}
        <p
          style={{
            textAlign:   "center",
            marginTop:   "var(--space-12)",
            fontFamily:  "var(--font-body)",
            fontSize:    "var(--text-sm)",
            color:       "var(--color-text-secondary)",
            lineHeight:  "var(--leading-relaxed)",
          }}
        >
          Full menu available in-restaurant or on request.{" "}
          <a
            href="tel:+27216851234"
            style={{ color: "var(--color-gold-500)", textDecoration: "none" }}
          >
            Call +27 21 685 1234
          </a>{" "}
          for dietary requirements.
        </p>
      </div>
    </section>
  );
}
