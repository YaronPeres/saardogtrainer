"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GoldUnderlineKicker, ScrollReveal } from "./ScrollMotion";

interface FAQItem {
  id: string;
  question: string;
  answers: string[];
}

const FAQ_LIST: FAQItem[] = [
  {
    id: "faq-1",
    question: "איך מתחילים תהליך אילוף?",
    answers: [
      "מתחילים בשיחה טלפונית קצרה לתיאום ציפיות ובדיקת התאמה.",
      "לאחר מכן אני מגיע לפגישת אבחון מקיפה בביתכם (בתשלום, שעה-שעה וחצי), מגדירים מטרות ובונים תוכנית אישית. יוצאים עם משימות כבר מהמפגש הראשון וסיכום כתוב + וידאו.",
    ],
  },
  {
    id: "faq-2",
    question: "כמה זמן לוקח האילוף?",
    answers: [
      "אילוף בפנסיון: כ־4 שבועות בממוצע, בהתאם לכלב ולמטרות.",
      "אילוף בבית: משמעת בסיסית חודש-חודשיים; בעיות מורכבות יותר כמה חודשים. ההתקדמות תלויה בתרגול היומי שלכם.",
    ],
  },
  {
    id: "faq-3",
    question: "איך אני פותר בעיות התנהגות?",
    answers: [
      "אני לא מחפש \"לכבות שריפות\" נקודתיות. בדרך כלל בעלי כלבים מגיעים עם הסימפטום שמפריע להם ביום-יום, אבל המטרה שלי היא לפתור את שורש הבעיה שמייצרת אותו.",
      "באבחון אני ממפה מה עומד מאחורי ההתנהגות (התנהלות הבעלים, אופי הכלב, התנהגות נרכשת או גנטיקה), בונה תוכנית עבודה אישית וניהול סביבה, ומלווה אתכם בתרגול מעשי עד ליציבות בשטח.",
    ],
  },
  {
    id: "faq-4",
    question: "מה נדרש מכם כבעלים?",
    answers: [
      "תרגול יומיומי בהתאם להנחיות שאני נותן, עקביות בבית ובטיולים, ושכל בני הבית יפעלו באותה צורה.",
      "חשוב להבין שהתוצאות בסוף תלויות בכם וביישום שלכם בשגרה - אני שם כדי ללוות, להכווין ולדייק אתכם בכל שלב.",
    ],
  },
  {
    id: "faq-5",
    question: "מה כולל פנסיון חופשה ואילוף?",
    answers: [
      "חצר גדולה ומגודרת, תיחום והפרדה מלאה בין כלבים, מנוחה בכלובי אילוף ממוזגים (מרחב מנוחה ולמידה בטוח), מצלמות פיקוח, יציאות מסודרות, טיולים ומשחק.",
      "במסלול אילוף בפנסיון: תוכנית אילוף יומית, עדכון יומי ותיעוד, שני מפגשים אצלי, מפגש סיכום בבית והמשך ליווי לשימור התוצאות.",
    ],
  },
  {
    id: "faq-6",
    question: "מה הם תנאי הקבלה?",
    answers: [
      "חובה חיסונים עדכניים לכלב לפני כניסה לאילוף או לפנסיון. מבצעים אבחון ואפיון כדי להתאים מסלול בטוח ומדויק.",
    ],
  },
  {
    id: "faq-7",
    question: "באיזה אזור אני עובד?",
    answers: [
      "אני מגיע לבית הלקוח בגלבוע, עפולה, עמק יזרעאל, מגידו, בית שאן, יקנעם וטבעון.",
      "לפנסיון חופשה ואילוף במושב מיטב מגיעים אליי גם מחיפה ומהמרכז בתיאום מראש.",
    ],
  },
  {
    id: "faq-8",
    question: "כמה עולה אילוף כלבים או פנסיון אילוף בצפון?",
    answers: [
      "העלות מותאמת באופן אישי לפי המסלול המתאים לכם ולכלב. פגישת אבחון ראשונית היא בתשלום (שעה-שעה וחצי), שלאחריה ניתנת הצעת מחיר ממוקדת לתהליך כולו.",
      "בפנסיון נגבית מקדמה של 15% להבטחת המקום, ותנאי התשלום גמישים ונוחים.",
    ],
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
        text: item.answers.join(" "),
      },
    })),
  };

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-[var(--color-cream)] border-t border-[var(--color-border-soft)]"
      aria-label="שאלות נפוצות ותשובות"
    >
      {/* FAQPage JSON-LD Script (SSR) */}
      <script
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
          <p className="text-base md:text-lg text-[var(--color-brown)] font-normal leading-[1.75]">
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
                  <span className="serif text-lg font-bold text-[var(--color-brown-deepest)] leading-snug">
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
                    className="px-5 pb-6 pt-3.5 md:px-6 md:pb-6 space-y-3 text-base text-[var(--color-deep)] font-normal leading-[1.75] border-t border-[var(--color-border-soft)]/60 animate-fadeIn"
                  >
                    {item.answers.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Contact Help */}
        <div className="mt-12 text-center">
          <p className="text-[15px] text-[var(--color-brown)] font-normal mb-3">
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

