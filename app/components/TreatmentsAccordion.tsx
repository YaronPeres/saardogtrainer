"use client";

import Image from "next/image";
import {
  Home,
  Sparkles,
  GraduationCap,
  Hotel,
  Dog,
  ShieldCheck,
  Baby,
  HeartHandshake,
  Check,
  ArrowLeft,
} from "lucide-react";
import {
  GoldUnderlineKicker,
  ScrollReveal,
  Stagger,
  StaggerItem,
} from "./ScrollMotion";

interface MainServiceItem {
  id: string;
  title: string;
  subtitle: string;
  descriptions: string[];
  bullets: string[];
  imageSrc: string;
  imagePosition: string;
  ctaText: string;
  whatsappMessage: string;
  icon: typeof Home;
}

interface SecondaryServiceItem {
  id: string;
  title: string;
  descriptions: string[];
  icon: typeof Dog;
}

const MAIN_SERVICES: MainServiceItem[] = [
  {
    id: "home-training",
    title: "אילוף ביתי (תהליך יד ביד)",
    subtitle: "למי שרוצה לקחת חלק פעיל, לתרגל ביום-יום ולהוביל את הכלב בעצמו",
    descriptions: [
      "תהליך של מפגשים שבועיים אצלכם בבית ובסביבת הטיולים הקבועה שלכם.",
      "חשוב לדעת: עיקר העבודה והתרגול ביום-יום הוא עליכם, ואני שם כדי להכווין, לדייק ולתת לכם את הכלים הנכונים.",
      "אנחנו בונים יחד סדר יום ברור, פותרים את שורש הבעיות בשגרה האמיתית של הבית - ואני מלמד אתכם צעד-אחר-צעד איך לקרוא את הכלב ולהגיב נכון בכל סיטואציה.",
    ],
    bullets: [
      "מפגשים שבועיים אצלכם בבית ובשכונה",
      "הדרכה והכוונה מעשית לכם כבעלים - העבודה עליכם, אני מנחה ומדייק",
      "משימות ברורות, סיכום כתוב וסרטוני הדגמה לתרגול בין המפגשים",
    ],
    imageSrc: "/images/services/home-training.webp",
    imagePosition: "object-center",
    ctaText: "לתיאום שיחת התאמה לאילוף ביתי",
    whatsappMessage: "היי סער, אשמח לתאם שיחת התאמה לאילוף ביתי",
    icon: Home,
  },
  {
    id: "in-home-board-train",
    title: "פנסיון אילוף אצלכם בבית",
    subtitle:
      "תהליך אינטנסיבי שבו אני מגיע ועובד ישירות עם הכלב - בלי להוציא אותו מהסביבה הטבעית",
    descriptions: [
      "מסלול פרימיום שמיועד לבעלים שאין להם את הזמן, הסבלנות או היכולת לעבור בעצמם את שלבי הלימוד הראשונים והמורכבים.",
      "אני עושה את עבודת הלימוד המרכזית בעצמי מול הכלב, כך שיורד מכם הצורך ללמד אותו את הבסיס - ואני נותן לכם בהדרגה משימות והגדרות ברורות לאיך להתנהל איתו בשגרה.",
      "היתרון הגדול הוא שהכלב לא יוצא מהבית ונשאר בסביבה הטבעית שלו לאורך כל התהליך. בסיום שלב העבודה שלי, אני מלמד אתכם איך להתנהל איתו נכון ולשמר את התוצאה.",
    ],
    bullets: [
      "אני מבצע בעצמי את עבודת הלימוד מול הכלב (בלי להעמיס עליכם את השלב הקשה)",
      "הכלב נשאר בבית שלו - יתרון משמעותי ללמידה בסביבה האמיתית",
      "הנחיות ומשימות הדרגתיות לכם, ובסיום הדרכה מלאה להתנהלות ושימור התוצאה",
    ],
    imageSrc: "/images/process/step-3-practice.webp",
    imagePosition: "object-[center_20%]",
    ctaText: "לפרטים על פנסיון אילוף אצלכם בבית",
    whatsappMessage: "היי סער, אשמח לפרטים על פנסיון אילוף אצלכם בבית",
    icon: Sparkles,
  },
  {
    id: "board-train",
    title: "אילוף בפנסיון (אצלי במושב מיטב)",
    subtitle: "פתרון אינטנסיבי וממוקד · כ-4 שבועות בממוצע (בהתאם לכלב ולמטרות)",
    descriptions: [
      "הכלב שוהה אצלי במתחם הפנסיון במושב מיטב ועובר תוכנית עבודה יומיומית, ממוקדת ואינטנסיבית.",
      "מתאים במיוחד למקרים מורכבים, לניתוק מהרגלים ישנים בבית, למי שנמצא בחופשה/נסיעה או כשהבית כבר בקריסה וצריך פתרון מקיף בידיים מקצועיות.",
    ],
    bullets: [
      "אימון יומי, טיולים ופריקת אנרגיה מבוקרת במתחם מפוקח",
      "עדכון ותיעוד שוטף עם תמונות וסרטונים בוואטסאפ",
      "שני מפגשים אצלי במתחם + מפגש סיכום והטמעה בבית שלכם + המשך ליווי לשימור התוצאות",
    ],
    imageSrc: "/images/services/board-train.webp",
    imagePosition: "object-[58%_center]",
    ctaText: "לפרטים על אילוף בפנסיון",
    whatsappMessage: "היי סער, מתעניין לגבי מסלול אילוף בפנסיון לכלב שלי",
    icon: GraduationCap,
  },
  {
    id: "boutique-boarding",
    title: "פנסיון בוטיק לחופשה",
    subtitle: "פנסיון ביתי ומפוקח במושב מיטב · חצר גדולה ומגודרת",
    descriptions: [
      "פנסיון ביתי עם מספר כלבים מצומצם, שפועל בשיטה של תיחום והפרדה מלאה בין כלבים (מרחב מנוחה ולמידה בטוח).",
      "שהות רגועה ומפוקחת במצלמות עם תאים ממוזגים, חצר גדולה ומגודרת ופריקת אנרגיה יומיומית.",
      "מדובר באירוח וניהול נכון ללא אילוף (שילוב תהליך אילוף במהלך השהות יתבצע בתיאום מראש בלבד, בהתאם להתאמה ולזמינות).",
    ],
    bullets: [
      "תיחום, הפרדה ופיקוח מלא במצלמות",
      "הכניסה מותנית באבחון מקדים לבדיקת התאמה לשהייה",
      "עדכונים שוטפים עם תמונות וסרטונים בוואטסאפ",
    ],
    imageSrc: "/images/services/boutique-boarding.webp",
    imagePosition: "object-center",
    ctaText: "לבדיקת זמינות לחופשה",
    whatsappMessage: "היי סער, רוצה לבדוק זמינות לפנסיון חופשה",
    icon: Hotel,
  },
];

