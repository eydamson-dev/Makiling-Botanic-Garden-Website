import { Inter } from "next/font/google";
import "./globals.css";
import "./pages.css";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Makiling Botanic Gardens — Interactive Map",
  description:
    "A multimedia journey through the Makiling Botanic Gardens — walk the paths, meet the plants, and explore the grounds in 3D.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
