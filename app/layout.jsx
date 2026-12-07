import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "./pages.css";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

// ITC Flora (Flora Std). Not licensed for web use; accepted for now, revisit at
// Ship (docs/REDESIGN_PLAN.md). Swap the display face here only.
const flora = localFont({
  src: [
    { path: "./fonts/FloraStd-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/FloraStd-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-flora",
  display: "swap",
});

export const metadata = {
  title: "Makiling Botanic Gardens — Interactive Map",
  description:
    "A multimedia journey through the Makiling Botanic Gardens — walk the paths, meet the plants, and explore the grounds in 3D.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${flora.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
