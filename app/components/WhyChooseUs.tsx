"use client";

import Image from "next/image";
import { 
  UserCheck, 
  Home, 
  Trees, 
  Video, 
  Sliders, 
  PhoneCall 
} from "lucide-react";
import {
  GoldUnderlineKicker,
  ScrollReveal,
  Stagger,
  StaggerItem,
} from "./ScrollMotion";

interface AdvantageItem {
  id: string;
  icon: typeof UserCheck;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
}

const ADVANTAGES: AdvantageItem[] = [
  {
    id: "personal-attention",
    icon: UserCheck,
    title: "מנוהל ע״י מאלף מקצועי",
    subtitle: "כל התהליכים מבוצעים אישית ע״י סער איזנבוים",
    description:
      "סער מלווה אתכם ואת הכלב באופן אישי – מאלף מוסמך עם ניסיון עשיר באילוף, חינוך גורים וטיפול בבעיות התנהגות.",
    imageSrc: "/images/advantages/personal-attention.webp",
  },
  {
    id: "safe-compound",
    icon: Home,
    title: "מתחם בטוח, ממוזג ומפוקח",
    subtitle: "תאים מאווררים וחצרות גדולות ומגודרות",
    description:
      "בפנסיון במיטב הכלב נהנה מכלובי אילוף ממוזגים (מרחב מנוחה ולמידה בטוח), מצלמות פיקוח, יציאות מסודרות, זמן מנוחה וסדר יום קבוע.",
    imageSrc: "/images/advantages/safe-compound.webp",
  },
  {
    id: "small-capacity",
    icon: Trees,
    title: "פחות כלבים – יותר תשומת לב",
    subtitle: "אירוח מוקפד במספר כלבים מצומצם",
    description:
      "מספר מצומצם של כלבים בפנסיון כדי להבטיח לכל כלב מעקב צמוד, יחס אישי, השקעה מלאה ופריקת אנרגיה מותאמת.",
    imageSrc: "/images/advantages/small-capacity.webp",
  },
  {
    id: "daily-video-updates",
    icon: Video,
    title: "עדכונים שוטפים בזמן אמת",
    subtitle: "סרטונים, תמונות ודיווחים ישירות אליכם",
    description:
      "אתה שקט גם כשהכלב רחוק – עדכונים יומיים של תהליך העבודה, הפריקה והמנוחה בוואטסאפ.",
    imageSrc: "/images/advantages/daily-video-updates.webp",
  },
  {
    id: "tailored-plan",
    icon: Sliders,
    title: "יחס אישי – אין 'Copy-Paste'",
    subtitle: "כל תוכנית נבנית לאופי הכלב והמשפחה",
    description:
      "התאמה אישית מלאה לכל סוג, גיל ובעיית התנהגות – כולל כלבים מאתגרים (חרדות, תוקפנות, רכושנות, קפיצות).",
    imageSrc: "/images/advantages/tailored-plan.webp",
  },
  {
    id: "ongoing-support",
    icon: PhoneCall,
    title: "לא רק שמירה – גם תהליך וליווי",
    subtitle: "כל השירותים במקום אחד עם ליווי בהמשך",
    description:
      "אפשרות לשלב פנסיון חופשה עם אילוף מקצועי במחיר מוזל, ומענה לשאלות והכוונה גם לאחר סיום התהליך.",
    imageSrc: "/images/advantages/ongoing-support.webp",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28 bg-[var(--color-cream)] border-t border-[var(--color-border-soft)]"
      aria-label="למה לבחור בסער איזנבוים"
    >
      <div className="snz-container">
        {/* Header */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <div className="mb-3">
            <GoldUnderlineKicker>היתרונות שלנו</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-brown-deepest)] mb-4">
            למה הורים לכלבים בוחרים בנו שוב ושוב?
          </h2>
          <p className="text-base md:text-lg text-[var(--color-brown)] font-light leading-relaxed">
            השילוב הייחודי בין מומחיות התנהגותית עמוקה, מרחב כפרי פתוח ויחס אישי בגובה העיניים.
          </p>
        </ScrollReveal>

        {/* 6 Staggered Grid Cards (Exact Spa Stagger system) */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {ADVANTAGES.map((adv) => {
            const Icon = adv.icon;
            return (
              <StaggerItem key={adv.id} className="h-full">
                <article
                  tabIndex={0}
                  role="region"
                  aria-label={`${adv.title} - ${adv.subtitle}`}
                  onFocus={(e) => {
                    const target = e.currentTarget;
                    requestAnimationFrame(() => {
                      target.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                        inline: "nearest",
                      });
                    });
                  }}
                  className="relative rounded-[var(--radius-xl)] overflow-hidden p-7 md:p-8 hover:shadow-2xl focus-visible:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 group flex flex-col justify-between h-full min-h-[380px] scroll-my-[24vh] border border-[var(--color-border-soft)]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                >
                  {/* Background Photo with Cinematic Hover Zoom */}
                  <Image
                    src={adv.imageSrc}
                    alt={adv.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-108 pointer-events-none"
                  />

                  {/* Multi-layered Warm Cinematic Overlay for crisp contrast & legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brown-deepest)]/96 via-[var(--color-brown-deepest)]/82 to-[var(--color-brown-deepest)]/55 transition-opacity duration-300 group-hover:via-[var(--color-brown-deepest)]/76 pointer-events-none" />
                  <div className="absolute inset-0 bg-[var(--color-card-dark)]/25 mix-blend-multiply pointer-events-none" />

                  {/* Top Content */}
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-deep-bg)]/80 backdrop-blur-md text-[var(--color-gold)] border border-[var(--color-gold)]/30 group-hover:bg-[var(--color-gold)] group-hover:text-[var(--color-brown-deepest)] group-focus-visible:bg-[var(--color-gold)] group-focus-visible:text-[var(--color-brown-deepest)] flex items-center justify-center mb-6 transition-all duration-300 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="serif text-xl md:text-2xl font-bold text-[var(--color-cream)] mb-1.5 [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
                      {adv.title}
                    </h3>
                    <div className="text-xs text-[var(--color-gold-soft)] font-medium mb-3 [text-shadow:0_1px_4px_rgba(0,0,0,0.4)]">
                      {adv.subtitle}
                    </div>
                    <p className="text-sm text-[var(--color-cream)]/90 font-light leading-relaxed [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
                      {adv.description}
                    </p>
                  </div>

                  {/* Bottom Bar */}
                  <div className="relative z-10 mt-6 pt-4 border-t border-[var(--color-cream)]/15 flex items-center justify-between">
                    <span className="text-[11px] text-[var(--color-gold-soft)] font-medium tracking-wide">
                      סטנדרט פרימיום
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] shadow-[0_0_8px_var(--color-gold)]" />
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
