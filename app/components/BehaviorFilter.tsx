"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Dog,
  ShieldAlert,
  Home,
  Baby,
  CalendarCheck,
  Volume2,
  ChevronDown,
  Check,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { GoldUnderlineKicker, ScrollReveal } from "./ScrollMotion";

interface BehaviorOption {
  id: string;
  pillLabel: string;
  shortLabel: string;
  categoryTag: string;
  icon: typeof Dog;
  badge: string;
  title: string;
  insight: string;
  recommendedService: string;
  timeframe: string;
  whatsappMessage: string;
  imageSrc: string;
}

const BEHAVIOR_OPTIONS: BehaviorOption[] = [
  {
    id: "pulling",
    pillLabel: "מושך ומשתולל ברצועה",
    shortLabel: "מושך ברצועה",
    categoryTag: "בטיולים",
    icon: Dog,
    badge: "איכות טיול ואיזון",
    title: "הטיול הפך למלחמת כוחות ולא לחוויה מהנה?",
    insight:
      "משיכה ברצועה נובעת לרוב מעודף עוררות, חוסר תקשורת והיעדר הנהגה ברורה מול גירויים ברחוב. במקום מאבק, אנחנו מלמדים את הכלב ללכת ברפיון וקשר עין רגוע.",
    recommendedService: "סדרת אילוף ביתי או אילוף בפנסיון",
    timeframe: "תהליך מותאם אישית לכל כלב",
    whatsappMessage: "היי סער, הכלב שלי מושך מאוד ברצועה בטיולים ואשמח לקבל ייעוץ",
    imageSrc: "/images/behavior/pulling.webp",
  },
  {
    id: "puppy",
    pillLabel: "גור חדש בבית",
    shortLabel: "גור חדש בבית",
    categoryTag: "חינוך גורים",
    icon: Dog,
    badge: "חינוך מונע ויסודות",
    title: "בונים הרגלים נכונים מגיל צעיר – לפני שנוצרות בעיות",
    insight:
      "החודשים הראשונים הם חלון ההזדמנויות הקריטי ביותר בחיי הגור: גמילה מצרכים, נשכנות גורים, הרגלה לכלוב טיסה או תיחום, וחשיפה סביבתית נכונה שתמנע פחדים עתידיים.",
    recommendedService: "תוכנית חינוך גורים מקיפה",
    timeframe: "ליווי צמוד מהשבוע הראשון בבית",
    whatsappMessage: "היי סער, הצטרף אלינו גור חדש למשפחה ונשמח להתחיל חינוך נכון",
    imageSrc: "/images/behavior/puppy.webp",
  },
  {
    id: "anxiety",
    pillLabel: "חרדת נטישה והרס בבית",
    shortLabel: "חרדת נטישה והרס",
    categoryTag: "בבית לבד",
    icon: Home,
    badge: "שקט נפשי וביטחון",
    title: "הכלב לא מסוגל להישאר לבד ללא בכי, יבבות או כרסום?",
    insight:
      "חרדת נטישה אינה 'פינוק' אלא מצוקה אמיתית של בדידות וחוסר עצמאות. התהליך כולל בניית ביטחון הדרגתית, שינוי טקסי עזיבה ולימוד שהייה רגועה לבד.",
    recommendedService: "טיפול התנהגותי מעמיק בסביבה הביתית",
    timeframe: "תהליך הדרגתי מותאם לקצב הכלב",
    whatsappMessage: "היי סער, לכלב שלי יש חרדת נטישה וקשה לו להישאר לבד, אשמח לעזרה",
    imageSrc: "/images/behavior/anxiety.webp",
  },
  {
    id: "reactivity",
    pillLabel: "תוקפנות או נביחות על כלבים",
    shortLabel: "תוקפנות ונביחות",
    categoryTag: "ריאקטיביות",
    icon: ShieldAlert,
    badge: "שיקום ואיזון התנהגותי",
    title: "נמנעים מלפגוש כלבים אחרים ברחוב מתוך מתח?",
    insight:
      "ריאקטיביות (תגובתיות יתר) מונעת כמעט תמיד מתוך חוסר ביטחון, פחד או מגננה. אנחנו מפרקים את הרגישות לטריגרים במרחב מבוקר ומלמדים חלופות התנהגותיות רגועות.",
    recommendedService: "פנסיון אילוף או סדרת מפגשים אינטנסיבית",
    timeframe: "תוכנית שלבים הדרגתית",
    whatsappMessage: "היי סער, הכלב שלי תגובתי ונובח על כלבים ברחוב, מעוניין בייעוץ",
    imageSrc: "/images/behavior/reactivity.webp",
  },
  {
    id: "barking",
    pillLabel: "נביחות בלתי פוסקות על הדלת",
    shortLabel: "נביחות על הדלת",
    categoryTag: "בדלת וברעש",
    icon: Volume2,
    badge: "פתרון בעיות התנהגות",
    title: "כל צלצול פעמון או שליח בדלת מקפיץ את כל הבית?",
    insight:
      "תסמונת הדוור ונביחות מוגזמות בבית נובעות לרוב מחוסר בגבולות ברורים וסדר יום. באבחון שורש הבעיה ובניית תוכנית אישית עובדים על גבולות ורוגע מול צלצולים ואורחים.",
    recommendedService: "אילוף ביתי ופתרון בעיות התנהגות",
    timeframe: "תהליך דינמי של מפגשים שבועיים",
    whatsappMessage: "היי סער, הכלב נובח בלי סוף על כל דלת ורעש, אשמח לפתרון",
    imageSrc: "/images/behavior/barking.webp",
  },
  {
    id: "baby",
    pillLabel: "תינוק חדש בדרך למשפחה",
    shortLabel: "תינוק חדש במשפחה",
    categoryTag: "משפחה מתרחבת",
    icon: Baby,
    badge: "הכנה למשפחה מתרחבת",
    title: "מכינים את הכלב לתוספת המשמחת בהרמוניה ובבטיחות",
    insight:
      "הכנסת תינוק משנה את הריחות, הקולות וסדר היום. אנחנו מכינים את הכלב מראש לחפצים חדשים, לעגלה, לבכי ולחלוקת תשומת הלב – כדי שהמפגש הראשון יהיה רגוע ובטוח.",
    recommendedService: "הכנה מוקדמת לקראת לידה והרמוניה משפחתית",
    timeframe: "מומלץ להתחיל בחודשים 6-7 להריון",
    whatsappMessage: "היי סער, אנחנו מצפים לתינוק חדש ורוצים להכין את הכלב בצורה בטוחה",
    imageSrc: "/images/behavior/baby.webp",
  },
  {
    id: "boarding",
    pillLabel: "צריכים פנסיון לחופשה / טיסה",
    shortLabel: "פנסיון לחופשה / טיסה",
    categoryTag: "חופשות וטיסות",
    icon: CalendarCheck,
    badge: "פנסיון חופשה ואילוף",
    title: "חופשה בראש שקט – לכלב ולך",
    insight:
      "שהות בטוחה, רגועה ומפוקחת במצלמות במושב מיטב עם תאים ממוזגים ומאווררים, חצרות גדולות ומגודרות, משחקים ופריקת אנרגיה. כולל עדכונים שוטפים בוואטסאפ, וניתן לשלב תהליך אילוף במחיר מוזל.",
    recommendedService: "פנסיון חופשה במושב מיטב",
    timeframe: "פחות כלבים – יותר תשומת לב",
    whatsappMessage: "היי סער, מעוניין לבדוק זמינות לפנסיון חופשה",
    imageSrc: "/images/behavior/boarding.webp",
  },
  {
    id: "custom",
    pillLabel: "אתגר אחר / שילוב התנהגויות",
    shortLabel: "אתגר אחר / מקרה מיוחד",
    categoryTag: "אבחון אישי",
    icon: Sparkles,
    badge: "אבחון מקיף ומענה מותאם",
    title: "הכלב שלכם הוא עולם ומלואו – וכל אתגר פתיר",
    insight:
      "רכושנות על אוכל וצעצועים, פחד מרעשים ונפצים, פחד מזרים, חרדה מנסיעות ברכב, או שילוב של כמה התנהגויות יחד? כלבים הם יצורים מורכבים ולא תמיד נכנסים למשבצת בודדת. סער מגיע אליכם לאבחון יסודי של שורש הבעיה בביתכם ובונה תוכנית עבודה מותאמת אישית.",
    recommendedService: "מפגש אבחון התנהגותי מקיף ובניית תוכנית אישית",
    timeframe: "פגישה מעמיקה של 1.5–2 שעות + ליווי שוטף",
    whatsappMessage:
      "היי סער, יש לי אתגר עם הכלב שלא מופיע ברשימה (או שילוב של כמה דברים), ואשמח לתאם שיחת ייעוץ",
    imageSrc: "/images/behavior/custom.webp",
  },
];

