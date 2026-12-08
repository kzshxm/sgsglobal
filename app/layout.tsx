import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://sgsglobal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shisanya Global Solutions Limited · Integrated Enterprise Development & Advisory",
  description:
    "Shisanya Global Solutions Limited (SGS) delivers integrated enterprise development, strategic advisory, venture studio blueprints and commercial architecture across Kenya, Africa and global markets.",
  icons: { icon: "/assets/SGS-symbol.svg" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "Shisanya Global Solutions Limited",
    title: "Shisanya Global Solutions Limited · Integrated Enterprise Development & Advisory",
    description:
      "Seven integrated commercial divisions spanning Advisory, Operations, Digital, Opportunity Exchange, Venture Studio, Ventures and Global Network.",
    images: [
      {
        url: "/assets/sgs-company-hero.jpg",
        width: 1024,
        height: 537,
        alt: "Shisanya Global Solutions Limited over the Nairobi skyline",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shisanya Global Solutions Limited",
    description:
      "Your Vision. Our Infrastructure. Global Possibilities. Integrated enterprise development across East Africa, Pan-Africa, the African Diaspora, the Caribbean and global markets.",
    images: ["/assets/sgs-company-hero.jpg"],
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Shisanya Global Solutions Limited",
      alternateName: "SGS Global",
      url: siteUrl,
      logo: `${siteUrl}/assets/SGS-symbol.svg`,
      slogan: "Your Vision. Our Infrastructure. Global Possibilities.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      areaServed: ["East Africa", "Pan-Africa", "African Diaspora", "Caribbean", "Global"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Shisanya Global Solutions Limited",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-KE",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
        {children}
      </body>
    </html>
  );
}
