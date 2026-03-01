import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Feast.ph — Where Light Meets Life",
    template: "%s | Feast.ph",
  },
  description:
    "The Feast is a weekly prayer gathering of the Light of Jesus Family, bringing hope, love, and community to Filipinos worldwide.",
  keywords: ["Feast", "Bo Sanchez", "Light of Jesus", "Catholic", "prayer", "community", "Philippines"],
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://feast.ph",
    siteName: "Feast.ph",
    title: "Feast.ph — Where Light Meets Life",
    description: "A weekly gathering of faith, hope, and community for Filipinos worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@thefeastph",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Lora:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
