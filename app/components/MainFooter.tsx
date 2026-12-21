import Image from "next/image";
import Link from "next/link";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Navigation, 
  MessageCircle,
  Mail
} from "lucide-react";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        fill="#25F4EE"
        d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"
        transform="translate(-0.7, -0.4)"
      />
      <path
        fill="#FE2C55"
        d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"
        transform="translate(0.7, 0.4)"
      />
      <path
        fill="#FFFFFF"
        d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"
      />
    </svg>
  );
}

export default function MainFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[var(--color-deep-bg)] text-[rgba(250,243,234,0.7)] pt-[160px] md:pt-[210px] pb-28 md:pb-12"
      aria-label="תחתית האתר ומידע נוסף"
    >
      <div className="snz-container">
        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Brand & Intro (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white/10 p-1 border border-[var(--color-gold)]/40">
                <Image
                  src="/logo2.webp"
                  alt="סער אילוף כלבים לוגו"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="serif text-lg font-bold tracking-wide text-white block">
                  סער אילוף כלבים | Saar Dog Trainer
                </span>
                <span className="caption text-[10px] text-[var(--color-gold)]">
                  אילוף כלבים & פנסיון בוטיק
                </span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-[var(--color-warm)] font-light leading-relaxed max-w-sm">
              מתמחה באילוף כלבים, חינוך גורים, טיפול בבעיות התנהגות ופנסיון חופשה ואילוף ביתי ומפוקח במושב מיטב. תהליך מקצועי ומותאם אישית לכל כלב.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/saardogtrainer?igsh=MW80a2JjaGQ5ZGx1dg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="אינסטגרם של סער איזנבוים"
                className="w-9 h-9 rounded-full bg-[#E1306C]/15 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white flex items-center justify-center transition-all duration-300 text-[#E4405F] shadow-sm hover:scale-110"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1Pzq6jpuTH"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="פייסבוק של סער איזנבוים"
                className="w-9 h-9 rounded-full bg-[#1877F2]/20 hover:bg-[#1877F2] hover:text-white flex items-center justify-center transition-all duration-300 text-[#1877F2] shadow-sm hover:scale-110"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@saardogtrainer?_r=1&_t=ZS-91HlS1W6JZH"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="טיקטוק של סער איזנבוים"
                className="w-9 h-9 rounded-full bg-black/70 hover:bg-black border border-white/15 hover:border-[#25F4EE]/50 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-[0_0_12px_rgba(37,244,238,0.35)] hover:scale-110"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/972528248872"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="וואטסאפ סער איזנבוים"
                className="w-9 h-9 rounded-full bg-[#25d366]/20 hover:bg-[#25d366] hover:text-white flex items-center justify-center transition-all duration-300 text-[#25d366] shadow-sm hover:scale-110"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: שירותים (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="serif text-base font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
              <span>מסלולי השירות</span>
            </h4>
            <ul className="space-y-2 text-xs md:text-sm text-[var(--color-warm)] font-light">
              <li>
                <a href="/#services" className="hover:text-[var(--color-gold)] transition-colors">
                  אילוף ביתי (תהליך יד ביד)
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[var(--color-gold)] transition-colors">
                  פנסיון אילוף אצלכם בבית
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[var(--color-gold)] transition-colors">
                  אילוף בפנסיון (מושב מיטב)
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[var(--color-gold)] transition-colors">
                  פנסיון בוטיק לחופשה
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[var(--color-gold)] transition-colors">
                  חינוך גורים ופתרון בעיות התנהגות
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[var(--color-gold)] transition-colors">
                  הכנה ללידה והתאמת כלב למשפחה
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: אזורי פעילות (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="serif text-base font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
              <span>אזורי פעילות</span>
            </h4>
            <ul className="space-y-1.5 text-xs md:text-sm text-[var(--color-warm)] font-light">
              <li>מושב מיטב 202</li>
              <li>עפולה והגלבוע</li>
              <li>עמק יזרעאל</li>
              <li>מגידו ובית שאן</li>
              <li>יקנעם וטבעון</li>
              <li>חיפה והמרכז (בתיאום)</li>
            </ul>
          </div>

          {/* Column 4: יצירת קשר ושעות (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="serif text-base font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
              <span>יצירת קשר ישירה</span>
            </h4>
            <div className="space-y-2.5 text-xs md:text-sm text-[var(--color-warm)] font-light">
              <a
                href="tel:0528248872"
                className="flex items-center gap-2 hover:text-[var(--color-gold)] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" />
                <span dir="ltr">052-8248872</span>
              </a>

              <a
                href="mailto:saardogtrainer@gmail.com"
                className="flex items-center gap-2 hover:text-[var(--color-gold)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" />
                <span>saardogtrainer@gmail.com</span>
              </a>

              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" />
                <span>מושב מיטב 202, עמק יזרעאל</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[var(--color-gold)] shrink-0" />
                <span>א׳–ש׳: 09:00–20:30</span>
              </div>

              <div className="pt-2">
                <a
                  href="https://waze.com/ul?q=%D7%9E%D7%99%D7%98%D7%91%20202"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--color-gold)] hover:underline"
                >
                  <Navigation className="w-3 h-3" />
                  <span>ניווט בוויז למתחם</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--color-warm)] font-light">
          <div>
            © <span suppressHydrationWarning>{currentYear}</span> סער אילוף כלבים | Saar Dog Trainer. כל הזכויות שמורות.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-[11px] text-[rgba(250,243,234,0.7)]">
            <Link
              href="/about/"
              className="hover:text-[var(--color-gold)] transition-colors underline-offset-4 hover:underline"
            >
              אודות
            </Link>
            <span className="opacity-40">•</span>
            <Link
              href="/contact/"
              className="hover:text-[var(--color-gold)] transition-colors underline-offset-4 hover:underline"
            >
              יצירת קשר
            </Link>
            <span className="opacity-40">•</span>
            <Link
              href="/terms/"
              className="hover:text-[var(--color-gold)] transition-colors underline-offset-4 hover:underline"
            >
              תנאי שימוש
            </Link>
            <span className="opacity-40">•</span>
            <Link
              href="/privacy/"
              className="hover:text-[var(--color-gold)] transition-colors underline-offset-4 hover:underline"
            >
              מדיניות פרטיות
            </Link>
            <span className="opacity-40">•</span>
            <Link
              href="/accessibility/"
              className="hover:text-[var(--color-gold)] transition-colors underline-offset-4 hover:underline"
            >
              הצהרת נגישות
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
