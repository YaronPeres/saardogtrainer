import type { Metadata } from "next";
import Header from "../components/Header";
import QuickBookingCard from "../components/QuickBookingCard";
import MainFooter from "../components/MainFooter";
import FloatingSpeedDial from "../components/FloatingSpeedDial";

export const metadata: Metadata = {
  title: "מדיניות פרטיות | סער מאלף כלבים ופנסיון בוטיק",
  description:
    "מדיניות הפרטיות של סער מאלף כלבים ופנסיון בוטיק במושב מיטב. מידע מפורט על איסוף נתונים, שמירת סודיות, עוגיות וזכויות הגנת הפרטיות.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-deep)] selection:bg-[var(--color-gold)] selection:text-[var(--color-brown-deepest)]">
      {/* Sticky Header */}
      <Header />

      <main id="main-content" className="flex-1 pb-16 focus:outline-none" tabIndex={-1}>
        {/* Top Header Section */}
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 px-4 sm:px-6 text-center">
          <div className="caption text-[var(--color-gold)]">מדיניות ואבטחת מידע</div>
          <h1 className="serif text-[34px] md:text-[46px] leading-[1.1] mt-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
            מדיניות פרטיות
          </h1>
        </section>

        {/* Content Body */}
        <article className="max-w-[740px] mx-auto px-4 sm:px-6 text-[15px] md:text-[16px] leading-[1.85] text-[var(--color-text)] space-y-6 [text-wrap:pretty]">
          <p className="text-[var(--color-text-muted)] text-[13px] border-b border-[var(--color-border-soft)] pb-3">
            עודכן: נובמבר 2026
          </p>

          <p>
            אנו ב<strong>סער מאלף כלבים ופנסיון בוטיק</strong> מכבדים את פרטיותכם ורואים בה ערך מרכזי. מסמך זה מפרט איזה מידע אנו אוספים בעת השימוש באתר או בעת פנייה אלינו, לשם מה הוא נועד, עם מי הוא עשוי להיות משותף וכיצד ניתן לממש את זכויותיכם לפי חוק הגנת הפרטיות, התשמ&quot;א-1981 (לרבות תיקון 13).
          </p>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              מה אנחנו אוספים
            </h2>
            <ul className="list-disc ps-6 space-y-2">
              <li>
                <strong>פרטי קשר בסיסיים:</strong> שם מלא, מספר טלפון וכתובת דוא&quot;ל הנמסרים מרצונכם בעת מילוי טופס יצירת הקשר באתר, שיחה טלפונית או התכתבות בוואטסאפ.
              </li>
              <li>
                <strong>מידע אודות הכלב:</strong> שם הכלב, גיל, גזע, היסטוריה רפואית וחיסונית, הרגלי תזונה והתנהגות — הכל לצורך התאמת תוכנית אילוף מקצועית או קליטה בטוחה בפנסיון הבוטיק במושב מיטב.
              </li>
              <li>
                <strong>נתוני שימוש אנונימיים:</strong> נתוני גלישה טכניים (כגון סוג דפדפן, עמודים שנצפו וזמן שהייה) המסייעים לנו לשפר את חוויית השימוש ואת נגישות האתר.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              כיצד אנו משתמשים במידע
            </h2>
            <ul className="list-disc ps-6 space-y-2">
              <li>יצירת קשר ישירה עמכם לחזרה לפנייה, תיאום מפגשי אילוף או שריון מקום בפנסיון.</li>
              <li>בניית תוכנית אילוף מותאמת אישית לצרכי הכלב והמשפחה.</li>
              <li>ניהול טיפול מונע, השגחה והתאמת תנאי השהייה בפנסיון הבוטיק.</li>
              <li>מתן שירות לקוחות שוטף, שיפור התכנים ומענה לפניות.</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              שיתוף עם צד שלישי
            </h2>
            <p>
              איננו מוכרים, משכירים או מעבירים את המידע האישי שלכם לצדדים שלישיים לצרכי שיווק או פרסום. מידע יימסר אך ורק במקרים הבאים:
            </p>
            <ul className="list-disc ps-6 space-y-2 mt-2">
              <li>ספקי תשתית טכנולוגית מהימנים (אחסון שרתים מאובטח, תשתית דיוור או מערכות הודעות) הפועלים בהתאם להנחיותינו ומחויבים לסודיות מלאה.</li>
              <li>טיפול וטרינרי דחוף במקרה חירום רפואי של כלב השוהה בפנסיון, לשם הצלת חיים ובריאותו.</li>
              <li>במידה ונדרש על פי חוק, צו שיפוטי או הוראת רשות מוסמכת.</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              עוגיות (Cookies) וטכנולוגיות אחסון מקומי
            </h2>
            <p>
              האתר אינו עושה שימוש בעוגיות מעקב של צד שלישי (כגון Google Analytics או רשתות פרסום) ואינו אוסף מידע על הרגלי הגלישה שלכם ברחבי הרשת.
            </p>
            <p className="mt-2">
              האתר עושה שימוש באחסון מקומי בדפדפן (Local Storage) אך ורק לצורך שמירת העדפות הנגישות שהגדרתם בתפריט הנגישות (כגון מצב ניגודיות גבוהה, גודל גופן או הדגשת קישורים), וזאת כדי להבטיח שהגדרות אלו יישמרו עבורכם בנוחות גם בביקורים הבאים. מידע זה נשמר במכשירכם בלבד ואינו מועבר לאף שרת חיצוני.
            </p>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              שמירת מידע ואבטחתו
            </h2>
            <p>
              אנו נוקטים באמצעי אבטחה סבירים והולמים להגנה על המידע האישי שלכם מפני גישה בלתי מורשית, אובדן או שימוש לרעה. המידע נשמר אך ורק למשך הזמן הנחוץ למתן השירות ולעמידה בהוראות הדין (למשל לצורכי ניהול ספרים וחשבונאות), ולאחר מכן נמחק או מאוננם.
            </p>
          </section>

          <section>
            <h2 className="serif text-[22px] md:text-[24px] mt-8 mb-3 text-[var(--color-brown-deepest)] [text-wrap:balance]">
              הזכויות שלכם
            </h2>
            <p>
              בהתאם לחוק הגנת הפרטיות, הינכם זכאים לעיין במידע שנשמר אודותיכם, לבקש לתקנו במידה ואינו מדויק או שלם, או לדרוש את מחיקתו ממאגרינו.
            </p>
            <p className="mt-2">
              למימוש זכויותיכם או לכל שאלה ובירור בנושאי פרטיות, ניתן לפנות אלינו:
            </p>
            <ul className="list-disc ps-6 space-y-1 mt-2">
              <li><strong>דוא&quot;ל:</strong> <a href="mailto:saardogtrainer@gmail.com" className="text-[var(--color-brown)] hover:underline">saardogtrainer@gmail.com</a></li>
              <li><strong>טלפון ישיר:</strong> <a href="tel:0528248872" className="text-[var(--color-brown)] hover:underline tnum" dir="ltr">052-824-8872</a></li>
              <li><strong>כתובת:</strong> מושב מיטב 202, עמק יזרעאל / חבל תענך</li>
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
