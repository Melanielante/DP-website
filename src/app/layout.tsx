import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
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
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
