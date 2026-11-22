"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { GoldUnderlineKicker, ScrollReveal } from "./ScrollMotion";

interface TestimonialItem {
  id: string;
  author: string;
  dogName?: string;
  avatarUrl?: string;
  reviewUrl: string;
  rating: number;
  date: string;
  quote: string;
}

function GoogleColorIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

const TESTIMONIALS_COL_1: TestimonialItem[] = [
  {
    id: "t-guy",
    author: "Guy Rotem",
    avatarUrl: "/images/avatars/avatar_0_111326310038029500248.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xKNmVGZE1kemgxWHpkU1NHMVdWMVZGZFVkM1JGRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOlJ6eFdMdzh1XzdSSG1WV1VFdUd3RFE%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "חוויה מצוינת! מעבר לכך שסער מאלף מקצועי ברמה גבוהה שבאמת מבין כלבים, התקשורת מולו הייתה יוצאת מן הכלל – תמיד זמין, סבלני ומסביר בגובה העיניים. הוא התאים את השיטה בדיוק לצרכים שלנו ושל הכלב, והתוצאות הורגשו מהר מאוד.",
  },
  {
    id: "t-ofer",
    author: "עופר וגיתה פרסר",
    avatarUrl: "/images/avatars/avatar_27_104275927888209586239.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25kdmFFVnFZazVJTkZSUFJtbFNaRFpsZVRKaWNHYxAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOndvaEVqYk5INFRPRmlSZDZleTJicGc%7C%7C?hl=iw",
    rating: 5,
    date: "2025",
    quote:
      "סער ליווה אותנו בטיפול בכלבה שלנו במשך 3 חודשים. קיבלנו הדרכה מקצועית ששיפרה את ההתנהגות שלה. סער היה זמין לכל שאלה ונתן תשובות ברורות. תהליך מדהים!",
  },
  {
    id: "t-adi",
    author: "עדי דדו",
    dogName: "אילוף ופנסיון לויסלה",
    avatarUrl: "/images/avatars/avatar_33_107399858741487951816.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChdDSUhNMG9nS0VJQ0FnTUNRcGMzdjVBRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CIHM0ogKEICAgMCQpc3v5AE%7C%7C?hl=iw",
    rating: 5,
    date: "2025",
    quote:
      "היתה לנו חוויה מצוינת באילוף הויסלה שלנו עם סער. איכותי, מקצוען ומומלץ מאוד. גם הפנסיון היה מושלם, ממוזג ועם פריקת אנרגיה כמו שצריך.",
  },
  {
    id: "t-david",
    author: "דוד וירט",
    dogName: "פנסיון בוטיק ממוזג",
    avatarUrl: "/images/avatars/avatar_7_108247977339005835264.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25aSVpEZFNjMmROYmpGSVdrVlNlVVEwZEhSWUxXYxAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOnZIZDdSc2dNbjFIWkVSeUQ0dHRYLWc%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "מקצוען אמיתי! פנסיון בוטיק מפנק, לא המוני ועם יחס אישי לכל כלב. המקום מסודר ונקי, תאי הכלבים נמצאים בתוך חדר ממוזג, ומתחם הפנסיון מגודר ובטוח. ממליץ בחום!",
  },
  {
    id: "t-julieta",
    author: "חולייטה קרזברג",
    dogName: "ליווי ללואי",
    avatarUrl: "/images/avatars/avatar_40_106684141309732769088.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChdDSUhNMG9nS0VJQ0FnTURJd2FhaGxRRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CIHM0ogKEICAgMDIwaahlQE%7C%7C?hl=iw",
    rating: 5,
    date: "2025",
    quote:
      "סער ליווה אותי ואת לואי בתהליך ההסתגלות לכלוב. בזכות הליווי הסבלני והמקצועי שלו, לואי רגוע ובטוח. תודה ענקית!",
  },
];

