import Header from "./components/Header";
import Hero from "./components/Hero";
import BehaviorFilter from "./components/BehaviorFilter";
import RitualStory from "./components/RitualStory";
import TreatmentsAccordion from "./components/TreatmentsAccordion";
import BrandStory from "./components/BrandStory";
import WhyChooseUs from "./components/WhyChooseUs";
import TestimonialsMarquee from "./components/TestimonialsMarquee";
import FAQAccordion from "./components/FAQAccordion";
import QuickBookingCard from "./components/QuickBookingCard";
import MainFooter from "./components/MainFooter";
import FloatingSpeedDial from "./components/FloatingSpeedDial";
import WebMcpTools from "./components/WebMcpTools";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      {/* Sticky Navigation Header (transparent over full-bleed Hero on mobile, returns to cream on scroll) */}
      <Header overlayHero />

      {/* Main Landing Page Landmark */}
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        {/* 1. Hero Section: Panoramic presentation */}
        <Hero />

        {/* 2. Ritual Story: 4-Step Canine Training Process with Sticky Scroll & Living Videos */}
        <RitualStory />

        {/* 3. Treatments Accordion: Core Services & Boarding in Expanding Luxury Layout */}
        <TreatmentsAccordion />

        {/* 4. Interactive Behavior Challenge Filter ("איך הכלב מתנהג?") */}
        <BehaviorFilter />

        {/* 5. Brand Story: Saar Biton's Philosophy, Deep Bleed Section & Collage */}
        <BrandStory />

        {/* 6. Why Choose Us: 6 Core Value Proposition Cards */}
        <WhyChooseUs />

        {/* 7. Testimonials Marquee: 3-Column Continuous Vertical Scroll & 5.0 Google Score */}
        <TestimonialsMarquee />

        {/* 8. FAQ Accordion: 8 Core Questions & FAQPage Schema */}
        <FAQAccordion />

        {/* 9. Quick Booking & Contact Card: Split Lead Form, Direct Phone & Waze */}
        <QuickBookingCard />
      </main>

      {/* 10. Deep Espresso Footer */}
      <MainFooter />

      {/* 11. Floating Quick Action Speed Dial */}
      <FloatingSpeedDial />

      {/* 12. WebMCP Agent Tool Registration */}
      <WebMcpTools />
    </div>
  );
}