const SECONDARY_SERVICES: SecondaryServiceItem[] = [
  {
    id: "puppy-education",
    title: "חינוך גורים",
    descriptions: [
      "בניית בסיס נכון כבר מההתחלה: גמילה מצרכים, נשכנות גורים, מניעת הרס בבית, לימוד רגיעה, הרגלה לכלוב אילוף/תיחום וחשיפה סביבתית מבוקרת שתמנע פחדים עתידיים.",
    ],
    icon: Dog,
  },
  {
    id: "behavioral-rehab",
    title: "פתרון בעיות התנהגות",
    descriptions: [
      "טיפול בשורש הבעיה במצבים מורכבים כמו ריאקטיביות, נביחות על הדלת, משיכות ברצועה, קשיי היפרדות, רכושנות, פחדים ותוקפנות - בהתאמה אישית לכלב ולמשפחה.",
    ],
    icon: ShieldCheck,
  },
  {
    id: "baby-prep",
    title: "הכנה ללידה (וליווי לאחר הלידה)",
    descriptions: [
      "ליווי אישי בבית הלקוח לקראת כניסת תינוק חדש - וגם לאחר שהלידה כבר קרתה והמציאות בבית השתנתה.",
      "עבודה מסודרת על התנהלות בטוחה, הרגלה לריחות, לקולות ולשינויים בשגרה, ליצירת מעבר רגוע, בטוח והרמוני לכל המשפחה.",
    ],
    icon: Baby,
  },
  {
    id: "family-matching",
    title: "התאמת כלב למשפחה",
    descriptions: [
      "ייעוץ מקצועי לפני אימוץ או רכישה, לבחירת הכלב שמתאים באמת לאופי, ליכולות ולאורח החיים שלכם - כדי למנוע טעויות וחוסר התאמה מראש.",
    ],
    icon: HeartHandshake,
  },
];