const TESTIMONIALS_COL_2: TestimonialItem[] = [
  {
    id: "t-michal",
    author: "Michal Yona",
    avatarUrl: "/images/avatars/avatar_1_110038382663394040526.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChZDSUhNMG9nS0VJQ0FnTUNvX2Jtek1REAE!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CIHM0ogKEICAgMCo_bmzMQ%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "סער אחלה גבר שבעולם! כבר בשיחת הטלפון הראשונה נתן לנו כלים שעזרו להתמודד עם בעיות התנהגות של הכלב. גם אחרי הפגישות המשיך להיות זמין לשאלות. יחס אישי, סבלני ומקצועי ברמות הכי גבוהות שיש!",
  },
  {
    id: "t-shir",
    author: "שיר עמוס",
    avatarUrl: "/images/avatars/avatar_3_106879204663574897043.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21Fd1RsOHlTR1poUjFReGEwbGZOV3B6VlRWb1QzYxAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOmEwTl8ySGZhR1Qxa0lfNWpzVTVoT3c%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "רציתי להמליץ מכל הלב על סער ❤️ מקצועי, סבלני, מסביר כל דבר בצורה ברורה ונותן כלים שבאמת אפשר ליישם בבית. כבר מהמפגשים הראשונים הרגשנו שינוי משמעותי בהתנהגות של הכלב ובביטחון שלנו מולו.",
  },
  {
    id: "t-felix",
    author: "Felix Razykov",
    dogName: "שיקום כלבה ריאקטיבית",
    avatarUrl: "/images/avatars/avatar_10_106247121731248776833.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21kNE5WSlZibkJwU0RKV1IyUmtkWFl0Y1ZwQk5VRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOmd4NVJVbnBpSDJWR2RkdXYtcVpBNUE%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "מכלבה ריאקטיבית ונפיצה לכלבה שיושבת ברוגע ליד חתולים, מטיילת בלי לברוח או לגרום לנו להתקפי לב. פשוט מאלף קוסם, מומלץ בחום!",
  },
  {
    id: "t-alina",
    author: "אלינה קא",
    dogName: "רועה גרמנית בת שנה וחצי",
    avatarUrl: "/images/avatars/avatar_26_114422744522078669947.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pOaFNXcDZRemhrV0dJMVFrOTZVbkJZVkdOUWMxRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOjNhSWp6QzhkWGI1Qk96UnBYVGNQc1E%7C%7C?hl=iw",
    rating: 5,
    date: "2025",
    quote:
      "בעלת רועה גרמנית בת שנה וחצי. ממש מתחילת האילוף ראינו שינוי משמעותי בכל ההתנהגות שלה. ממליצה בחום!",
  },
  {
    id: "t-iris",
    author: "איריס סעדה",
    dogName: "פנסיון חופשה",
    avatarUrl: "/images/avatars/avatar_5_115746831695436470099.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2t4YWNuVnNha3RYYkd0d1pta3lSblJZTWxSR1RIYxAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOkxacnVsaktXbGtwZmkyRnRYMlRGTHc%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "טסנו לחופשה של חמישה ימים ושמנו את הכלב אצל סער. כבר ביום הראשון ראינו שסער נותן יחס חם ואוהב, שולח סרטונים ותמונות במהלך היום וזה פשוט נתן לנו שקט ורוגע לכל החופשה. הכלב חזר שמח ונקי!",
  },
];

