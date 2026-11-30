import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TURQUOISE — Everyday style, thoughtfully chosen",
  description: "Shop shoes, Chelsea boots, denim and everyday essentials from Turquoise Bangladesh. Nationwide delivery and easy 7-day exchange.",
  openGraph: {
    title: "TURQUOISE — Everyday style, thoughtfully chosen",
    description: "Everyday style, thoughtfully chosen. Shop Turquoise Bangladesh's current edit.",
    url: "https://yourturquoise.vercel.app",
    siteName: "TURQUOISE Bangladesh",
    locale: "en_BD",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400;1,600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
