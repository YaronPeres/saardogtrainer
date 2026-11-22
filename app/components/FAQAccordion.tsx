"use client";

import { useState } from "react";
import Script from "next/script";
import { ChevronDown } from "lucide-react";
import { GoldUnderlineKicker, ScrollReveal } from "./ScrollMotion";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_LIST: FAQItem[] = [
  {
    id: "faq-1",
    question: "איך מתחילים תהליך אילוף?",
    answer:
      "מגיע לאבחון, מגדירים מטרות ובונים תוכנית אישית. יוצאים עם משימות כבר מהמפגש הראשון וסיכום כתוב + וידאו. קובעים לוחות זמנים קצרים לעדכונים ולתרגולים.",
  },
  {
    id: "faq-2",
    question: "כמה זמן לוקח האילוף?",
    answer:
      "אילוף בפנסיון: כ־4 שבועות בממוצע, בהתאם לכלב ולמטרות. אילוף בבית: משמעת בסיסית חודש–חודשיים; בעיות מורכבות יותר כמה חודשים. ההתקדמות תלויה בתרגול היומי שלכם.",
  },
  {
    id: "faq-3",
    question: "איך אני פותר בעיות התנהגות?",
    answer:
      "אבחון שורש הבעיה, תוכנית עבודה אישית וניהול סביבה. תרגול מעשי עם הכלב והדרכה לכם עד יציבות בשטח. עובד בגישה מאוזנת; זה מסלול נפרד מאילוף מתקדם.",
  },
  {
    id: "faq-4",
    question: "מה נדרש מכם כבעלים?",
    answer:
      "תרגול יומי של 15–20 דקות, עקביות בבית ובטיולים, ושכל בני הבית יפעלו אותו דבר. אני מספק משימות ברורות וסרטוני הדגמה.",
  },
  {
    id: "faq-5",
    question: "מה כולל פנסיון חופשה ואילוף?",
    answer:
      "חצר מגודרת, מנוחה בכלובי אילוף ממוזגים (כלוב אילוף = מרחב מנוחה ולמידה בטוח), מצלמות פיקוח, יציאות מסודרות ומשחק. תוכנית אילוף יומית, עדכון יומי ותיעוד. שני מפגשים אצלנו ומפגש סיכום בבית.",
  },
  {
    id: "faq-6",
    question: "מה הם תנאי הקבלה?",
    answer:
      "חובה חיסונים עדכניים לכלב לפני כניסה לאילוף או לפנסיון. מבצעים אבחון ואפיון כדי להתאים מסלול בטוח ומדויק.",
  },
  {
    id: "faq-7",
    question: "באיזה אזור אני עובד?",
    answer:
      "אני מגיע לבית הלקוח בגלבוע, עפולה, עמק יזרעאל, מגידו ובית שאן. לפנסיון חופשה ואילוף מגיעים אליי גם מחיפה ומהמרכז בתיאום. הפנסיון נמצא במושב מיטב.",
  },
  {
    id: "faq-8",
    question: "כמה עולה אילוף כלבים או פנסיון אילוף בצפון?",
    answer:
      "העלות מותאמת באופן אישי לפי המסלול המתאים לכם ולכלב: אילוף בבית הלקוח, חינוך גורים, פנסיון בוטיק יומי או פנסיון אילוף אינטנסיבי (Board & Train). הצעת המחיר ניתנת לאחר שיחת אבחון ראשונית ללא התחייבות, כדי לבנות תוכנית ממוקדת שתשיג תוצאה יציבה בלי שיעורים מיותרים. בפנסיון נגבית מקדמה של 15% להבטחת המקום, ותנאי התשלום גמישים ונוחים.",
  },
];

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Structured Data Schema for FAQPage
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_LIST.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-[var(--color-cream)] border-t border-[var(--color-border-soft)]"
      aria-label="שאלות נפוצות ותשובות"
    >
      {/* FAQPage JSON-LD Script */}
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="snz-container">
        {/* Section Heading */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <div className="mb-3">
            <GoldUnderlineKicker>מידע וייעוץ מקצועי</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-brown-deepest)] mb-4">
            שאלות נפוצות ותשובות
          </h2>
          <p className="text-base md:text-lg text-[var(--color-brown)] font-light leading-relaxed">
            כל מה שחשוב לדעת לפני שמתחילים תהליך אילוף או שוהים בפנסיון הבוטיק.
          </p>
        </ScrollReveal>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto space-y-3.5">
          {FAQ_LIST.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? "bg-white border-[var(--color-border-medium)] shadow-md"
                    : "bg-white/60 hover:bg-white border-[var(--color-border-soft)]"
                }`}
              >
                <button
                  id={`faq-btn-${item.id}`}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="w-full text-right p-5 md:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)] focus-visible:ring-inset rounded-2xl"
                >
                  <span className="serif text-base md:text-lg font-bold text-[var(--color-brown-deepest)]">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "bg-[var(--color-brown)] text-white rotate-180"
                        : "bg-[var(--color-warm)] text-[var(--color-brown)]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="px-5 pb-6 md:px-6 md:pb-6 pt-1 text-sm md:text-base text-[var(--color-deep)] font-light leading-relaxed border-t border-[var(--color-border-soft)]/60 animate-fadeIn"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Contact Help */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[var(--color-brown)] mb-3">
            לא מצאתם תשובה לשאלה שלכם?
          </p>
          <a
            href="https://wa.me/972528248872?text=%D7%94%D7%99%D7%99%20%D7%A1%D7%A2%D7%A8%2C%20%D7%99%D7%A9%20%D7%9C%D7%99%20%D7%A9%D7%90%D7%9C%D7%94%20%D7%A0%D7%95%D7%A1%D7%A4%D7%AA%20%D7%A9%D7%9C%D7%90%20%D7%9E%D7%95%D7%A4%D7%99%D7%A2%D7%94%20%D7%91%D7%90%D7%AA%D7%A8"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-xs md:text-sm px-6 py-2.5 inline-flex items-center gap-2"
          >
            <span>שאלו את סער ישירות בוואטסאפ</span>
          </a>
        </div>
      </div>
    </section>
  );
}

