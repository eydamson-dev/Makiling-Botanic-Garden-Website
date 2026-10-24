import { Inter, Fleur_De_Leah } from "next/font/google";
import "./globals.css";
import "./pages.css";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

// Display face for hero / big headings. ITC Flora is a commercial face; we ship
// the closest free Google-Fonts lookalike for now and can swap the licensed
// files in later without touching the rest of the tokens.
const flora = Fleur_De_Leah({
  subsets: ["latin"],
  weight: "400",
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
    <html lang="en" className={`${inter.variable} ${flora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
