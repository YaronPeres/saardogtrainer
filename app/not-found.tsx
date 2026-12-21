import type { Metadata } from "next";
import Link from "next/link";
import { Dog, Home, ArrowLeft, Phone, MessageCircle, HelpCircle } from "lucide-react";
import Header from "./components/Header";
import QuickBookingCard from "./components/QuickBookingCard";
import MainFooter from "./components/MainFooter";
import FloatingSpeedDial from "./components/FloatingSpeedDial";

export const metadata: Metadata = {
  title: "העמוד לא נמצא (404) | סער אילוף כלבים",
  description:
    "העמוד שחיפשת לא נמצא. חזרו לדף הבית של סער אילוף כלבים ופנסיון בוטיק במושב מיטב, עפולה והעמקים.",
};

const WHATSAPP_URL =
  "https://wa.me/972528248872?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%A1%D7%A2%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A2%D7%96%D7%A8%D7%94";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      {/* Sticky Navigation Header */}
      <Header />

      {/* Main Content */}
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-16 md:pb-24 px-4 sm:px-6" aria-label="שגיאה 404 - העמוד לא נמצא">
          <div className="snz-container max-w-3xl mx-auto">
            <div className="card relative overflow-hidden p-8 sm:p-12 md:p-16 text-center">
              {/* Subtle luxury ambient glow */}
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[var(--color-gold)]/10 blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[var(--color-brown)]/10 blur-3xl pointer-events-none"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Icon Medallion */}
                <div className="w-20 h-20 rounded-full bg-[var(--color-warm)] border border-[var(--color-gold)]/50 text-[var(--color-brown)] flex items-center justify-center mb-6 shadow-sm">
                  <Dog className="w-10 h-10" strokeWidth={1.5} aria-hidden="true" />
                </div>

                {/* Kicker */}
                <div className="caption text-[var(--color-gold)] mb-2">
                  שגיאה 404 · העמוד הלך לרחרח במקום אחר
                </div>

                {/* Large 404 Display */}
                <div
                  className="serif tnum text-[68px] sm:text-[92px] leading-none font-bold text-[var(--color-gold)]/90 mb-3 select-none"
                  aria-hidden="true"
                >
                  404
                </div>

                {/* Headline */}
                <h1 className="serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--color-brown-deepest)] leading-tight mb-4 [text-wrap:balance]">
                  נראה שהעמוד שחיפשת ברח מהרצועה...
                </h1>

                {/* Description */}
                <p className="text-sm sm:text-base md:text-lg text-[var(--color-brown)] font-light leading-relaxed max-w-xl mb-8 [text-wrap:pretty]">
                  הכתובת שהוזנה אינה קיימת או שהעמוד עבר למקום חדש. בואו נחזיר אתכם
                  למסלול הנכון — חזרה לדף הבית, למסלולי האילוף והפנסיון או לשיחה ישירה
                  עם סער.
                </p>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3.5 w-full mb-8">
                  <Link href="/" className="btn btn-primary text-sm md:text-base !py-3 !px-7">
                    <Home className="w-4 h-4" aria-hidden="true" />
                    <span>חזרה לדף הבית</span>
                  </Link>
                  <Link
                    href="/#services"
                    className="btn btn-outline text-sm md:text-base !py-3 !px-6"
                  >
                    <span>מסלולי אילוף ופנסיון</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Quick Utility Links */}
                <div className="pt-6 border-t border-[var(--color-border-soft)] w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--color-brown-deepest)] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25d366]" aria-hidden="true" />
                    <span>וואטסאפ ישיר</span>
                  </a>
                  <a
                    href="tel:0528248872"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--color-brown-deepest)] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[var(--color-gold)]" aria-hidden="true" />
                    <span dir="ltr" className="tnum">052-8248872</span>
                  </a>
                  <Link
                    href="/#faq"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--color-brown-deepest)] transition-colors"
                  >
                    <HelpCircle className="w-4 h-4 text-[var(--color-gold)]" aria-hidden="true" />
                    <span>שאלות נפוצות</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Booking Overlap Card (matches Footer spacing seamlessly) */}
        <QuickBookingCard />
      </main>

      {/* Deep Espresso Footer */}
      <MainFooter />

      {/* Floating Speed Dial */}
      <FloatingSpeedDial />
    </div>
  );
}
