"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Dog,
  ShieldAlert,
  Home,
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
  insights: string[];
  recommendedService: string;
  whatsappMessage: string;
  imageSrc: string;
}

const BEHAVIOR_OPTIONS: BehaviorOption[] = [
  {
    id: "pulling",
    pillLabel: "מושך ומשתולל ברצועה",
    shortLabel: "מושך ומשתולל ברצועה",
    categoryTag: "איכות טיול והובלה",
    icon: Dog,
    badge: "איכות טיול והובלה",
    title: "הטיול הפך למלחמת כוחות ולא לחוויה מהנה?",
    insights: [
      "משיכה ברצועה נובעת לרוב מעודף עוררות, חוסר תקשורת והיעדר הובלה ברורה מול גירויים ברחוב.",
      "במקום מאבק יומיומי, אני מלמד אתכם להוביל את הכלב ולהיות בעלים ברורים - כך שהכלב לומד ללכת ברפיון ובקשר עין רגוע מול כל גירוי.",
    ],
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
    whatsappMessage: "היי סער, הכלב שלי מושך מאוד ברצועה בטיולים ואשמח לתאם שיחת התאמה",
    imageSrc: "/images/behavior/pulling.webp",
  },
  {
    id: "puppy",
    pillLabel: "גור חדש בבית",
    shortLabel: "גור חדש בבית",
    categoryTag: "חינוך מונע ויסודות",
    icon: Dog,
    badge: "חינוך מונע ויסודות",
    title: "בונים הרגלים נכונים מגיל צעיר - לפני שנוצרות בעיות",
    insights: [
      "החודשים הראשונים הם חלון ההזדמנויות הקריטי ביותר בחיי הגור: גמילה מצרכים, נשכנות גורים, מניעת הרס בבית, לימוד רגיעה, הרגלה לכלוב אילוף או תיחום, וחשיפה סביבתית מבוקרת שתמנע פחדים עתידיים.",
    ],
    recommendedService: "ליווי בבית הלקוח - תוכנית חינוך גורים מהיסוד",
    whatsappMessage: "היי סער, הצטרף אליי גור חדש ואשמח לתאם שיחת התאמה",
    imageSrc: "/images/behavior/puppy.webp",
  },
  {
    id: "anxiety",
    pillLabel: "חרדת נטישה, קשיי היפרדות והרס בבית",
    shortLabel: "חרדת נטישה, קשיי היפרדות והרס בבית",
    categoryTag: "שקט נפשי וביטחון",
    icon: Home,
    badge: "שקט נפשי וביטחון",
    title: "הכלב לא מסוגל להישאר לבד ללא בכי, יבבות או כרסום?",
    insights: [
      "לא כל בכי או כרסום לבד בבית הוא חרדת נטישה קיצונית - ברוב המקרים מדובר בתלותיות, חוסר מסגרת או קשיי היפרדות.",
      "התהליך כולל בניית ביטחון הדרגתית, שינוי טקסי עזיבה ולימוד שהייה רגועה לבד ובתיחום.",
    ],
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
    whatsappMessage: "היי סער, לכלב שלי יש קשיי היפרדות / חרדת נטישה ואשמח לתאם שיחת התאמה",
    imageSrc: "/images/behavior/anxiety.webp",
  },
  {
    id: "reactivity",
    pillLabel: "תוקפנות או נביחות על כלבים",
    shortLabel: "תוקפנות או נביחות על כלבים",
    categoryTag: "שיקום ואיזון התנהגותי",
    icon: ShieldAlert,
    badge: "שיקום ואיזון התנהגותי",
    title: "נמנעים מטיולים או ממפגשים עם כלבים אחרים ברחוב?",
    insights: [
      "כדי לפתור ריאקטיביות מהשורש, אני בוחן באבחון את מקור הבעיה - התנהלות הבעלים, אופי הכלב, התנהגות נרכשת או מטען גנטי.",
      "כך אני מפרק את הרגישות לטריגרים במרחב מבוקר ומלמד חלופות התנהגותיות רגועות.",
    ],
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
    whatsappMessage: "היי סער, הכלב שלי תגובתי ונובח על כלבים ברחוב, אשמח לתאם שיחת התאמה",
    imageSrc: "/images/behavior/reactivity.webp",
  },
  {
    id: "barking",
    pillLabel: "נביחות בלתי פוסקות על הדלת",
    shortLabel: "נביחות בלתי פוסקות על הדלת",
    categoryTag: "פתרון בעיות התנהגות",
    icon: Volume2,
    badge: "פתרון בעיות התנהגות",
    title: "כל צלצול פעמון, שליח או רעש מבחוץ מקפיץ את כל הבית?",
    insights: [
      "תסמונת הדוור ונביחות מוגזמות בבית נובעות לרוב מחוסר בגבולות ברורים, היעדר מסגרת והתנהלות לא נכונה בבית.",
      "באבחון מקור הבעיה ובניית תוכנית אישית עובדים על שליטה ורוגע מול צלצולים, רעשים ואורחים.",
    ],
    recommendedService:
      "נקבע בהתאמה אישית באבחון (אילוף ביתי / פנסיון אילוף אצלכם בבית / פנסיון אילוף)",
    whatsappMessage: "היי סער, הכלב נובח בלי סוף על הדלת ועל רעשים, אשמח לתאם שיחת התאמה",
    imageSrc: "/images/behavior/barking.webp",
  },
  {
    id: "boarding",
    pillLabel: "צריכים פנסיון לחופשה / טיסה",
    shortLabel: "צריכים פנסיון לחופשה / טיסה",
    categoryTag: "פנסיון חופשה מפוקח",
    icon: CalendarCheck,
    badge: "פנסיון חופשה מפוקח",
    title: "חופשה בראש שקט - לכלב ולך",
    insights: [
      "פנסיון ביתי, בטוח ומפוקח במצלמות במושב מיטב - עם תיחום והפרדה מלאה בין כלבים (מרחב מנוחה ולמידה בטוח), חצר גדולה ומגודרת, תאים ממוזגים ומאווררים ופריקת אנרגיה מבוקרת.",
      "כולל עדכונים שוטפים בוואטסאפ.",
    ],
    recommendedService: "פנסיון בוטיק לחופשה במושב מיטב (מותנה באבחון התאמה)",
    whatsappMessage: "היי סער, מעוניין לבדוק זמינות לפנסיון חופשה",
    imageSrc: "/images/behavior/boarding.webp",
  },
  {
    id: "custom",
    pillLabel: "אתגר אחר / שילוב התנהגויות",
    shortLabel: "אתגר אחר / שילוב התנהגויות",
    categoryTag: "אבחון מקיף ומענה מותאם",
    icon: Sparkles,
    badge: "אבחון מקיף ומענה מותאם",
    title: "הכלב שלכם הוא עולם ומלואו - וכל אתגר פתיר",
    insights: [
      "רכושנות על אוכל וצעצועים, פחד מרעשים ונפצים, פחד מזרים, חרדה מנסיעות ברכב, או שילוב של כמה התנהגויות יחד?",
      "אני מגיע אליכם לפגישת אבחון יסודית למיפוי מקור הבעיה בביתכם ובונה תוכנית עבודה מותאמת אישית.",
    ],
    recommendedService: "פגישת אבחון התנהגותי מקיפה (שעה-שעה וחצי) ובניית תוכנית אישית",
    whatsappMessage:
      "היי סער, יש לי אתגר עם הכלב שלא מופיע ברשימה (או שילוב של כמה דברים), ואשמח לתאם שיחת התאמה",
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
          <p className="text-base text-[var(--color-brown)] font-normal leading-[1.75]">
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
              </div>

              <h3 className="serif text-2xl font-bold text-[var(--color-brown-deepest)] mb-3.5 leading-snug">
                {currentOption.title}
              </h3>

              <div className="space-y-3 mb-6">
                {currentOption.insights.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base text-[var(--color-deep)] font-normal leading-[1.75]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Service & Action Bar */}
              <div className="pt-5 border-t border-[var(--color-border-soft)] flex flex-col items-stretch gap-4">
                <div>
                  <div className="text-xs text-[var(--color-brown)] font-semibold mb-1">
                    שירות מומלץ:
                  </div>
                  <div className="text-[15px] sm:text-base font-bold text-[var(--color-brown-deepest)] leading-relaxed">
                    {currentOption.recommendedService}
                  </div>
                </div>

                <a
                  href={`https://wa.me/972528248872?text=${encodeURIComponent(
                    currentOption.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold text-[15px] px-6 py-3.5 flex items-center justify-center gap-2 shadow-sm w-full"
                >
                  <span>לתיאום שיחת התאמה</span>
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
              <span className="text-[11px] text-[var(--color-gold)] font-medium">{BEHAVIOR_OPTIONS.length} תרחישים</span>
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
                  <h3 className="serif text-2xl font-bold text-[var(--color-brown-deepest)] mb-3.5 leading-snug">
                    {currentOption.title}
                  </h3>

                  <div className="space-y-3 mb-6">
                    {currentOption.insights.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base text-[var(--color-deep)] font-normal leading-[1.75]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Service & Action Bar */}
                <div className="pt-5 border-t border-[var(--color-border-soft)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[var(--color-brown)] font-semibold mb-1">
                      שירות מומלץ:
                    </div>
                    <div className="text-[15px] sm:text-base font-bold text-[var(--color-brown-deepest)] leading-relaxed">
                      {currentOption.recommendedService}
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/972528248872?text=${encodeURIComponent(
                      currentOption.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold text-sm px-5 py-3 flex items-center justify-center gap-2 shrink-0 shadow-sm"
                  >
                    <span>לתיאום שיחת התאמה</span>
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
