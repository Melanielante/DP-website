import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

// Self-hosted by next/font: no requests to Google from visitors' browsers.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute base for link-preview images and canonical URLs (WhatsApp, Facebook, LinkedIn, Google).
  // (No canonical here: set in the root layout it would mark every page as a duplicate of the home page.)
  metadataBase: new URL(site.url),
  title: {
    default: "Desert Pasture | Growing Stronger Communities. Building a Better Tomorrow.",
    template: "%s | Desert Pasture",
  },
  description:
    "Desert Pasture is a Kenyan national NGO working alongside communities across all 47 counties on sustainable food systems, climate action and environmental stewardship, and social action and skills development.",
  applicationName: "Desert Pasture",
  openGraph: {
    type: "website",
    siteName: "Desert Pasture",
    locale: "en_KE",
  },
};

export const viewport: Viewport = {
  themeColor: "#004c48",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-xl bg-white px-4 py-3 font-bold text-teal focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
