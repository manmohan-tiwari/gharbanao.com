import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GharBanao — Build, Furnish & Finish with One Point of Contact",
  description: "Unified Indian home construction, civil structure, modular interiors, false ceilings, custom fabrication, and central cooling coordinated under a single milestone proposal.",
  keywords: "construction in indore, home builder bhopal, modular kitchen jaipur, interior designer pune, civil structure delhi ncr, turnkey house construction",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#FF441B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FF441B'><polygon points='12 2 2 8.5 2 21 22 21 22 8.5 12 2'/></svg>" />
      </head>
      <body className="antialiased bg-slate-50 text-slate-900 selection:bg-orange-100 selection:text-orange-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
