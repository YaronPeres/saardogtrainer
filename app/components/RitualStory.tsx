"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Sparkles, Compass, HeartHandshake, ShieldCheck } from "lucide-react";
import { GoldUnderlineKicker, ScrollReveal } from "./ScrollMotion";

interface StepItem {
  id: string;
  stepNum: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  videoSrc: string;
  posterSrc: string;
  imageAlt: string;
  tagText: string;
  icon: typeof Compass;
}

const RITUAL_STEPS: StepItem[] = [
  {
    id: "step-1",
    stepNum: "01",
    label: "שלב ראשון",
    title: "אבחון והיכרות מעמיקה",
    subtitle: "הקשבה לפני פעולה",
    description:
      "כל תהליך מתחיל בפגישת אבחון מקיפה בסביבה הטבעית של הכלב או במתחם שלנו. אנחנו ממפים את הטריגרים, בוחנים את שפת הגוף, ומבינים את הדינמיקה המדויקת של המשפחה.",
    highlights: [
      "מיפוי דפוסי התנהגות וטריגרים יומיומיים",
      "הבנת צרכי הגזע והאנרגיה הייחודית של הכלב",
      "הגדרת מטרות מציאותיות וברורות לתהליך",
    ],
    imageSrc: "/images/processvids/1_poster.webp",
    videoSrc: "/images/processvids/1.mp4",
    posterSrc: "/images/processvids/1_poster.webp",
    imageAlt: "אבחון והיכרות מעמיקה עם הכלב בחצר כפרית שלווה",
    tagText: "שלב 01 · אבחון אישי",
    icon: Compass,
  },
  {
    id: "step-2",
    stepNum: "02",
    label: "שלב שני",
    title: "בניית תוכנית עבודה מותאמת אישית",
    subtitle: "אין Copy-Paste",
    description:
      "אין שני כלבים זהים ואין שתי משפחות זהות. אנחנו בונים תוכנית אישית המותאמת לאורח החיים שלכם – באילוף ביתי של מפגשים שבועיים או במסלול אילוף בפנסיון.",
    highlights: [
      "עבודה בגישה מאוזנת המותאמת לאופי הכלב",
      "משימות ברורות, סדר יום וסיכום כתוב + וידאו",
      "בניית תקשורת ברורה, גבולות וביטחון",
    ],
    imageSrc: "/images/processvids/2_poster.webp",
    videoSrc: "/images/processvids/2.mp4",
    posterSrc: "/images/processvids/2_poster.webp",
    imageAlt: "בניית תוכנית עבודה מותאמת אישית וכלב רגוע ליד מחברת העבודה",
    tagText: "שלב 02 · התאמה ייחודית",
    icon: Sparkles,
  },
  {
    id: "step-3",
    stepNum: "03",
    label: "שלב שלישי",
    title: "אימון מעשי, פריקת אנרגיה וליווי שוטף",
    subtitle: "תרגול מעשי בשטח ובסביבה הטבעית",
    description:
      "אימון מעשי במתחם המאובזר במושב מיטב (חצרות מגודרות ומרחב בטוח) או בסביבת המגורים שלכם. הכלב לומד גבולות בריאים, פוקוס, משמעת ורוגע לצד פריקת אנרגיה מבוקרת.",
    highlights: [
      "תרגול מול גירויים אמיתיים עד ליציבות בשטח",
      "סרטוני תיעוד ועדכונים שוטפים בוואטסאפ",
      "ליווי והדרכה מעשית 1-על-1",
    ],
    imageSrc: "/images/processvids/3_poster.webp",
    videoSrc: "/images/processvids/3.mp4",
    posterSrc: "/images/processvids/3_poster.webp",
    imageAlt: "אימון מעשי, סימון משמעת רגוע וישיבה ממוקדת של הכלב",
    tagText: "שלב 03 · אימון מעשי",
    icon: HeartHandshake,
  },
  {
    id: "step-4",
    stepNum: "04",
    label: "שלב רביעי",
    title: "הטמעה, ליווי ביתי ושקט ארוך טווח",
    subtitle: "העברת המושכות לידיים שלכם",
    description:
      "ההצלחה האמיתית נמדדת בשקט שלכם בבית. אנחנו מעבירים לכם את הכלים והביטחון להמשיך להנהיג את הכלב בקלות, ונשארים זמינים לכל שאלה או התלבטות גם חודשים לאחר מכן.",
    highlights: [
      "מפגש סיכום ותרגול מקיף של בני הבית עם הכלב",
      "ארגז כלים לתחזוקה שוטפת במצבים משתנים",
      "זמינות ישירה בוואטסאפ לליווי והתייעצות עתידית",
    ],
    imageSrc: "/images/processvids/4_poster.webp",
    videoSrc: "/images/processvids/4.mp4",
    posterSrc: "/images/processvids/4_poster.webp",
    imageAlt: "ביטחון ושקט לכל החיים – קשר הדוק ורגוע בשקיעה מול הים",
    tagText: "שלב 04 · ליווי לטווח ארוך",
    icon: ShieldCheck,
  },
];

