import type { Metadata } from "next";
import { DM_Sans, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/config/company";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://practicepvtltd.com";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${COMPANY.fullName} — Diversified Conglomerate`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [
    COMPANY.name,
    "Agriculture",
    "Construction",
    "Dairy Farm",
    "Tour Travel",
    "IT Services",
    "Logistics",
    "Real Estate",
    "Import Export",
    "Education",
    "Conglomerate",
    "India",
    "Himachal Pradesh",
  ],
  authors: [{ name: COMPANY.fullName }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: COMPANY.fullName,
    title: `${COMPANY.fullName} — Diversified Conglomerate`,
    description: COMPANY.description,
  },
  alternates: {
    canonical: "/",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: COMPANY.fullName,
  alternateName: COMPANY.name,
  url: siteUrl,
  email: COMPANY.contact.email,
  telephone: COMPANY.contact.phone,
  description: COMPANY.description,
  foundingDate: COMPANY.founded,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: COMPANY.contact.addressIndia,
      addressRegion: "Himachal Pradesh",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: COMPANY.contact.address,
      addressRegion: "Ontario",
      addressCountry: "CA",
    },
  ],
  sameAs: [
    COMPANY.social.instagram,
    COMPANY.social.linkedin,
    COMPANY.social.facebook,
  ],
  areaServed: ["India", "Canada"],
  makesOffer: [
    "Agriculture",
    "Construction",
    "Dairy Farm",
    "Tourism",
    "Education",
    "IT Services",
    "Logistics",
    "Real Estate",
    "Import/Export",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} ${inter.variable}`}>
      <body className="font-body antialiased min-h-screen bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
