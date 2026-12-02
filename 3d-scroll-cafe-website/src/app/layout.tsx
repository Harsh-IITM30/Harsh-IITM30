import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const display = Inter_Tight({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "BURGER THEORY — Not just a burger.",
  description:
    "Burger Theory is a burger-speciality café. Brioche toasted to order, beef ground in-house, cheddar melted over open flame. Crafted fresh. Stacked bold. Served hot.",
  keywords: ["burger café", "gourmet burgers", "smash burger", "Burger Theory", "double cheeseburger"],
  openGraph: {
    title: "BURGER THEORY — Not just a burger.",
    description: "It's a whole different craving. Crafted fresh. Stacked bold. Served hot.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#090909" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Burger Theory",
  servesCuisine: "Burgers",
  priceRange: "$$",
  openingHours: ["Mo-Th 11:00-23:00", "Fr-Sa 11:00-01:00", "Su 12:00-22:00"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
