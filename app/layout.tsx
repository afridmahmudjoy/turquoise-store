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
  return <html lang="en"><body>{children}</body></html>;
}
