"use client";

import Image from "next/image";
import { 
  UserCheck, 
  Sliders, 
  Compass, 
  Award, 
  ShieldCheck, 
  Video 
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
  description: string;
  imageSrc: string;
}

const ADVANTAGES: AdvantageItem[] = [
  {
    id: "personal-attention",
    icon: UserCheck,
    title: "עבודה ישירה מולי - מתחילת התהליך ועד סופו",
    description:
      "כל אבחון, מפגש ותרגול מבוצעים אישית על ידי, סער. אין העברת כלבים למאלפים מתחילים ואין תחלופת מדריכים.",
    imageSrc: "/images/advantages/personal-attention.webp",
  },
  {
    id: "tailored-plan",
    icon: Sliders,
    title: "התאמה אישית מלאה",
    description:
      "אין שבלונות ואין שחור ולבן. כל תוכנית עבודה נבנית ספציפית לאופי הכלב, לדינמיקה בבית ולמטרות שלכם.",
    imageSrc: "/images/advantages/tailored-plan.webp",
  },
  {
    id: "root-cause",
    icon: Compass,
    title: "מטפלים בשורש הבעיה, לא בסימפטום",
    description:
      "אני לא מחפש \"לכבות שריפות\" נקודתיות. באבחון אני ממפה מה באמת מייצר את ההתנהגות, ובונה פתרון שמחזיק לאורך זמן.",
    imageSrc: "/images/advantages/safe-compound.webp",
  },
  {
    id: "be-an-owner",
    icon: Award,
    title: "מלמד אתכם \"להיות בעלים\"",
    description:
      "המטרה שלי היא לא רק שהכלב יקשיב לי, אלא להעביר אליכם את הכלים, הביטחון והיכולת להוביל אותו לבד בכל סיטואציה.",
    imageSrc: "/images/advantages/small-capacity.webp",
  },
  {
    id: "all-complexities",
    icon: ShieldCheck,
    title: "ניסיון עם כל סוגי הכלבים והמורכבויות",
    description:
      "מגורים וחינוך בסיסי ועד בעיות התנהגות מאתגרות: ריאקטיביות, חרדות, רכושנות, פחדים ותוקפנות.",
    imageSrc: "/images/advantages/ongoing-support.webp",
  },
  {
    id: "ongoing-support",
    icon: Video,
    title: "ליווי צמוד ומענה לשימור התוצאה",
    description:
      "סרטוני תיעוד, משימות ברורות ומענה לשאלות והתלבטויות בוואטסאפ כדי שתדעו לשמר את התוצאה בשגרה.",
    imageSrc: "/images/advantages/daily-video-updates.webp",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28 bg-[var(--color-cream)] border-t border-[var(--color-border-soft)]"
      aria-label="למה לעבוד איתי"
    >
      <div className="snz-container">
        {/* Header */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <div className="mb-3">
            <GoldUnderlineKicker>למה לעבוד איתי?</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-bold text-[#1C1917] tracking-tight mb-4">
            הסיבות שבעלי כלבים בוחרים בי לתהליך
          </h2>
          <p className="text-[15.5px] md:text-[16px] font-normal text-[#4B4640] leading-[1.65]">
            שילוב של ניסיון שטח אמיתי, אבחון מדויק של שורש הבעיה ויחס אישי שמלמד אתכם להוביל את הכלב לבד.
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
                  aria-label={adv.title}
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
                  className="relative rounded-[var(--radius-xl)] overflow-hidden p-5 md:p-7 hover:shadow-2xl focus-visible:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 focus-visible:-translate-y-1.5 group flex flex-col justify-between h-full min-h-[380px] scroll-my-[24vh] border border-[var(--color-border-soft)]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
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
                    <h3 className="serif text-[22px] md:text-2xl font-bold text-[var(--color-cream)] leading-snug tracking-tight mb-2.5 [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
                      {adv.title}
                    </h3>
                    <p className="text-[15.5px] md:text-[15px] text-[var(--color-cream)]/85 font-normal leading-[1.65] [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]">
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