export default function BehaviorFilter() {
  const [selectedId, setSelectedId] = useState<string>("pulling");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption =
    BEHAVIOR_OPTIONS.find((item) => item.id === selectedId) || BEHAVIOR_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <section
      id="behavior-filter"
      className="py-16 md:py-24 bg-gradient-to-b from-[var(--color-warm)] to-[var(--color-cream)] border-t border-[var(--color-border-soft)]"
      aria-label="אבחון מהיר לפי התנהגות הכלב"
    >
      <div className="snz-container">
        {/* Section Title */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-8 md:mb-12">
          <div className="mb-3">
            <GoldUnderlineKicker>אבחון אינטראקטיבי</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-4xl font-bold text-[var(--color-brown-deepest)] mb-3">
            באיזה אתגר אתם נתקלים כיום עם הכלב?
          </h2>
          <p className="text-sm md:text-base text-[var(--color-brown)] font-light">
            בחרו את הסיטואציה שמתארת אתכם בצורה הטובה ביותר, וגלו את הדרך המדויקת לפתרון:
          </p>
        </ScrollReveal>

        {/* ========================================================================= */}
        {/* MOBILE VIEW: LUXURY DROPDOWN SELECTOR (< 768px)                          */}
        {/* ========================================================================= */}
        <div className="md:hidden relative max-w-lg mx-auto mb-6" ref={dropdownRef}>
          <div className="text-xs font-semibold text-[var(--color-brown-dark)] mb-2 px-1">
            סמנו את האתגר שלכם:
          </div>
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="listbox"
            aria-label="בחר אתגר התנהגותי מתוך הרשימה"
            className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-white rounded-2xl border border-[var(--color-border-medium)] shadow-sm text-right transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-warm)] flex items-center justify-center text-[var(--color-gold)] shrink-0 border border-[var(--color-gold)]/25 shadow-xs">
                <currentOption.icon className="w-5 h-5 text-[var(--color-gold)]" />
              </div>
              <div className="min-w-0 text-right">
                <div className="text-[14px] font-bold text-[var(--color-brown-deepest)] truncate">
                  {currentOption.pillLabel}
                </div>
                <div className="text-[11px] text-[var(--color-gold)] font-medium">
                  {currentOption.badge}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] text-[var(--color-brown)]/60 font-medium">
                החלף
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[var(--color-gold)] transition-transform duration-300 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {/* Animated Dropdown Menu */}
          {isDropdownOpen && (
            <div
              role="listbox"
              aria-label="רשימת אתגרים לבחירה"
              className="absolute top-[calc(100%+8px)] inset-x-0 z-40 bg-white/95 backdrop-blur-md rounded-2xl border border-[var(--color-border-medium)] shadow-2xl py-2 max-h-[350px] overflow-y-auto animate-fadeIn divide-y divide-[var(--color-border-soft)]/50"
            >
              {BEHAVIOR_OPTIONS.map((opt) => {
                const isSelected = opt.id === selectedId;
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedId(opt.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-right transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[var(--color-warm)] text-[var(--color-brown-deepest)] font-bold"
                        : "text-[var(--color-deep)] hover:bg-[var(--color-warm)]/40 font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? "text-[var(--color-gold)]" : "text-[var(--color-brown)]"
                        }`}
                      />
                      <span className="text-xs sm:text-sm truncate">{opt.pillLabel}</span>
                    </div>

                    {isSelected ? (
                      <Check className="w-4 h-4 text-[var(--color-gold)] shrink-0" />
                    ) : (
                      <span className="text-[10px] text-[var(--color-brown)]/50 shrink-0">
                        {opt.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* MOBILE RESULT CARD (< 768px)                                              */}
        {/* ========================================================================= */}
        <div
          id="behavior-result-mobile"
          role="region"
          aria-live="polite"
          aria-label="תוצאת אבחון מהיר למובייל"
          className="md:hidden max-w-lg mx-auto"
        >
          <div
            key={selectedId}
            className="fade-up bg-white rounded-3xl border border-[var(--color-border-medium)] shadow-xl overflow-hidden relative"
          >
            {/* Top Situation Photo */}
            <div className="relative h-60 sm:h-72 overflow-hidden bg-[var(--color-warm)]">
              <Image
                src={currentOption.imageSrc}
                alt={currentOption.title}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[var(--color-deep-bg)]/85 backdrop-blur-md text-[var(--color-gold)] text-xs font-semibold border border-[var(--color-gold)]/30 flex items-center gap-1.5 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" />
                <span>האתגר בשטח</span>
              </div>
            </div>

            {/* Content & Action */}
            <div className="p-6 relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="caption text-[var(--color-gold)] font-bold">
                  {currentOption.badge}
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-[var(--color-warm)] text-[var(--color-brown-dark)] font-medium">
                  {currentOption.timeframe}
                </span>
              </div>

              <h3 className="serif text-xl sm:text-2xl font-bold text-[var(--color-brown-deepest)] mb-2.5 leading-snug">
                {currentOption.title}
              </h3>

              <p className="text-sm text-[var(--color-deep)] font-light leading-relaxed mb-6">
                {currentOption.insight}
              </p>

              {/* Service & Action Bar */}
              <div className="pt-5 border-t border-[var(--color-border-soft)] flex flex-col items-stretch gap-4">
                <div>
                  <div className="text-xs text-[var(--color-brown)] font-medium mb-0.5">
                    המסלול המומלץ:
                  </div>
                  <div className="text-sm font-bold text-[var(--color-brown-deepest)]">
                    {currentOption.recommendedService}
                  </div>
                </div>

                <a
                  href={`https://wa.me/972528248872?text=${encodeURIComponent(
                    currentOption.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold text-xs sm:text-sm px-6 py-3.5 flex items-center justify-center gap-2 shadow-sm w-full"
                >
                  <span>התייעצו עם סער על המקרה</span>
                  <ArrowLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP VIEW: INTERACTIVE SPLIT CONSOLE (>= 768px)                       */}
        {/* 2-Column Clinical Diagnostic Workstation: 5 cols list + 7 cols preview    */}
        {/* ========================================================================= */}
        <div className="hidden md:grid grid-cols-12 gap-6 max-w-6xl mx-auto">
          {/* Right Column: 5 columns in RTL - Challenges Selection List */}
          <div className="col-span-5 flex flex-col gap-2">
            <div className="text-xs font-bold text-[var(--color-brown-dark)] mb-1 px-1 flex items-center justify-between">
              <span>רשימת האתגרים לבחירה:</span>
              <span className="text-[11px] text-[var(--color-gold)] font-medium">8 תרחישים</span>
            </div>
            {BEHAVIOR_OPTIONS.map((opt) => {
              const isSelected = opt.id === selectedId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedId(opt.id)}
                  aria-pressed={isSelected}
                  aria-controls="behavior-result-desktop"
                  className={`w-full text-right p-2.5 sm:p-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer group ${
                    isSelected
                      ? "bg-white border-[var(--color-gold)] shadow-md ring-1 ring-[var(--color-gold)]/40 scale-[1.01]"
                      : "bg-white/70 border-[var(--color-border-soft)] hover:bg-white hover:border-[var(--color-gold)]/30 hover:shadow-2xs"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-[var(--color-border-soft)] shadow-2xs">
                      <Image
                        src={opt.imageSrc}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold text-[var(--color-gold)] mb-0.5">
                        {opt.categoryTag}
                      </div>
                      <div
                        className={`text-xs sm:text-sm font-bold truncate ${
                          isSelected
                            ? "text-[var(--color-brown-deepest)]"
                            : "text-[var(--color-deep)]"
                        }`}
                      >
                        {opt.shortLabel}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isSelected ? (
                      <div className="w-6 h-6 rounded-full bg-[var(--color-gold)] flex items-center justify-center text-[var(--color-brown-deepest)] shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                    ) : (
                      <ChevronLeft className="w-4 h-4 text-[var(--color-brown)]/40 group-hover:text-[var(--color-brown)] group-hover:-translate-x-0.5 transition-transform" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Left Column: 7 columns in RTL - Full Height Diagnostic Card */}
          <div className="col-span-7 flex flex-col">
            <div className="text-xs font-bold text-[var(--color-brown-dark)] mb-1 px-1">
              אבחון ומענה מותאם אישית:
            </div>
            <div
              id="behavior-result-desktop"
              key={selectedId}
              role="region"
              aria-live="polite"
              className="fade-up bg-white rounded-3xl border border-[var(--color-border-medium)] shadow-xl overflow-hidden flex flex-col justify-between h-full relative"
            >
              {/* Photo Banner with live status badge */}
              <div className="relative h-56 lg:h-64 overflow-hidden bg-[var(--color-warm)] shrink-0">
                <Image
                  src={currentOption.imageSrc}
                  alt={currentOption.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[var(--color-deep-bg)]/85 backdrop-blur-md text-[var(--color-gold)] text-xs font-semibold border border-[var(--color-gold)]/30 flex items-center gap-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" />
                  <span>האתגר בשטח</span>
                </div>
                <div className="absolute bottom-4 right-4 text-white">
                  <span className="text-xs px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[var(--color-gold)] font-bold border border-white/10">
                    {currentOption.badge}
                  </span>
                </div>
              </div>

              {/* Card Content & Action Column */}
              <div className="p-6 lg:p-7 flex-1 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs px-3 py-1 rounded-full bg-[var(--color-warm)] text-[var(--color-brown-dark)] font-medium">
                      {currentOption.timeframe}
                    </span>
                  </div>

                  <h3 className="serif text-xl lg:text-2xl font-bold text-[var(--color-brown-deepest)] mb-2.5 leading-snug">
                    {currentOption.title}
                  </h3>

                  <p className="text-sm text-[var(--color-deep)] font-light leading-relaxed mb-6">
                    {currentOption.insight}
                  </p>
                </div>

                {/* Service & Action Bar */}
                <div className="pt-5 border-t border-[var(--color-border-soft)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[var(--color-brown)] font-medium mb-0.5">
                      המסלול המומלץ:
                    </div>
                    <div className="text-sm font-bold text-[var(--color-brown-deepest)]">
                      {currentOption.recommendedService}
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/972528248872?text=${encodeURIComponent(
                      currentOption.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold text-xs md:text-sm px-5 py-2.5 flex items-center justify-center gap-2 shrink-0 shadow-sm"
                  >
                    <span>התייעצו עם סער</span>
                    <ArrowLeft className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
