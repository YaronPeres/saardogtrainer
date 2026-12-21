import type { Metadata } from "next";
import AccessibilityWidget from "./components/AccessibilityWidget";
import "./globals.css";

export const metadata: Metadata = {
  title: "סער אילוף כלבים | אילוף מקצועי ופנסיון בוטיק בעפולה והעמקים",
  description:
    "מאלף כלבים מוסמך במושב מיטב, עפולה, העמקים והצפון. אילוף בבית הלקוח, פנסיון אילוף אצלכם בבית, פנסיון אילוף אינטנסיבי, חינוך גורים, פתרון בעיות התנהגות ופנסיון חופשה. שירות אישי 100%. טלפון: 052-8248872.",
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
    "סער אילוף כלבים",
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
    title: "סער אילוף כלבים | אילוף מקצועי ופנסיון בוטיק בעפולה והעמקים",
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
    title: "סער אילוף כלבים | אילוף מקצועי ופנסיון בוטיק בעפולה והעמקים",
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
  const structuredDataGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://saardogtrainer.co.il/#localbusiness",
        name: "סער אילוף כלבים",
        alternateName: "Saar Dog Trainer",
        image: "https://saardogtrainer.co.il/logo.webp",
        url: "https://saardogtrainer.co.il/",
        telephone: "+972-52-824-8872",
        email: "saardogtrainer@gmail.com",
        priceRange: "₪₪",
        founder: { "@id": "https://saardogtrainer.co.il/#founder" },
        address: {
          "@type": "PostalAddress",
          streetAddress: "מושב מיטב 202",
          addressLocality: "מיטב",
          addressRegion: "צפון",
          postalCode: "19245",
          addressCountry: "IL",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 32.54689,
          longitude: 35.302699,
        },
        areaServed: [
          { "@type": "City", name: "עפולה" },
          { "@type": "AdministrativeArea", name: "עמק יזרעאל" },
          { "@type": "AdministrativeArea", name: "מועצה אזורית גלבוע" },
          { "@type": "Place", name: "מושב מיטב" },
          { "@type": "City", name: "מגדל העמק" },
          { "@type": "City", name: "בית שאן" },
          { "@type": "City", name: "יקנעם" },
          { "@type": "City", name: "טבעון" },
          { "@type": "AdministrativeArea", name: "מחוז הצפון" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "שירותי אילוף כלבים ופנסיון בוטיק",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: { "@id": "https://saardogtrainer.co.il/#service-home" },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@id": "https://saardogtrainer.co.il/#service-in-home-board",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@id": "https://saardogtrainer.co.il/#service-board-train",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@id": "https://saardogtrainer.co.il/#service-boarding",
              },
            },
          ],
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "20:30",
          },
        ],
        sameAs: [
          "https://www.instagram.com/saardogtrainer",
          "https://www.tiktok.com/@saardogtrainer",
          "https://www.facebook.com/share/1Pzq6jpuTH",
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "52",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://saardogtrainer.co.il/#website",
        url: "https://saardogtrainer.co.il/",
        name: "סער אילוף כלבים | Saar Dog Trainer",
        inLanguage: "he",
        publisher: { "@id": "https://saardogtrainer.co.il/#localbusiness" },
      },
      {
        "@type": "Person",
        "@id": "https://saardogtrainer.co.il/#founder",
        name: "סער איזנבוים",
        jobTitle: "מאלף כלבים מוסמך בגישה מאוזנת",
        url: "https://saardogtrainer.co.il/about/",
        worksFor: { "@id": "https://saardogtrainer.co.il/#localbusiness" },
      },
      {
        "@type": "Service",
        "@id": "https://saardogtrainer.co.il/#service-home",
        name: "אילוף ביתי (תהליך יד ביד)",
        description:
          "מפגשים שבועיים אצלכם בבית ובסביבת הטיולים הקבועה שלכם, בהם אני מנחה ומדייק ואתם מתרגלים ביום-יום.",
        provider: { "@id": "https://saardogtrainer.co.il/#localbusiness" },
        areaServed: "עפולה, עמק יזרעאל והעמקים",
      },
      {
        "@type": "Service",
        "@id": "https://saardogtrainer.co.il/#service-in-home-board",
        name: "פנסיון אילוף אצלכם בבית",
        description:
          "תהליך אינטנסיבי שבו אני מגיע ועובד ישירות עם הכלב - בלי להוציא אותו מהסביבה הטבעית.",
        provider: { "@id": "https://saardogtrainer.co.il/#localbusiness" },
        areaServed: "עפולה, עמק יזרעאל והעמקים",
      },
      {
        "@type": "Service",
        "@id": "https://saardogtrainer.co.il/#service-board-train",
        name: "אילוף בפנסיון (אצלי במושב מיטב)",
        description:
          "תוכנית עבודה יומיומית, ממוקדת ואינטנסיבית של כ-4 שבועות בממוצע במתחם הפנסיון במושב מיטב.",
        provider: { "@id": "https://saardogtrainer.co.il/#localbusiness" },
        areaServed: "ישראל (מושב מיטב, הצפון והמרכז בתיאום)",
      },
      {
        "@type": "Service",
        "@id": "https://saardogtrainer.co.il/#service-boarding",
        name: "פנסיון בוטיק לחופשה",
        description:
          "פנסיון ביתי עם מספר כלבים מצומצם, תיחום והפרדה מלאה, פיקוח במצלמות, תאים ממוזגים וחצר גדולה ומגודרת.",
        provider: { "@id": "https://saardogtrainer.co.il/#localbusiness" },
        areaServed: "מושב מיטב, עפולה, עמק יזרעאל והצפון",
      },
      {
        "@type": "HowTo",
        "@id": "https://saardogtrainer.co.il/#process",
        name: "תהליך 4 השלבים לרוגע ולתקשורת בריאה",
        description:
          "אני לא מלמד רק פקודות יבשות. אני בונה עבורכם שפה משותפת, מסגרת ברורה ומערכת יחסים של אמון, הובלה וביטחון ביניכם לבין הכלב.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "אבחון והיכרות מעמיקה",
            text: "כל תהליך מתחיל בפגישת אבחון מקיפה בסביבה הטבעית של הכלב למיפוי מקור הבעיה.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "בניית תוכנית עבודה מותאמת אישית",
            text: "בניית תוכנית אישית המותאמת לאופי הכלב ולאורח החיים שלכם - ללא Copy-Paste.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "אימון מעשי, פריקת אנרגיה וליווי שוטף",
            text: "תרגול מעשי בשטח או במתחם הפנסיון במושב מיטב עם תיעוד ועדכונים שוטפים בוואטסאפ.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "הטמעה, ליווי ביתי ושקט ארוך טווח",
            text: "מפגש סיכום, העברת הכלים למשפחה וליווי לשימור התוצאה בשגרה.",
          },
        ],
      },
    ],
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
        <link
          rel="alternate"
          type="text/markdown"
          href="/index.md"
          title="Markdown version"
        />
        <link
          rel="describedby"
          type="text/plain"
          href="/llms.txt"
          title="LLMs Guide"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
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
