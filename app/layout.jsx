import "./globals.css";

export const metadata = {
  title: "Makiling Botanic Garden — Interactive Map",
  description: "Interactive 3D map of Makiling Botanic Garden.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
