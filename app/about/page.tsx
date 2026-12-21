import type { Metadata } from "next";
import Header from "../components/Header";
import BrandStory from "../components/BrandStory";
import WhyChooseUs from "../components/WhyChooseUs";
import QuickBookingCard from "../components/QuickBookingCard";
import MainFooter from "../components/MainFooter";
import FloatingSpeedDial from "../components/FloatingSpeedDial";

export const metadata: Metadata = {
  title: "אודות | סער אילוף כלבים",
  description:
    "הכירו את סער איזנבוים — מאלף כלבים מוסמך בגישה מאוזנת עם 3 שנות ניסיון וליווי של 185+ כלבים במושב מיטב, עפולה, עמק יזרעאל והעמקים.",
  alternates: {
    canonical: "https://saardogtrainer.co.il/about/",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://saardogtrainer.co.il/about/#aboutpage",
    url: "https://saardogtrainer.co.il/about/",
    name: "אודות | סער אילוף כלבים",
    inLanguage: "he",
    mainEntity: {
      "@id": "https://saardogtrainer.co.il/#founder",
    },
    about: {
      "@id": "https://saardogtrainer.co.il/#localbusiness",
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <Header />
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        <BrandStory />
        <WhyChooseUs />
        <QuickBookingCard />
      </main>
      <MainFooter />
      <FloatingSpeedDial />
    </div>
  );
}
