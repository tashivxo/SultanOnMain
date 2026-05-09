import { CSSProperties, ElementType, ReactNode } from "react";

interface GoldGradientTextProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

/**
 * GoldGradientText — Reusable text wrapper with gold linear gradient fill.
 * Uses -webkit-background-clip technique for maximum browser support.
 */
export default function GoldGradientText({
  children,
  as: Tag = "span",
  className = "",
  style,
}: GoldGradientTextProps) {
  return (
    <Tag
      className={className}
      style={{
        background: "linear-gradient(135deg, var(--color-gold-300), var(--color-gold-500))",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor:  "transparent",
        backgroundClip:       "text",
        display:              "inline",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
