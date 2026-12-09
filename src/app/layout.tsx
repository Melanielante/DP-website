import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import RevealObserver from "@/components/motion/RevealObserver";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Desert Pasture | Empowering Communities. Transforming Lives.",
    template: "%s | Desert Pasture",
  },
  description:
    "Desert Pasture is a Kenyan national NGO working across all 47 counties on sustainable food systems, climate action and environmental stewardship, and social action and skills development.",
  applicationName: "Desert Pasture",
  openGraph: {
    type: "website",
    siteName: "Desert Pasture",
    locale: "en_KE",
  },
};

export const viewport: Viewport = {
  themeColor: "#056060",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-pill bg-teal px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
