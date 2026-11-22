import type { Metadata } from "next";
import Header from "../components/Header";
import QuickBookingCard from "../components/QuickBookingCard";
import MainFooter from "../components/MainFooter";
import FloatingSpeedDial from "../components/FloatingSpeedDial";

export const metadata: Metadata = {
  title: "תנאי שימוש ותקנון | סער מאלף כלבים ופנסיון בוטיק",
  description:
    "תנאי השימוש, תקנון האתר, נהלי ביטול מפגשי אילוף, תנאי קבלה לפנסיון בוטיק ממוזג במושב מיטב ואחריות מקצועית - סער איזנבוים.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      {/* Sticky Header */}
      <Header />

      <main id="main-content" className="flex-1 pb-16 focus:outline-none" tabIndex={-1}>
        {/* Top Header Section */}
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 px-4 sm:px-6 text-center">
          <div className="caption text-[var(--color-gold)]">תקנון ותנאי שירות</div>
          <h1 className="serif text-[34px] md:text-[46px] leading-[1.1] mt-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
            תנאי שימוש ותקנון האתר
          </h1>
        </section>

        {/* Content Body */}
        <article className="max-w-[740px] mx-auto px-4 sm:px-6 text-[15px] md:text-[16px] leading-[1.85] text-[var(--color-text)] space-y-6 [text-wrap:pretty]">
          <p className="text-[var(--color-text-muted)] text-[13px] border-b border-[var(--color-border-soft)] pb-3">
            עודכן לאחרונה: נובמבר 2026
          </p>

          <p>
            ברוכים הבאים לאתר <strong>סער מאלף כלבים ופנסיון בוטיק</strong> (להלן: &quot;האתר&quot; או &quot;העסק&quot;), המופעל על ידי סער איזנבוים, מאלף כלבים מוסמך ומנהל פנסיון בוטיק במושב מיטב 202. השימוש באתר, השארת פרטים או הזמנת שירותי אילוף ופנסיון מהווים הסכמה מלאה לתנאים המפורטים להלן.
          </p>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              1. שירותי אילוף כלבים
            </h2>
            <ul className="list-disc ps-6 space-y-2">
              <li>
                <strong>התאמה אישית:</strong> כל תהליך אילוף (אילוף ביתי, חינוך גורים, פתרון בעיות התנהגות או אילוף בפנסיון) מותאם אישית לאופי הכלב, צרכיו וסביבתו הטבעית.
              </li>
              <li>
                <strong>מחויבות הבעלים:</strong> הצלחת האילוף נשענת על שיתוף פעולה מלא, עקביות ותרגול יומיומי מצד המשפחה על פי ההנחיות הניתנות במפגשים.
              </li>
              <li>
                <strong>תיאום ושינוי מועדים:</strong> פגישות אילוף מתואמות מראש. ביטול או דחייה של פגישה פרטנית יתבצעו בהודעה מוקדמת של 24 שעות לפחות.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              2. תנאי קבלה ואירוח בפנסיון הבוטיק במיטב
            </h2>
            <ul className="list-disc ps-6 space-y-2">
              <li>
                <strong>בריאות וחיסונים:</strong> קבלת כלב לפנסיון (פנסיון חופשה או אילוף בפנסיון) מותנית בהצגת פנקס חיסונים בתוקף (חיסון משושה, כלבת, תולעת הפארק וחיסון שעלת המכלאות).
              </li>
              <li>
                <strong>טיפול מונע:</strong> הכלב חייב להיות מטופל בתכשיר מונע עדכני נגד פרעושים וקרציות לפני ההגעה.
              </li>
              <li>
                <strong>תנאי המרחב:</strong> הכלבים שוהים במתחם כפרי מאובטח במושב מיטב, הכולל תאי אילוף ממוזגים ומאווררים המהווים מרחב מנוחה ולמידה בטוח, לצד שחרור ופעילות יומיומית בחצרות מגודרות ומפוקחות.
              </li>
              <li>
                <strong>מזון וציוד אישי:</strong> מומלץ להביא את מזונו הרגיל של הכלב כדי למנוע הפרעות עיכול במעבר פתאומי.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              3. בריאות וטיפול רפואי
            </h2>
            <p>
              הבעלים מחויב לדווח מראש על כל בעיה רפואית, רגישות למזון, נטילת תרופות או היסטוריה התנהגותית (כגון חרדות או תוקפנות קיצונית). בכל מקרה של חשד למצב רפואי דחוף במהלך השהייה בפנסיון, סער ייצור קשר מיידי עם הבעלים ויפנה לקבלת טיפול וטרינרי לפי שיקול דעת מקצועי.
            </p>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              4. קניין רוחני
            </h2>
            <p>
              כל התכנים באתר, לרבות תמונות מקוריות, תיאורי שירות, סמלי מותג (לוגו), ועיצוב הממשק, הינם רכושו הבלעדי של סער איזנבוים ומוגנים בזכויות יוצרים. אין להעתיק, לשכפל או להפיץ תכנים אלו ללא קבלת אישור מראש ובכתב.
            </p>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              5. יצירת קשר ובירורים
            </h2>
            <p>
              בכל שאלה, הבהרה או פנייה בנוגע לתנאי השירות, ניתן לפנות אלינו ישירות:
            </p>
            <ul className="list-disc ps-6 space-y-1">
              <li><strong>טלפון ישיר:</strong> <a href="tel:0528248872" className="text-[var(--color-brown)] hover:underline tnum" dir="ltr">052-824-8872</a></li>
              <li><strong>דוא&quot;ל:</strong> <a href="mailto:saardogtrainer@gmail.com" className="text-[var(--color-brown)] hover:underline">saardogtrainer@gmail.com</a></li>
              <li><strong>כתובת המתחם:</strong> מושב מיטב 202, עמק יזרעאל / חבל תענך</li>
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
