import type { Metadata } from "next";
import AccessibilityWidget from "./components/AccessibilityWidget";
import "./globals.css";

export const metadata: Metadata = {
  title: "סער מאלף כלבים | אילוף מקצועי ופנסיון בוטיק בעפולה והעמקים",
  description:
    "מאלף כלבים מוסמך במושב מיטב, עפולה, העמקים והצפון. אילוף בבית הלקוח, פנסיון אילוף אינטנסיבי, חינוך גורים, פתרון בעיות התנהגות ופנסיון חופשה. שירות אישי 100%. טלפון: 052-824-8872.",
  keywords: [
    "מאלף כלבים בעפולה",
    "מאלף כלבים בעמקים",
    "אילוף כלבים בצפון",
    "פנסיון לכלבים בעפולה",
    "פנסיון כלבים עפולה",
    "פנסיון לכלבים עפולה",
    "פנסיון אילוף כלבים בצפון",
    "פנסיון אילוף",
    "אילוף כלבים בצפון מחירים",
    "פנסיון כלבים עמק יזרעאל",
    "פנסיון כלבים במיטב",
    "חינוך גורים",
    "פתרון בעיות התנהגות לכלבים",
    "סער איזנבוים",
    "סער מאלף כלבים",
    "dog training near me",
    "dog boarding afula",
  ],
  authors: [{ name: "סער איזנבוים" }],
  creator: "סער איזנבוים",
  metadataBase: new URL("https://saardogtrainer.co.il"),
  alternates: {
    canonical: "https://saardogtrainer.co.il/",
  },
  openGraph: {
    title: "סער מאלף כלבים | אילוף מקצועי ופנסיון בוטיק בעפולה והעמקים",
    description:
      "מאלף כלבים מוסמך במושב מיטב, עפולה והעמקים. אילוף בבית הלקוח, פנסיון אילוף, חינוך גורים ופנסיון חופשה.",
    url: "https://saardogtrainer.co.il/",
    siteName: "סער אילוף כלבים",
    locale: "he_IL",
    type: "website",
    images: [
      {
        url: "/logo.webp",
        width: 512,
        height: 512,
        alt: "סער אילוף כלבים - לוגו",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "סער מאלף כלבים | אילוף מקצועי ופנסיון בוטיק בעפולה והעמקים",
    description:
      "מאלף כלבים מוסמך במושב מיטב, עפולה והעמקים. אילוף בבית הלקוח, פנסיון אילוף, חינוך גורים ופנסיון חופשה.",
    images: ["/logo.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://saardogtrainer.co.il/#localbusiness",
    "name": "סער אילוף כלבים",
    "alternateName": "Saar Dog Trainer",
    "image": "https://saardogtrainer.co.il/logo.webp",
    "url": "https://saardogtrainer.co.il/",
    "telephone": "+972-52-824-8872",
    "priceRange": "₪₪",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "מושב מיטב 202",
      "addressLocality": "מיטב",
      "addressRegion": "צפון",
      "postalCode": "19245",
      "addressCountry": "IL",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.54689,
      "longitude": 35.302699,
    },
    "areaServed": [
      { "@type": "City", "name": "עפולה" },
      { "@type": "AdministrativeArea", "name": "עמק יזרעאל" },
      { "@type": "AdministrativeArea", "name": "מועצה אזורית גלבוע" },
      { "@type": "Place", "name": "מושב מיטב" },
      { "@type": "City", "name": "מגדל העמק" },
      { "@type": "City", "name": "בית שאן" },
      { "@type": "AdministrativeArea", "name": "מחוז הצפון" },
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי אילוף כלבים ופנסיון בוטיק",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "אילוף כלבים אישי בבית הלקוח",
            "description":
              "אילוף בסביבה הטבעית של הכלב והמשפחה בעפולה, העמקים והצפון.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "פנסיון אילוף אינטנסיבי (Board and Train)",
            "description":
              "תוכנית עבודה מקיפה של כ-4 שבועות במושב מיטב כולל סדר יום מלא והטמעה בבית.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "פנסיון בוטיק ממוזג לכלבים",
            "description":
              "פנסיון כלבים בוטיקי בעפולה ועמק יזרעאל, תאים ממוזגים, חצרות מרווחות ועדכונים יומיים.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "חינוך גורים ופתרון בעיות התנהגות",
            "description":
              "הרגלי צרכים, מניעת נשכנות, משיכות ברצועה, פחדים, רכושנות וריאקטיביות.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "הכנה ללידה והתאמת כלב למשפחה",
            "description":
              "הכנת הכלב לקראת תינוק חדש וייעוץ מקצועי לפני אימוץ כלב למשפחה.",
          },
        },
      ],
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        "opens": "09:00",
        "closes": "20:30",
      },
    ],
    "sameAs": [
      "https://www.instagram.com/saardogtrainer",
      "https://www.tiktok.com/@saardogtrainer",
      "https://www.facebook.com/share/1Pzq6jpuTH",
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "52",
    },
  };

  return (
    <html lang="he" dir="rtl" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;600;700&family=Heebo:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body
        className="min-h-screen bg-[var(--color-cream)] text-[var(--color-deep)] antialiased selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]"
        suppressHydrationWarning
      >
        {/* Skip to Content for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[1000] focus:px-5 focus:py-3 focus:bg-[var(--color-brown-deepest)] focus:text-[var(--color-cream)] focus:rounded-full focus:shadow-2xl focus:outline-none focus:ring-4 focus:ring-[var(--color-gold)] font-medium text-sm transition-all"
        >
          דלג לתוכן הראשי
        </a>
        {children}
        {/* Universal Israeli Accessibility Menu & Widget (IS 5568 / WCAG 2.1 AA) */}
        <AccessibilityWidget />
      </body>
    </html>
  );
}
