import type { Metadata } from "next";
import Header from "../components/Header";
import QuickBookingCard from "../components/QuickBookingCard";
import MainFooter from "../components/MainFooter";
import FloatingSpeedDial from "../components/FloatingSpeedDial";

export const metadata: Metadata = {
  title: "הצהרת נגישות | סער מאלף כלבים ופנסיון בוטיק",
  description:
    "הצהרת נגישות של סער מאלף כלבים ופנסיון בוטיק. מחויבות לעמידה בתקן ת\"י 5568 ברמה AA, התאמות ניווט באתר והסדרי נגישות פיזיים במתחם במושב מיטב 202.",
  alternates: {
    canonical: "/accessibility/",
  },
};

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      {/* Sticky Header */}
      <Header />

      <main id="main-content" className="flex-1 pb-16 focus:outline-none" tabIndex={-1}>
        {/* Top Header Section */}
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 px-4 sm:px-6 text-center">
          <div className="caption text-[var(--color-gold)]">נגישות ושוויון זכויות</div>
          <h1 className="serif text-[34px] md:text-[46px] leading-[1.1] mt-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
            הצהרת נגישות
          </h1>
        </section>

        {/* Content Body */}
        <article className="max-w-[740px] mx-auto px-4 sm:px-6 text-[15px] md:text-[16px] leading-[1.85] text-[var(--color-text)] space-y-6 [text-wrap:pretty]">
          <p className="text-[var(--color-text-muted)] text-[13px] border-b border-[var(--color-border-soft)] pb-3">
            עודכן: נובמבר 2026
          </p>

          <p>
            אנו ב<strong>סער מאלף כלבים ופנסיון בוטיק</strong> רואים בנגישות ערך מרכזי ומחויבים להענקת שירות שוויוני, מכבד, נגיש ומקצועי לכלל הלקוחות, לרבות אנשים עם מוגבלויות. אנו פועלים בהתמדה כדי שכל אדם יוכל לגלוש באתר בנוחות וליהנות משירותי האילוף והפנסיון בעצמאות מרבית.
          </p>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              תאימות לתקנים בינלאומיים וישראליים
            </h2>
            <p>
              אתר אינטרנט זה נבנה ועוצב בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע&quot;ג-2013, לתקן הישראלי ת&quot;י 5568 ברמת עמידה <strong>AA</strong>, ובהתאם להנחיות הנגישות הבינלאומיות של ארגון ה-W3C (הנחיות WCAG 2.1).
            </p>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              מה זמין ומיושם באתר
            </h2>
            <ul className="list-disc ps-6 space-y-2">
              <li>
                <strong>סרגל נגישות ייעודי ומתקדם:</strong> באתר מותקן תפריט נגישות אינטראקטיבי (הכפתור הכתום הצף בפינה השמאלית התחתונה) המאפשר שליטה מידית: ניגודיות גבוהה, מצב מונוכרום, הגדלת והקטנת גופנים, מעבר לגופן קריא מותאם לדיסלקציה, ניווט מקלדת מודגש, הדגשת קישורים, סמן עכבר מוגדל, פס קריאה מנחה, עצירת אנימציות, הסתרת תמונות והתאמה לקוראי מסך. ההגדרות נשמרות אוטומטית בין דפי האתר.
              </li>
              <li>
                <strong>ניווט מקלדת מלא:</strong> ניתן לנווט באתר במלואו באמצעות מקלדת בלבד בעזרת המקשים Tab, Shift+Tab, Enter ו-Esc. פוקוס המקלדת נראה בבירור בכל עת.
              </li>
              <li>
                <strong>מבנה סמנטי ותאימות לקוראי מסך:</strong> האתר משתמש בתגיות היררכיות תקינות (H1-H4), אזורי ציון דרך סמנטיים (header, main, nav, footer, section) ותכונות ARIA מתקדמות לתמיכה בקוראי מסך מובילים (NVDA, JAWS, VoiceOver).
              </li>
              <li>
                <strong>טקסט חלופי לתמונות:</strong> כל התמונות בעלות ערך תוכן כוללות תיאור חלופי (Alt text) איכותי. רכיבים קישוטיים מסומנים כ-aria-hidden למניעת עומס קולי.
              </li>
              <li>
                <strong>ניגודיות צבעים והגדלת תצוגה:</strong> צבעי האתר נבחרו בקפידה תוך עמידה ביחסי ניגודיות מחמירים. ניתן להגדיל את התצוגה עד 200% באמצעות פקודות הדפדפן (Ctrl / Cmd +) מבלי לפגוע בקריאות הטקסט או במבנה הדף.
              </li>
              <li>
                <strong>שליטה בתנועה (Reduced Motion):</strong> האתר מותאם להעדפות מערכת להפחתת תנועה (prefers-reduced-motion) ונקי לחלוטין מריצודים או הבהובים.
              </li>
              <li>
                <strong>טפסים וכפתורים ברורים:</strong> שדות הקלט והכפתורים מצוידים בתוויות ברורות (Labels), רמזי כניסה (Placeholders) והודעות חיווי נגישות.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              הסדרי נגישות פיזיים במתחם (מושב מיטב 202)
            </h2>
            <p>
              מתחם האילוף ופנסיון הבוטיק שוכן במשק כפרי במושב מיטב 202 (חבל תענך / עמק יזרעאל / גלבוע):
            </p>
            <ul className="list-disc ps-6 space-y-2 mt-2">
              <li>
                <strong>חניה וגישה:</strong> קיימת חניה צמודה ומרווחת בסמוך לשער המתחם, המאפשרת עצירה והגעה ישירה ונוחה ברכב.
              </li>
              <li>
                <strong>מפלס קרקע ללא מדרגות:</strong> מתחם האילוף, אזורי המפגש, החצרות המגודרות והכניסה לתאי האירוח הממוזגים ממוקמים כולם במפלס קרקע אחיד.
              </li>
              <li>
                <strong>כלבי שירות וחיות סיוע:</strong> כלבי שירות וסיוע מתקבלים בברכה מלאה במתחם.
              </li>
              <li>
                <strong>ליווי והתאמות אישיות:</strong> נשמח לתאם עמכם מראש כל סיוע או התאמה ייחודית הדרושים לכם בעת ההגעה לפגישת אילוף או למסירת כלב לפנסיון.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              מגבלות ידועות ותכני צד שלישי
            </h2>
            <p>
              אנו עושים את מירב המאמצים להנגיש כל חלק באתר. עם זאת, ייתכן שתיתקלו ברכיבים מסוימים שמקורם בשירותי צד שלישי חיצוניים (כגון מפות ניווט של Waze / Google Maps או יישומוני הודעות חיצוניים) אשר אינם בשליטתנו המלאה. אנו פועלים מול הספקים לשיפור מתמיד של נגישותם.
            </p>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              רכז הנגישות ויצירת קשר למשוב
            </h2>
            <p>
              נתקלתם בקושי בנגישות באתר או בעת ביקורכם במתחם? זקוקים להנגשה נוספת או שיש לכם הצעה לשיפור? אנו מברכים על כל פנייה ונפעל לטפל בה בהקדם:
            </p>
            <ul className="list-disc ps-6 space-y-1 mt-2">
              <li><strong>רכז הנגישות:</strong> סער איזנבוים</li>
              <li><strong>טלפון ישיר:</strong> <a href="tel:0528248872" className="text-[var(--color-brown)] hover:underline tnum" dir="ltr">052-824-8872</a></li>
              <li><strong>דוא&quot;ל:</strong> <a href="mailto:saardogtrainer@gmail.com" className="text-[var(--color-brown)] hover:underline">saardogtrainer@gmail.com</a></li>
              <li><strong>כתובת למכתבים:</strong> משק 202, מושב מיטב, מיקוד תענך</li>
            </ul>
          </section>
        </article>

        {/* Quick Booking Overlap Card */}
        <QuickBookingCard />
      </main>

      {/* Deep Espresso Footer */}
      <MainFooter />

      {/* Floating Speed Dial */}
      <FloatingSpeedDial />
    </div>
  );
}
