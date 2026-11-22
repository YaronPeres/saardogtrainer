"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Home,
  GraduationCap,
  Hotel,
  HeartHandshake,
  Baby,
  Check,
  ArrowLeft,
} from "lucide-react";
import {
  GoldUnderlineKicker,
  ScrollReveal,
  Stagger,
  StaggerItem,
} from "./ScrollMotion";

interface TreatmentItem {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  imageSrc: string;
  imagePosition: string;
  ctaText: string;
  whatsappMessage: string;
  icon: typeof Home;
}

const CARD_GRADIENTS = [
  "linear-gradient(180deg, rgba(40,25,15,0.48) 0%, rgba(40,25,15,0.88) 100%)",
  "linear-gradient(180deg, rgba(60,40,23,0.45) 0%, rgba(40,25,15,0.88) 100%)",
  "linear-gradient(180deg, rgba(92,58,33,0.48) 0%, rgba(40,25,15,0.88) 100%)",
  "linear-gradient(180deg, rgba(40,25,15,0.52) 0%, rgba(60,40,23,0.88) 100%)",
];

const TREATMENTS: TreatmentItem[] = [
  {
    id: "home-training",
    badge: "תקשורת, גבולות ותוצאות אמיתיות",
    title: "אילוף ביתי",
    tagline: "בסביבה האמיתית של הכלב",
    description:
      "האילוף מתבצע אצלך בבית ובשכונה. בונים סדר יום ברור, תקשורת נכונה והרגלים שמחזיקים לאורך זמן – בתהליך דינמי של מספר מפגשים שבועיים בהתאמה אישית.",
    bullets: [
      "בסביבה האמיתית של הכלב והמשפחה",
      "סדר יום ברור, גבולות ותקשורת נכונה",
      "כלים מדויקים לתרגול יומי קצר (15–20 דק׳)",
    ],
    imageSrc: "/images/services/home-training.webp",
    imagePosition: "object-center",
    ctaText: "קבעו אבחון בבית",
    whatsappMessage: "היי סער, אשמח לקבוע אבחון ולקבל פרטים על אילוף ביתי",
    icon: Home,
  },
  {
    id: "board-train",
    badge: "פתרון אינטנסיבי וממוקד",
    title: "אילוף בפנסיון",
    tagline: "כ-4 שבועות בממוצע בהתאם לכלב",
    description:
      "פנסיון אילוף כלבים בצפון המשלב תוכנית אינטנסיבית במתחם מקצועי, ממוזג ומפוקח במושב מיטב (עפולה והעמקים). מתאים לבעלים שאין להם זמן יומיומי לאימון ורוצים תוצאה מוכחת ויציבה.",
    bullets: [
      "תוכנית אילוף יומית עם תיעוד ועדכון יומי",
      "שני מפגשים אצלנו ומפגש סיכום בבית",
      "ליווי ותמיכה גם לאחר סיום התהליך",
    ],
    imageSrc: "/images/services/board-train.webp",
    imagePosition: "object-[58%_center]",
    ctaText: "לפרטים על אילוף בפנסיון",
    whatsappMessage: "היי סער, מתעניין לגבי מסלול אילוף בפנסיון לכלב שלי",
    icon: GraduationCap,
  },
  {
    id: "boutique-boarding",
    badge: "חופשה בראש שקט",
    title: "פנסיון בוטיק לחופשה",
    tagline: "פנסיון כלבים בעפולה ועמק יזרעאל – ממוזג ומפוקח",
    description:
      "פנסיון כלבים בוטיקי בעפולה, עמק יזרעאל והצפון. שהות בטוחה, רגועה ומפוקחת במצלמות עם מספר כלבים מצומצם במושב מיטב. חצרות גדולות ומגודרות, תאים ממוזגים, משחקים ופריקת אנרגיה יומיומית.",
    bullets: [
      "פחות כלבים – יותר תשומת לב ויחס אישי",
      "תיעוד שוטף עם תמונות וסרטונים בזמן אמת",
      "אפשרות לשילוב תהליך אילוף במחיר מוזל",
    ],
    imageSrc: "/images/services/boutique-boarding.webp",
    imagePosition: "object-center",
    ctaText: "בדיקת זמינות לחופשה",
    whatsappMessage: "היי סער, רוצה לבדוק זמינות לפנסיון חופשה",
    icon: Hotel,
  },
  {
    id: "puppy-rehab",
    badge: "גורים והתנהגות מורכבת",
    title: "חינוך גורים ופתרון בעיות התנהגות",
    tagline: "אבחון שורש הבעיה וגישה מאוזנת",
    description:
      "חינוך גורים מהיסוד (חשיפה, תיחום, ביטחון והרגלים נכונים כבר מההתחלה), או טיפול בבעיות מורכבות כמו תוקפנות, רכושנות, תסמונת הדוור, חרדות וקפיצות.",
    bullets: [
      "בניית בסיס רגשי והתנהגותי חזק לגורים",
      "טיפול בתוקפנות, פחדים, רכושנות וחרדות",
      "תהליך מדויק ומבוקר שמחזיר שליטה וביטחון",
    ],
    imageSrc: "/images/services/puppy-rehab.webp",
    imagePosition: "object-[46%_center]",
    ctaText: "לייעוץ בנושא גורים / התנהגות",
    whatsappMessage: "היי סער, מעוניין בייעוץ בנושא חינוך גורים או פתרון בעיית התנהגות",
    icon: HeartHandshake,
  },
  {
    id: "baby-prep",
    badge: "המשפחה מתרחבת",
    title: "הכנה ללידה והתאמת כלב למשפחה",
    tagline: "התחלה רגועה והרמונית בבית",
    description:
      "שירות אישי בבית הלקוח להכנת הכלב לכניסת התינוק ומניעת קנאה, פחד או בלבול, לצד ייעוץ מקצועי לפני אימוץ לבחירת הכלב שמתאים בדיוק לאופי ולחיים שלכם.",
    bullets: [
      "מעבר רגוע, הרמוני ובטוח לקראת הלידה",
      "ייעוץ מקצועי לפני אימוץ למניעת חוסר התאמה",
      "בניית התחלה ברגל ימין וחיים רגועים בבית",
    ],
    imageSrc: "/images/services/baby-prep.webp",
    imagePosition: "object-[62%_center]",
    ctaText: "לתיאום אבחון / ייעוץ התאמה",
    whatsappMessage: "היי סער, אשמח לפרטים על הכנה ללידה או ייעוץ התאמת כלב למשפחה",
    icon: Baby,
  },
];

