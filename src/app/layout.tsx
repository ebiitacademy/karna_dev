import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Analytics } from "@vercel/analytics/next";
export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.developer.name}`,
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: siteConfig.developer.name, url: siteConfig.seo.siteUrl }],
  creator: siteConfig.developer.name,
  publisher: siteConfig.developer.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: `${siteConfig.developer.name} | Developer Portfolio`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: ["/opengraph-image"],
    creator: "@devportfolio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-placeholder",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.seo.siteUrl}/#person`,
        name: siteConfig.developer.name,
        jobTitle: siteConfig.developer.title,
        url: siteConfig.seo.siteUrl,
        description: siteConfig.developer.heroDescription,
        sameAs: [
          siteConfig.developer.socials.github,
          siteConfig.developer.socials.linkedin,
          siteConfig.developer.socials.twitter,
        ],
        knowsAbout: [
          "Web Development",
          "Mobile App Development",
          "Search Engine Optimization (SEO)",
          "Website Maintenance Services",
          "Full-Stack Development",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "REST APIs",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.seo.siteUrl}/#organization`,
        name: `${siteConfig.developer.name} - Freelance Web & Mobile App Developer`,
        description: siteConfig.seo.description,
        url: siteConfig.seo.siteUrl,
        priceRange: "₹2,500 - ₹75,000",
        currenciesAccepted: "INR, USD",
        paymentAccepted: "Bank Transfer, UPI, Credit Card, PayPal",
        areaServed: [
          {
            "@type": "Country",
            name: "India",
          },
          {
            "@type": "AdministrativeArea",
            name: "Worldwide Remote",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Development & SEO Services",
          itemListElement: siteConfig.services.map((service, index) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.fullDesc,
            },
            position: index + 1,
          })),
        },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 min-h-screen selection:bg-blue-500/20 selection:text-slate-900">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