const TESTIMONIALS_COL_3: TestimonialItem[] = [
  {
    id: "t-eden",
    author: "Eden Elfasi",
    dogName: "חינוך גורים",
    avatarUrl: "/images/avatars/avatar_2_114496830895610452316.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xAzUxQlhXa1Y2T1hSZllreDNYelY2T0VsMVlXYxAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOlAzU1BXWkV6OXRfYkx3XzV6OEl1YWc%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "אם היה אפשר לשים יותר כוכבים היינו שמים!! סער מאלף אלוף, קשוב לכלב ולצרכים של המשפחה, התאים לנו תוכנית מדויקת עבורנו והביא תוצאה מדהימה עם הגור שלנו. יחס אישי ומענה לכל שאלה גם מעבר למפגשים.",
  },
  {
    id: "t-may",
    author: "May Tapiro",
    dogName: "פתרון משיכות ברצועה",
    avatarUrl: "/images/avatars/avatar_14_101688885968284340121.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2sweVNUWlNZVEV5V0dkRE9EUlVYelo1UmpKV2FFRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOk0ySTZSYTEyWGdDODRUXzZ5RjJWaEE%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "הגענו לסער והוא עזר לנו לעבוד עם הכלב על משיכות ברצועה. אחרי כמה שיעורי בית ושתי פגישות, מכלב שבטוח שאנחנו מזחלת ונחנק בכל טיול, יש לנו כלב שהולך לצדנו רגוע וקשוב. שינה לנו את החיים!",
  },
  {
    id: "t-gal",
    author: "Gal Hayat Adv",
    dogName: "פנסיון חופשה",
    avatarUrl: "/images/avatars/avatar_6_101000690971507147109.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21SdU0xUkVjM2xvVGxGRGMxWjVaa2MwVkhoZlNsRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOmRuM1REc3loTlFDc1Z5Zkc0VHhfSlE%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "טסנו לחופשה בראש שקט בזכות סער האלוף. כל יום קיבלנו עדכונים, תמונות וסרטונים גם מבלי ששאלנו או ביקשנו. בואנו שלנו חזר מבסוט וחיוני. ממליצים באהבה!",
  },
  {
    id: "t-tair",
    author: "תאיר צוק",
    dogName: "אילוף שיצו למשפחה",
    avatarUrl: "/images/avatars/avatar_15_107714830415275845612.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25oMlNWa3RSREJ0TlhodVMwaFNlRzQwVFUxTFRVRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CAIQACodChtycF9oOnh2SVktRDBtNXhuS0hSeG40TU1LTUE%7C%7C?hl=iw",
    rating: 5,
    date: "2026",
    quote:
      "סער מקצועי, סבלני ומלווה לאורך כל הדרך. נותן טיפים ותמיד זמין לשאלות. האילוף של מייפל כלב השיצו שלנו שינה לנו כמשפחה את החיים. ממליצה בחום!",
  },
  {
    id: "t-ariel",
    author: "אריאל שושן",
    dogName: "פנסיון ואילוף",
    avatarUrl: "/images/avatars/avatar_32_108643161974249611582.jpg",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChdDSUhNMG9nS0VJQ0FnTUNZM3FtSTRnRRAB!2m1!1s0x0:0xa2944a50132f77eb!3m1!1s2@1:CIHM0ogKEICAgMCY3qmI4gE%7C%7C?hl=iw",
    rating: 5,
    date: "2025",
    quote:
      "פנסיון מצוין! הכלב שלי נהנה מאוד ולמד המון. צריך למשוך אותו בכוח כדי שיסכים לחזור הביתה 😄",
  },
];

function ReviewCard({
  item,
  isDuplicate = false,
}: {
  item: TestimonialItem;
  isDuplicate?: boolean;
}) {
  return (
    <article
      className="card p-6 md:p-7 bg-white shrink-0 flex flex-col justify-between shadow-[0_10px_32px_-4px_rgba(44,24,16,0.14),0_4px_12px_rgba(44,24,16,0.06)] hover:shadow-[0_22px_48px_-6px_rgba(44,24,16,0.22),0_8px_20px_rgba(44,24,16,0.08)] hover:border-[var(--color-gold)]/60 hover:-translate-y-1 transition-all duration-300"
      aria-hidden={isDuplicate}
    >
      <div>
        {/* Rating stars & Quote Icon */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-[var(--color-gold)]">
            {[...Array(item.rating)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-gold)]" />
            ))}
          </div>
          <Quote className="w-5 h-5 text-[var(--color-gold-soft)] opacity-60" />
        </div>

        {/* Quote text */}
        <blockquote className="serif text-[16px] leading-[1.6] text-[var(--color-brown-deepest)] mb-4 italic">
          ״{item.quote}״
        </blockquote>
      </div>

      {/* Author Info with Real Google Avatar */}
      <div className="pt-3 border-t border-[var(--color-border-soft)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {item.avatarUrl ? (
            <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[var(--color-gold)]/40 shadow-sm bg-[var(--color-warm)]">
              <Image
                src={item.avatarUrl}
                alt={item.author}
                width={36}
                height={36}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ) : (
            <div
              className="w-9 h-9 rounded-full text-[var(--color-cream)] flex items-center justify-center text-xs serif shrink-0 shadow-sm"
              style={{ background: "linear-gradient(135deg, #C8A887, #5C3A21)" }}
            >
              {item.author.charAt(0)}
            </div>
          )}
          <div>
            <div className="text-xs font-medium text-[var(--color-brown-deepest)]">
              {item.author}
            </div>
            {item.dogName && (
              <div className="text-[11px] text-[var(--color-gold)] font-medium">
                {item.dogName}
              </div>
            )}
          </div>
        </div>
        <a
          href={item.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isDuplicate ? -1 : 0}
          className="inline-flex items-center gap-1.5 text-[11px] text-[var(--color-brown-deepest)] font-medium px-2.5 py-1 rounded-full bg-white/95 border border-[var(--color-border-soft)] hover:border-[var(--color-gold)] hover:bg-[var(--color-warm)] focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] shadow-xs transition-all shrink-0 group/btn"
          aria-label={`צפייה בביקורת של ${item.author} ב-Google`}
        >
          <GoogleColorIcon className="w-3.5 h-3.5 shrink-0" />
          <span>ביקורת מאומתת</span>
        </a>
      </div>
    </article>
  );
}