export default function RitualStory() {
  const [activeStep, setActiveStep] = useState(0);
  const chaptersRef = useRef<(HTMLElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleStepFocus = (idx: number, el: HTMLElement | null) => {
    setActiveStep(idx);
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });
    });
  };

  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if (activeStep === idx) {
        if (videoEl.paused) {
          const playPromise = videoEl.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              // Autoplay policy or low power mode fallback - image remains crystal clear
            });
          }
        }
      } else {
        if (!videoEl.paused) {
          videoEl.pause();
        }
      }
    });
  }, [activeStep]);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const targetThreshold =
        window.innerWidth < 769 ? windowHeight * 0.62 : windowHeight * 0.5;

      let closestIdx = -1;
      let minDistance = Infinity;

      chaptersRef.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetThreshold && rect.bottom >= targetThreshold) {
          closestIdx = index;
          minDistance = 0;
        } else if (minDistance > 0) {
          const center = rect.top + rect.height / 2;
          const dist = Math.abs(targetThreshold - center);
          if (dist < minDistance) {
            minDistance = dist;
            closestIdx = index;
          }
        }
      });

      if (closestIdx !== -1) {
        setActiveStep(closestIdx);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("touchmove", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver for native off-main-thread detection on mobile
    const observers: IntersectionObserver[] = [];
    if (typeof IntersectionObserver !== "undefined") {
      chaptersRef.current.forEach((el, index) => {
        if (!el) return;
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                setActiveStep(index);
              }
            }
          },
          {
            rootMargin:
              window.innerWidth < 769
                ? "-30% 0px -40% 0px"
                : "-30% 0px -45% 0px",
            threshold: 0.1,
          }
        );
        observer.observe(el);
        observers.push(observer);
      });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchmove", handleScroll);
      document.removeEventListener("scroll", handleScroll);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section
      id="process"
      className="relative py-20 md:py-28 bg-[var(--color-cream)] border-t border-[var(--color-border-soft)]"
      aria-label="תהליך העבודה שלנו"
    >
      <div className="snz-container">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <div className="mb-3">
            <GoldUnderlineKicker>מתודולוגיית הטיפול</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-brown-deepest)] mb-4">
            תהליך 4 השלבים לרוגע ולתקשורת בריאה
          </h2>
          <p className="text-base md:text-lg text-[var(--color-brown)] font-light leading-relaxed">
            אנחנו לא מלמדים רק פקודות יבשות. אנחנו יוצרים שפה משותפת ומערכת יחסים של אמון, 
            הבנה וביטחון ביניכם לבין הכלב שלכם.
          </p>
        </ScrollReveal>

        {/* Story Grid: Desktop 2 cols (Sticky Visual + Scrolling Text) */}
        <div className="snz-story-grid">
          {/* Media Track (Sticky on Desktop) */}
          <div className="snz-story-media">
            <div className="snz-story-media-inner">
              {RITUAL_STEPS.map((step, idx) => (
                <div
                  key={step.id}
                  className={`snz-story-img ${activeStep === idx ? "is-active" : ""}`}
                  aria-hidden={activeStep !== idx}
                >
                  {/* High quality preloaded poster image rendered for instant visual feedback on every step */}
                  <Image
                    src={step.posterSrc || step.imageSrc}
                    alt={step.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover pointer-events-none"
                    priority={idx <= 1}
                  />
                  {/* Living ambient video layer */}
                  {step.videoSrc && (
                    <video
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={step.videoSrc}
                      poster={step.posterSrc}
                      autoPlay={idx === 0}
                      muted
                      loop
                      playsInline
                      preload={idx <= 1 ? "auto" : "metadata"}
                      aria-label={step.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                  )}
                </div>
              ))}
              <div className="snz-story-shade" />
              <div className="snz-story-tag">
                <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
                <span className="font-medium text-xs md:text-sm">
                  {RITUAL_STEPS[activeStep].tagText}
                </span>
              </div>
            </div>
          </div>

          {/* Chapters Column */}
          <div className="snz-story-text">
            {RITUAL_STEPS.map((step, idx) => {
              const IconComp = step.icon;
              const isActive = activeStep === idx;

              return (
                <article
                  key={step.id}
                  id={step.id}
                  ref={(el) => {
                    chaptersRef.current[idx] = el;
                  }}
                  tabIndex={0}
                  role="region"
                  aria-label={`${step.label}: ${step.title}`}
                  onFocus={() => {
                    handleStepFocus(idx, chaptersRef.current[idx]);
                  }}
                  onClick={() => {
                    handleStepFocus(idx, chaptersRef.current[idx]);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleStepFocus(idx, chaptersRef.current[idx]);
                    }
                  }}
                  className={`snz-chapter scroll-my-[30vh] p-4 sm:p-6 -mx-2 sm:-mx-6 rounded-3xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-cream)] ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  {/* Step Chip */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="tnum text-3xl md:text-4xl font-serif font-bold text-[var(--color-gold)]">
                      {step.stepNum}
                    </span>
                    <span className="h-px w-8 bg-[var(--color-border-medium)]" />
                    <span className="caption text-[var(--color-brown)]">{step.label}</span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="serif text-2xl md:text-3xl font-bold text-[var(--color-brown-deepest)] mb-2">
                    {step.title}
                  </h3>
                  <div className="text-sm font-medium text-[var(--color-gold)] mb-4 flex items-center gap-1.5">
                    <IconComp className="w-4 h-4" />
                    <span>{step.subtitle}</span>
                  </div>

                  {/* Description */}
                  <p className="text-base text-[var(--color-deep)] leading-relaxed mb-6 font-light">
                    {step.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="bg-white/70 backdrop-blur-xs rounded-2xl p-5 border border-[var(--color-border-soft)] space-y-2.5">
                    {step.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-brown)] mt-1 shrink-0" />
                        <span className="text-xs md:text-sm text-[var(--color-deep)] leading-snug">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* CTA Bar below story */}
        <div className="mt-16 text-center">
          <a
            href={`https://wa.me/972528248872?text=${encodeURIComponent(
              "היי סער, אשמח להתייעץ לגבי תהליך אילוף לכלב שלי"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary text-sm md:text-base px-8 py-3.5 shadow-md"
          >
            <span>רוצים לבדוק התאמה לתהליך? דברו איתי</span>
          </a>
        </div>
      </div>
    </section>
  );
}

