import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { publicConfig } from "@/lib/config";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: `${publicConfig.shopName} | ${publicConfig.tagline}`,
  description: `Handcrafted Teak and Indian Sal wood furniture from ${publicConfig.shopName}. ${publicConfig.experienceYears}+ years of trusted craftsmanship.`,
  icons: {
    icon: "/logo.jpg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
