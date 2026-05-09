import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav/Nav";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sultan's on Main — Halaal Fine Dining | Rondebosch, Cape Town",
  description:
    "Experience the pinnacle of Halaal fine dining at Sultan's on Main. Premium dark luxury restaurant on 24A Main Road, Rondebosch, Cape Town. Weekend buffet from R550. Reserve your table today.",
  keywords: "halaal restaurant cape town, rondebosch halal dining, sultan's on main, fine dining halal, weekend buffet cape town",
  openGraph: {
    title: "Sultan's on Main — Halaal Fine Dining",
    description: "Elegance & Abundance. Premium Halaal fine dining in Rondebosch, Cape Town.",
    type: "website",
    locale: "en_ZA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ebGaramond.variable} ${inter.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Nav />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