export default function TestimonialsMarquee() {
  return (
    <section
      id="reviews"
      className="py-20 md:py-28 bg-[var(--color-warm)] border-t border-[var(--color-border-soft)] relative overflow-hidden"
      aria-label="חוות דעת והמלצות לקוחות"
    >
      <div className="snz-container">
        {/* Header & Score Badge */}
        <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <div className="mb-3">
            <GoldUnderlineKicker>סיפורי הצלחה והמלצות</GoldUnderlineKicker>
          </div>

          <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-brown-deepest)] mb-4">
            מה אומרים ההורים של הכלבים?
          </h2>

          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 sm:px-5 py-2.5 rounded-2xl sm:rounded-full bg-white/90 shadow-sm border border-[var(--color-border-medium)] mb-4 max-w-full">
            <div className="flex items-center gap-1 text-[var(--color-gold)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[var(--color-gold)]" />
              ))}
            </div>

            <span className="hidden sm:inline-block h-3 w-px bg-[var(--color-border-medium)]" />
            <span className="text-xs text-[var(--color-brown)] font-medium">
              52 ביקורות מאומתות ב-Google (100% דירוג 5 כוכבים)
            </span>
          </div>

          <p className="text-sm md:text-base text-[var(--color-brown)] font-light">
            הקשר ההדוק, השקט והביטחון שמשפחות זוכות בהם הם ההוכחה הטובה ביותר לעבודה המשותפת שלנו.
          </p>
        </ScrollReveal>

        {/* 3-Column Continuous Vertical Marquee with Gradient Fade Masks & Deep Shadow Bleed */}
        <div className="relative h-[650px] overflow-hidden -mx-3 sm:-mx-7 md:-mx-8 px-3 sm:px-7 md:px-8 py-5 [mask-image:linear-gradient(180deg,transparent_0%,black_6%,black_94%,transparent_100%)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full items-start">
            {/* Column 1: scroll-up */}
            <div className="flex flex-col gap-6 scroll-up hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              {TESTIMONIALS_COL_1.map((item, idx) => (
                <ReviewCard key={`col1-${idx}`} item={item} />
              ))}
              {TESTIMONIALS_COL_1.map((item, idx) => (
                <ReviewCard key={`col1-dup-${idx}`} item={item} isDuplicate />
              ))}
            </div>

            {/* Column 2: scroll-down (hidden on small mobile, visible on md+) */}
            <div className="hidden md:flex flex-col gap-6 scroll-down hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              {TESTIMONIALS_COL_2.map((item, idx) => (
                <ReviewCard key={`col2-${idx}`} item={item} />
              ))}
              {TESTIMONIALS_COL_2.map((item, idx) => (
                <ReviewCard key={`col2-dup-${idx}`} item={item} isDuplicate />
              ))}
            </div>

            {/* Column 3: scroll-up-slow (visible on lg+) */}
            <div className="hidden lg:flex flex-col gap-6 scroll-up-slow hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              {TESTIMONIALS_COL_3.map((item, idx) => (
                <ReviewCard key={`col3-${idx}`} item={item} />
              ))}
              {TESTIMONIALS_COL_3.map((item, idx) => (
                <ReviewCard key={`col3-dup-${idx}`} item={item} isDuplicate />
              ))}
            </div>
          </div>
        </div>

        {/* Direct Link to Google Reviews or WhatsApp */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://search.google.com/local/reviews?placeid=ChIJwTMxDsPJSGsR63cvE1BKlKI"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-xs md:text-sm px-6 py-3"
          >
            <Star className="w-4 h-4 text-[var(--color-gold)] fill-[var(--color-gold)]" />
            <span>לכל 52 הביקורות בגוגל (5.0 ★)</span>
          </a>
          <a
            href="https://wa.me/972528248872?text=%D7%94%D7%99%D7%99%20%D7%A1%D7%A2%D7%A8%2C%20%D7%A7%D7%A8%D7%90%D7%AA%D7%99%20%D7%90%D7%AA%20%D7%94%D7%94%D7%9E%D7%9C%D7%A6%D7%95%D7%AA%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A2%D7%95%D7%93%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary text-xs md:text-sm px-7 py-3"
          >
            <span>רוצים להתייעץ? דברו איתי בוואטסאפ</span>
          </a>
        </div>
      </div>
    </section>
  );
}

