import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: "Concrete Contractors in Schertz, TX",
  description:
    "Call (726) 268-9261 to connect with trusted local concrete contractors in Schertz, TX for driveways, patios, stamped concrete, slabs, foundations & repairs.",
  keywords: [
    "Concrete Contractor Schertz TX",
    "Concrete Driveways Schertz TX",
    "Concrete Patios Schertz TX",
    "Stamped Concrete Schertz",
    "Concrete Slabs Schertz TX",
    "Commercial Concrete Schertz TX",
    "Crown Concrete Contractor Schertz",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.phoneRaw,
    priceRange: "$$",
    image: `${SITE_CONFIG.domain}/images/hero-concrete.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Schertz",
      addressRegion: "TX",
      postalCode: "78154",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.mapCoordinates.lat,
      longitude: SITE_CONFIG.mapCoordinates.lng,
    },
    hasMap: SITE_CONFIG.mapShareUrl,
    areaServed: [
      "Schertz, TX",
      "Cibolo, TX",
      "Universal City, TX",
      "Selma, TX",
      "Live Oak, TX",
      "New Braunfels, TX",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:00",
        closes: "19:00",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8f7f4] text-slate-900">
        <JsonLd data={localBusinessSchema} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
