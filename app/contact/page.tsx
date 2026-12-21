import type { Metadata } from "next";
import Header from "../components/Header";
import QuickBookingCard from "../components/QuickBookingCard";
import MainFooter from "../components/MainFooter";
import FloatingSpeedDial from "../components/FloatingSpeedDial";

export const metadata: Metadata = {
  title: "יצירת קשר | סער אילוף כלבים",
  description:
    "יצירת קשר ותיאום שיחת התאמה קצרה ללא התחייבות עם סער אילוף כלבים. טלפון: 052-8248872, מושב מיטב 202, עמק יזרעאל / גלבוע.",
  alternates: {
    canonical: "https://saardogtrainer.co.il/contact/",
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://saardogtrainer.co.il/contact/#contactpage",
    url: "https://saardogtrainer.co.il/contact/",
    name: "יצירת קשר | סער אילוף כלבים",
    inLanguage: "he",
    mainEntity: {
      "@id": "https://saardogtrainer.co.il/#localbusiness",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Header />
      <main id="main-content" className="flex-1 pt-8 md:pt-12 focus:outline-none" tabIndex={-1}>
        <h1 className="sr-only">יצירת קשר | סער אילוף כלבים</h1>
        <QuickBookingCard />
      </main>
      <MainFooter />
      <FloatingSpeedDial />
    </div>
  );
}