export default function TreatmentsAccordion() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[var(--color-warm)] border-t border-[var(--color-border-soft)]"
      aria-label="מסלולי השירות"
    >
      <div className="snz-container">
        {/* Section Heading */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
          <div className="mb-2">
            <GoldUnderlineKicker>מסלולי השירות</GoldUnderlineKicker>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-brown-deepest)] mt-2 mb-3">
            מסלולי אילוף ופנסיון בוטיק בהתאמה אישית
          </h2>
          <p className="text-base md:text-lg text-[var(--color-brown)] font-normal leading-[1.75]">
            כל תהליך נבנה סביב צרכי הכלב שלכם והשגרה המשפחתית, ללא פשרות על איכות ומקצועיות.
          </p>
        </ScrollReveal>

        {/* Tier 1: 4 Main Services (Single unified responsive rendering — zero duplicate DOM) */}
        <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {MAIN_SERVICES.map((item, index) => {
            const IconComp = item.icon;
            return (
              <StaggerItem key={item.id} className="h-full">
                <article className="card overflow-hidden p-0 group h-full flex flex-col">
                  {/* Top Image */}
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden shrink-0">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className={`object-cover ${item.imagePosition} group-hover:scale-105 transition-transform duration-500`}
                      priority={index < 2}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-bg)]/80 via-black/15 to-transparent" />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--color-deep-bg)]/80 backdrop-blur-md text-[var(--color-gold)] border border-[var(--color-gold)]/35 flex items-center justify-center shadow-md">
                      <IconComp className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="serif text-2xl sm:text-[26px] font-bold text-[var(--color-brown-deepest)] mb-2 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[15px] text-[var(--color-brown)] font-semibold mb-5 leading-relaxed">
                        {item.subtitle}
                      </p>
                      <div className="space-y-3 mb-6">
                        {item.descriptions.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-base text-[var(--color-deep)] font-normal leading-[1.75]"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      <ul className="space-y-3 mb-7 pt-5 border-t border-[var(--color-border-soft)]">
                        {item.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-[15px] sm:text-base text-[var(--color-deep)] font-normal leading-[1.65]"
                          >
                            <Check
                              className="w-[18px] h-[18px] text-[var(--color-gold)] shrink-0 mt-1"
                              strokeWidth={2.4}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={`https://wa.me/972528248872?text=${encodeURIComponent(
                        item.whatsappMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full text-[15px] py-3.5 justify-center"
                    >
                      <span>{item.ctaText}</span>
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Tier 2: 4 Secondary Services (Compact 2x2 grid) */}
        <div className="mt-14 pt-10 border-t border-[var(--color-border-medium)]">
          <h3 className="serif text-2xl md:text-3xl font-bold text-[var(--color-brown-deepest)] text-center mb-6">
            שירותים משלימים והתמחויות
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {SECONDARY_SERVICES.map((service) => {
              const IconComp = service.icon;
              return (
                <article
                  key={service.id}
                  className="bg-white/90 rounded-2xl p-5 sm:p-6 border border-[var(--color-border-medium)] shadow-xs hover:shadow-md transition-shadow flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-warm)] border border-[var(--color-gold)]/30 text-[var(--color-brown)] flex items-center justify-center shrink-0 mt-0.5">
                    <IconComp className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="serif text-xl font-bold text-[var(--color-brown-deepest)] mb-2 leading-snug">
                      {service.title}
                    </h4>
                    <div className="space-y-2.5">
                      {service.descriptions.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-base text-[var(--color-deep)] font-normal leading-[1.75]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
