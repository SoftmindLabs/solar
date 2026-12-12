import type { Metadata } from "next";
import { DM_Sans, Kalam } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const kalam = Kalam({ variable: "--font-kalam", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: `${site.brand} — Solar energy for your home`,
  description: "Solar designed, installed and monitored for you. See your savings and get a free quote.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${kalam.variable} antialiased`}>
      <head>
        {/* Clash Grotesk (free, Fontshare) — headline font from the reference design */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@600,700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