export default function TreatmentsAccordion() {
  const [activePanel, setActivePanel] = useState<number>(0);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handlePointerEnter = (index: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActivePanel(index);
    }, 20);
  };

  const handleClick = (index: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setActivePanel(index);
  };

  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[var(--color-warm)] border-t border-[var(--color-border-soft)]"
      aria-label="מסלולי השירות שלנו"
    >
      <div className="snz-container">
        {/* Section Heading (Exact Spa reveal + gold underline kicker) */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
          <div className="mb-2">
            <GoldUnderlineKicker>תפריט הטיפולים והמסלולים</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-brown-deepest)] mt-2 mb-3">
            מסלולי אילוף ופנסיון בוטיק בהתאמה אישית
          </h2>
          <p className="text-base md:text-lg text-[var(--color-brown)] font-light leading-relaxed">
            כל שירות נבנה סביב צרכי הכלב שלכם והשגרה המשפחתית, ללא פשרות על איכות, סבלנות ומקצועיות.
          </p>
          <p className="hidden lg:block text-[13px] text-[var(--color-brown)]/70 mt-3">
            רחפו או הקישו על מסלול להמשך
          </p>
        </ScrollReveal>

        {/* Desktop Unified Cinema Accordion Strip (>= 1024px) */}
        <div className="hidden lg:flex w-full h-[490px] gap-2 rounded-[var(--radius-xl)] overflow-hidden shadow-[var(--shadow-lift)]">
          {TREATMENTS.map((item, index) => {
            const isExpanded = activePanel === index;
            const IconComp = item.icon;
            const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                aria-label={item.title}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") handlePointerEnter(index);
                }}
                onClick={() => handleClick(index)}
                onFocus={() => handleClick(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleClick(index);
                  }
                }}
                className={`snz-treat-card group relative overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-gold)] ${
                  isExpanded ? "is-expanded" : ""
                }`}
              >
                {/* Background Photo with Cinematic Zoom */}
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className={`object-cover ${item.imagePosition} transition-transform duration-[500ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isExpanded ? "scale-105" : "scale-100"
                  }`}
                  priority={index === 0}
                />

                {/* Alternating Spa Warm Dark Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-400"
                  style={{ background: gradient }}
                />

                {/* Collapsed Vertical Strip (Bottom-Aligned, Instant Fade Out) */}
                <div
                  aria-hidden={isExpanded}
                  className={`absolute inset-0 flex flex-col items-center justify-end pb-7 pointer-events-none transition-opacity ${
                    isExpanded ? "opacity-0 duration-100 delay-0" : "opacity-100 duration-200 delay-50"
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-[var(--color-deep-bg)]/60 border border-[var(--color-cream)]/25 text-[var(--color-cream)] flex items-center justify-center mb-3 shrink-0 shadow-sm">
                    <IconComp className="w-[18px] h-[18px]" strokeWidth={1.4} />
                  </div>
                  <div
                    className="serif text-[18px] text-[var(--color-cream)] whitespace-nowrap select-none"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {item.title}
                  </div>
                </div>

                {/* Expanded Content (Cinematic Staggered Fade In) */}
                <div
                  aria-hidden={!isExpanded}
                  className={`absolute inset-y-0 start-0 w-[390px] xl:w-[480px] p-8 flex flex-col justify-end z-10 transition-opacity ${
                    isExpanded
                      ? "opacity-100 duration-350 delay-150 pointer-events-auto"
                      : "opacity-0 duration-100 delay-0 pointer-events-none"
                  }`}
                >
                  {/* Top Badge + Kicker */}
                  <div className="caption text-[var(--color-gold-soft)] text-[10px] mb-2 [text-shadow:0_2px_8px_rgba(40,25,15,0.5)]">
                    {item.badge} · {item.tagline}
                  </div>

                  {/* Main Heading */}
                  <h3 className="serif text-[28px] xl:text-[34px] leading-[1.08] text-[var(--color-cream)] mb-2.5 [text-shadow:0_2px_12px_rgba(40,25,15,0.5)]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] leading-[1.6] text-[var(--color-cream)]/90 max-w-[440px] mb-4 [text-shadow:0_1px_6px_rgba(40,25,15,0.4)]">
                    {item.description}
                  </p>

                  {/* Concise Highlights */}
                  <div className="space-y-1.5 mb-5 max-w-[440px]">
                    {item.bullets.map((bullet, bIdx) => (
                      <div
                        key={bIdx}
                        className="flex items-center gap-2 text-xs text-[var(--color-cream)]/95"
                      >
                        <Check className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Action */}
                  <div>
                    <a
                      href={`https://wa.me/972528248872?text=${encodeURIComponent(
                        item.whatsappMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isExpanded ? 0 : -1}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-gold)] hover:bg-[#dfb282] text-[var(--color-brown-deepest)] text-xs font-semibold transition-all shadow-md"
                    >
                      <span>{item.ctaText}</span>
                      <ArrowLeft className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Staggered Cards Grid (< 1024px) */}
        <Stagger className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          {TREATMENTS.map((item) => {
            const IconComp = item.icon;
            return (
              <StaggerItem key={item.id}>
                <article className="card overflow-hidden p-0 group h-full flex flex-col">
                  {/* Image top with Spa group-hover zoom */}
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className={`object-cover ${item.imagePosition} group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-bg)]/85 via-black/20 to-transparent" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[var(--color-deep-bg)]/80 backdrop-blur-md text-[var(--color-gold)] text-xs font-medium border border-[var(--color-gold)]/30 flex items-center gap-1.5">
                      <IconComp className="w-3 h-3" />
                      <span>{item.badge}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="caption text-xs text-[var(--color-gold)] block mb-1">
                        {item.tagline}
                      </span>
                      <h3 className="serif text-xl font-bold text-[var(--color-brown-deepest)] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--color-deep)] font-light leading-relaxed mb-4">
                        {item.description}
                      </p>

                      <div className="space-y-1.5 mb-6">
                        {item.bullets.map((bullet, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex items-center gap-2 text-xs text-[var(--color-deep)]"
                          >
                            <Check className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/972528248872?text=${encodeURIComponent(
                        item.whatsappMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full text-xs py-3 justify-center"
                    >
                      <span>{item.ctaText}</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </a>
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
