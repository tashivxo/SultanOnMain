"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import GoldGradientText from "@/components/ui/GoldGradientText";

/* ── Validation schema ── */
const bookingSchema = z.object({
  name:      z.string().min(2, "Please enter your full name"),
  date:      z.string().min(1, "Please choose a date"),
  time:      z.string().min(1, "Please choose a time"),
  partySize: z.string().min(1, "Please select a party size"),
  phone:     z.string().optional(),
  notes:     z.string().max(300, "Notes must be under 300 characters").optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

/* ── WhatsApp URL builder ── */
function buildWhatsAppUrl(data: BookingFormData): string {
  const lines = [
    `*New Reservation Request — Sultan's on Main*`,
    ``,
    `👤 *Name:* ${data.name}`,
    `📅 *Date:* ${data.date}`,
    `🕐 *Time:* ${data.time}`,
    `👥 *Party Size:* ${data.partySize} ${Number(data.partySize) === 1 ? "guest" : "guests"}`,
    ...(data.phone ? [`📞 *Phone:* ${data.phone}`] : []),
    ...(data.notes ? [`📝 *Notes:* ${data.notes}`] : []),
    ``,
    `Please confirm my reservation. Thank you!`,
  ];
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/27216851234?text=${text}`;
}

/* ── Time slots ── */
const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00",
];

const PARTY_SIZES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

/* ── Min date helper: today ── */
function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

/* ── Input style factory ── */
function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    width:         "100%",
    background:    "var(--input-bg)",
    border:        hasError ? "1px solid #b45b5b" : "var(--input-border)",
    borderRadius:  "var(--input-radius)",
    color:         "var(--input-text)",
    fontFamily:    "var(--font-body)",
    fontSize:      "var(--text-sm)",
    padding:       "0.75rem 1rem",
    minHeight:     "48px",
    outline:       "none",
    boxSizing:     "border-box",
    transition:    "border var(--duration-fast)",
    appearance:    "none",
    WebkitAppearance: "none",
  };
}

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({ resolver: zodResolver(bookingSchema) });

  const onSubmit = (data: BookingFormData) => {
    const url = buildWhatsAppUrl(data);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      style={{
        background: "var(--color-bg-elevated)",
        padding:    "clamp(var(--space-16), 10vw, var(--space-24)) 0",
      }}
    >
      <div
        style={{
          maxWidth: "640px",
          margin:   "0 auto",
          padding:  "0 var(--space-6)",
        }}
      >
        {/* Header */}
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
          Via WhatsApp
        </p>

        <h2
          id="booking-heading"
          style={{
            fontFamily:   "var(--font-display)",
            fontSize:     "clamp(var(--text-3xl), 5vw, var(--text-5xl))",
            fontWeight:   "var(--font-normal)",
            fontStyle:    "italic",
            lineHeight:   "var(--leading-tight)",
            textAlign:    "center",
            color:        "var(--color-cream)",
            marginBottom: "var(--space-4)",
          }}
        >
          Reserve a <GoldGradientText>Table</GoldGradientText>
        </h2>

        <p
          style={{
            textAlign:    "center",
            fontFamily:   "var(--font-body)",
            fontSize:     "var(--text-sm)",
            color:        "var(--color-text-secondary)",
            lineHeight:   "var(--leading-relaxed)",
            marginBottom: "var(--space-12)",
          }}
        >
          Complete the form below. We&apos;ll open WhatsApp with your details pre-filled — just send the message and we&apos;ll confirm promptly.
        </p>

        {submitted ? (
          /* ── Success state ── */
          <div
            role="status"
            aria-live="polite"
            style={{
              background:   "var(--card-bg)",
              border:       "var(--card-border)",
              borderRadius: "var(--card-radius)",
              padding:      "var(--space-12) var(--space-8)",
              textAlign:    "center",
              boxShadow:    "var(--shadow-gold)",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                fontSize:     "3rem",
                marginBottom: "var(--space-4)",
              }}
            >
              ✓
            </div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize:   "var(--text-2xl)",
                fontStyle:  "italic",
                color:      "var(--color-gold-500)",
                marginBottom: "var(--space-4)",
              }}
            >
              WhatsApp Opened!
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize:   "var(--text-base)",
                color:      "var(--color-text-secondary)",
                lineHeight: "var(--leading-relaxed)",
                marginBottom: "var(--space-6)",
              }}
            >
              Your reservation details have been pre-filled. Please send the WhatsApp message and we&apos;ll confirm your table within 30 minutes.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              style={{
                background:    "transparent",
                color:         "var(--color-gold-500)",
                border:        "1px solid var(--color-gold-700)",
                borderRadius:  "var(--btn-radius)",
                padding:       "var(--space-3) var(--space-6)",
                fontFamily:    "var(--font-body)",
                fontSize:      "var(--text-sm)",
                cursor:        "pointer",
                letterSpacing: "var(--tracking-wide)",
              }}
            >
              Make Another Reservation
            </button>
          </div>
        ) : (
          /* ── Form ── */
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            style={{
              background:   "var(--card-bg)",
              border:       "var(--card-border)",
              borderRadius: "var(--card-radius)",
              padding:      "var(--space-8)",
              boxShadow:    "var(--card-shadow)",
              display:      "flex",
              flexDirection:"column",
              gap:          "var(--space-6)",
            }}
          >
            {/* Name */}
            <div>
              <label
                htmlFor="booking-name"
                style={{
                  display:       "block",
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-wider)",
                  textTransform: "uppercase",
                  color:         "var(--color-cream-muted)",
                  marginBottom:  "var(--space-2)",
                }}
              >
                Full Name <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>*</span>
              </label>
              <input
                id="booking-name"
                type="text"
                autoComplete="name"
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                placeholder="Your full name"
                style={inputStyle(!!errors.name)}
                onFocus={(e) => { (e.target as HTMLInputElement).style.border = "var(--input-border-focus)"; }}
                {...register("name")}
              />
              {errors.name && (
                <p id="name-error" role="alert" style={{ color: "#e07b7b", fontSize: "var(--text-xs)", marginTop: "var(--space-1)", fontFamily: "var(--font-body)" }}>
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Date + Time — side by side on wide screens */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap:     "var(--space-4)",
              }}
            >
              {/* Date */}
              <div>
                <label
                  htmlFor="booking-date"
                  style={{
                    display:       "block",
                    fontFamily:    "var(--font-body)",
                    fontSize:      "var(--text-xs)",
                    letterSpacing: "var(--tracking-wider)",
                    textTransform: "uppercase",
                    color:         "var(--color-cream-muted)",
                    marginBottom:  "var(--space-2)",
                  }}
                >
                  Date <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>*</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={getTodayString()}
                  aria-required="true"
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "date-error" : undefined}
                  style={{ ...inputStyle(!!errors.date), colorScheme: "dark" }}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.border = "var(--input-border-focus)"; }}
                  {...register("date")}
                />
                {errors.date && (
                  <p id="date-error" role="alert" style={{ color: "#e07b7b", fontSize: "var(--text-xs)", marginTop: "var(--space-1)", fontFamily: "var(--font-body)" }}>
                    {errors.date.message}
                  </p>
                )}
              </div>

              {/* Time */}
              <div>
                <label
                  htmlFor="booking-time"
                  style={{
                    display:       "block",
                    fontFamily:    "var(--font-body)",
                    fontSize:      "var(--text-xs)",
                    letterSpacing: "var(--tracking-wider)",
                    textTransform: "uppercase",
                    color:         "var(--color-cream-muted)",
                    marginBottom:  "var(--space-2)",
                  }}
                >
                  Time <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>*</span>
                </label>
                <select
                  id="booking-time"
                  aria-required="true"
                  aria-invalid={!!errors.time}
                  aria-describedby={errors.time ? "time-error" : undefined}
                  style={{ ...inputStyle(!!errors.time), cursor: "pointer" }}
                  onFocus={(e) => { (e.target as HTMLSelectElement).style.border = "var(--input-border-focus)"; }}
                  {...register("time")}
                >
                  <option value="">Select time</option>
                  <optgroup label="Lunch">
                    {TIME_SLOTS.filter(t => t < "17:00").map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Dinner">
                    {TIME_SLOTS.filter(t => t >= "17:00").map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </optgroup>
                </select>
                {errors.time && (
                  <p id="time-error" role="alert" style={{ color: "#e07b7b", fontSize: "var(--text-xs)", marginTop: "var(--space-1)", fontFamily: "var(--font-body)" }}>
                    {errors.time.message}
                  </p>
                )}
              </div>
            </div>

            {/* Party size */}
            <div>
              <label
                htmlFor="booking-party"
                style={{
                  display:       "block",
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-wider)",
                  textTransform: "uppercase",
                  color:         "var(--color-cream-muted)",
                  marginBottom:  "var(--space-2)",
                }}
              >
                Party Size <span aria-hidden="true" style={{ color: "var(--color-gold-500)" }}>*</span>
              </label>
              <select
                id="booking-party"
                aria-required="true"
                aria-invalid={!!errors.partySize}
                aria-describedby={errors.partySize ? "party-error" : undefined}
                style={{ ...inputStyle(!!errors.partySize), cursor: "pointer" }}
                onFocus={(e) => { (e.target as HTMLSelectElement).style.border = "var(--input-border-focus)"; }}
                {...register("partySize")}
              >
                <option value="">Number of guests</option>
                {PARTY_SIZES.map(n => (
                  <option key={n} value={n}>{n} {n === "1" ? "guest" : n === "10+" ? "or more" : "guests"}</option>
                ))}
              </select>
              {errors.partySize && (
                <p id="party-error" role="alert" style={{ color: "#e07b7b", fontSize: "var(--text-xs)", marginTop: "var(--space-1)", fontFamily: "var(--font-body)" }}>
                  {errors.partySize.message}
                </p>
              )}
            </div>

            {/* Phone (optional) */}
            <div>
              <label
                htmlFor="booking-phone"
                style={{
                  display:       "block",
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-wider)",
                  textTransform: "uppercase",
                  color:         "var(--color-cream-muted)",
                  marginBottom:  "var(--space-2)",
                }}
              >
                Phone Number <span style={{ color: "var(--color-text-secondary)", fontWeight: "normal", textTransform: "none" }}>(optional)</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+27 ..."
                style={inputStyle(false)}
                onFocus={(e) => { (e.target as HTMLInputElement).style.border = "var(--input-border-focus)"; }}
                {...register("phone")}
              />
            </div>

            {/* Notes */}
            <div>
              <label
                htmlFor="booking-notes"
                style={{
                  display:       "block",
                  fontFamily:    "var(--font-body)",
                  fontSize:      "var(--text-xs)",
                  letterSpacing: "var(--tracking-wider)",
                  textTransform: "uppercase",
                  color:         "var(--color-cream-muted)",
                  marginBottom:  "var(--space-2)",
                }}
              >
                Special Requests <span style={{ color: "var(--color-text-secondary)", fontWeight: "normal", textTransform: "none" }}>(optional)</span>
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                maxLength={300}
                aria-invalid={!!errors.notes}
                aria-describedby={errors.notes ? "notes-error" : undefined}
                placeholder="Dietary requirements, celebrations, high chairs..."
                style={{
                  ...inputStyle(!!errors.notes),
                  height:    "auto",
                  minHeight: "96px",
                  resize:    "vertical",
                }}
                onFocus={(e) => { (e.target as HTMLTextAreaElement).style.border = "var(--input-border-focus)"; }}
                {...register("notes")}
              />
              {errors.notes && (
                <p id="notes-error" role="alert" style={{ color: "#e07b7b", fontSize: "var(--text-xs)", marginTop: "var(--space-1)", fontFamily: "var(--font-body)" }}>
                  {errors.notes.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              style={{
                background:    "var(--btn-primary-bg)",
                color:         "var(--btn-primary-text)",
                border:        "none",
                borderRadius:  "var(--btn-radius)",
                padding:       "1rem 2rem",
                fontFamily:    "var(--font-body)",
                fontSize:      "var(--text-base)",
                fontWeight:    "var(--font-semibold)",
                letterSpacing: "var(--tracking-wide)",
                cursor:        isSubmitting ? "not-allowed" : "pointer",
                width:         "100%",
                minHeight:     "56px",
                display:       "flex",
                alignItems:    "center",
                justifyContent:"center",
                gap:           "var(--space-3)",
                transition:    "background var(--duration-fast), transform var(--duration-fast) var(--ease-spring)",
                boxShadow:     "var(--shadow-gold)",
                opacity:       isSubmitting ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  (e.currentTarget as HTMLElement).style.background = "var(--btn-primary-hover)";
                  (e.currentTarget as HTMLElement).style.transform  = "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--btn-primary-bg)";
                (e.currentTarget as HTMLElement).style.transform  = "translateY(0)";
              }}
            >
              {/* WhatsApp icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Reserve via WhatsApp
            </button>

            <p
              style={{
                textAlign:  "center",
                fontFamily: "var(--font-body)",
                fontSize:   "var(--text-xs)",
                color:      "var(--color-text-secondary)",
                lineHeight: "var(--leading-relaxed)",
                margin:     0,
              }}
            >
              Or call us directly:{" "}
              <a
                href="tel:+27216851234"
                style={{ color: "var(--color-gold-500)", textDecoration: "none" }}
              >
                +27 21 685 1234
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
