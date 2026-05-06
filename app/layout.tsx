import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Prima Pizza | Gourmet Pizza in Colts Neck, NJ",
  description:
    "Prima Pizza — gourmet pizza, pasta, sandwiches & catering in Colts Neck, NJ. 4.7★ on Google. Dine-in, curbside pickup & delivery. Order online or call (732) 943-5315.",
  keywords:
    "pizza Colts Neck NJ, gourmet pizza New Jersey, Italian restaurant Colts Neck, pizza delivery Colts Neck, catering Colts Neck NJ, Prima Pizza",
  openGraph: {
    title: "Prima Pizza | Gourmet Pizza in Colts Neck, NJ",
    description:
      "4.7★ gourmet pizza, pasta & catering. Dine-in, pickup & delivery at 943 RT 34, Colts Neck, NJ.",
    type: "website",
    locale: "en_US",
    siteName: "Prima Pizza",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable}`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
