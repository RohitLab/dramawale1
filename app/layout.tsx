import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const BASE_URL = "https://www.dramawale.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "The Dramawale Centre For Performing Arts and Culture | Theatre & Acting, Nashik",
    template: "%s | Dramawale",
  },
  description:
    "The Dramawale Centre For Performing Arts and Culture, Nashik: acting courses, theatre workshops, school drama productions and storytelling programmes. Founded by RG Urvaraj Gaikwad.",
  keywords: [
    "dramawale",
    "drama wale",
    "Dramawale",
    "drama education India",
    "theatre training Nashik",
    "school drama programs",
    "acting courses India",
    "drama teacher certification",
    "practical acting training",
    "performing arts school",
    "Certified Drama Educator",
    "Nukkad Natak competition",
    "drama academy Maharashtra",
    "theatre for schools",
    "KATHARANG fellowship",
    "drama scripts for students",
    "drama education platform",
    "best drama school India",
    "dramawale.com",
    "The Dramawale Centre For Performing Arts and Culture",
    "Dramawale Centre Nashik",
  ],
  authors: [{ name: "Dramawale", url: BASE_URL }],
  creator: "Dramawale",
  publisher: "Dramawale",
  category: "Education",
  // Icons are served via file conventions: app/favicon.ico, app/icon.png, app/apple-icon.png
  openGraph: {
    title: "The Dramawale Centre For Performing Arts and Culture",
    description:
      "The Dramawale Centre For Performing Arts and Culture, Nashik: acting courses, theatre workshops, school drama productions and storytelling programmes. Founded by RG Urvaraj Gaikwad.",
    url: BASE_URL,
    siteName: "Dramawale",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "The Dramawale Centre For Performing Arts and Culture — logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Dramawale Centre For Performing Arts and Culture",
    description:
      "Theatre, acting and storytelling in Nashik — practical training, workshops and live stage productions.",
    site: "@dramawale",
    creator: "@dramawale",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        alt: "The Dramawale Centre For Performing Arts and Culture — logo",
      },
    ],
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
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: "e9a72512cbf43af9",
  },
};

// Organisation JSON-LD structured data for AI & search engines
const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Dramawale Centre For Performing Arts and Culture",
  alternateName: ["The Dramawale", "Dramawale", "dramawale", "drama wale", "The Dramawale Centre"],
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  image: `${BASE_URL}/og-image.jpg`,
  description:
    "The Dramawale Centre For Performing Arts and Culture, Nashik: acting courses, theatre workshops, school drama productions and storytelling programmes. Founded by RG Urvaraj Gaikwad.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nashik",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-96075-71366",
    contactType: "customer service",
    email: "hello@dramawale.com",
    availableLanguage: ["English", "Hindi", "Marathi"],
  },
  sameAs: [
    "https://www.instagram.com/dramawale",
    "https://www.youtube.com/@dramawale",
    "https://www.facebook.com/dramawale",
  ],
  founder: {
    "@type": "Person",
    "@id": "https://www.dramawale.com/founder#person",
    name: "RG Urvaraj Gaikwad",
    url: "https://www.dramawale.com/founder",
  },
  foundingDate: "2026",
  areaServed: "India",
  knowsAbout: [
    "Drama Education",
    "Theatre Training",
    "Performing Arts",
    "Stage Production",
    "Practical Theatre Training",
    "School Drama Programs",
    "Acting Certification",
  ],
};

// Website JSON-LD with Sitelinks Searchbox hint
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Dramawale",
  url: BASE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/scripts-hub?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        {/* Google Fonts preconnect — reduces font render-blocking */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        {/* Geographic meta tags */}
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Nashik, Maharashtra, India" />
        {/* Language */}
        <meta httpEquiv="content-language" content="en-IN" />
      </head>
      <body className="antialiased bg-[#FBF6EE] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
