"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/972528248872?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%A1%D7%A2%D7%A8%2C%20%D7%90%D7%A0%D7%99%20%D7%A4%D7%95%D7%A0%D7%94%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A4%D7%A8%D7%98%D7%99%D7%9D";

export default function QuickBookingCard() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "שיחת התאמה — לא בטוחים",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const message = `שלום סער, אני פונה מהאתר:
שם מלא: ${formData.name}
טלפון: ${formData.phone}
שירות מבוקש: ${formData.service}
${formData.note ? `הערות נוספות: ${formData.note}` : ""}`;

    const url = `https://wa.me/972528248872?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative z-20 scroll-mt-24 pt-6 md:pt-10"
      aria-label="יצירת קשר ותיאום שיחת ייעוץ"
    >
      <div id="booking" className="sr-only" />

      {/* Spa-style overlap container with negative bottom margin into footer */}
      <div className="snz-container -mb-[120px] md:-mb-[160px]">
        <article
          className="relative overflow-hidden rounded-[24px] md:rounded-[32px] shadow-[0_30px_80px_rgba(40,25,15,0.45)] grid grid-cols-1 md:grid-cols-2 border border-[var(--color-gold)]/20"
          style={{ background: "#482C1A" }}
        >
            {/* Form Column */}
          <div className="relative z-10 order-1 p-5 sm:p-7 md:p-10 lg:p-12 text-[var(--color-cream)] flex flex-col justify-center">
            <div className="caption text-[var(--color-gold)] text-[10px] md:text-[11px] mb-3">
              יצירת קשר ותיאום שיחה
            </div>

            <h2 className="serif text-[26px] md:text-[34px] lg:text-[38px] leading-[1.1] m-0 mb-3 font-normal text-[var(--color-cream)]">
              לא בטוחים מה מתאים לכם?
            </h2>

            <p className="text-[15.5px] md:text-[15px] leading-[1.65] mb-6 text-[var(--color-cream)]/85 font-normal">
              השאירו פרטים ואחזור אליכם בהקדם - או צרו קשר ישיר בוואטסאפ או בטלפון לשיחת התאמה קצרה ללא התחייבות (052-8248872).
            </p>

            {submitted ? (
              <div className="rounded-2xl border border-[var(--color-gold)]/40 bg-white/5 p-6 md:p-8 text-center space-y-3">
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-[var(--color-brown-deepest)] shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-gold-soft) 0%, var(--color-gold) 100%)",
                  }}
                >
                  <CheckCircle2 size={24} />
                </div>
                <div className="serif text-[22px] text-[var(--color-cream)] font-bold">
                  תודה — ההודעה בדרך לסער!
                </div>
                <p className="text-[15px] text-[var(--color-cream)]/90 font-normal leading-relaxed">
                  נפתח עבורך חלון וואטסאפ עם הפרטים. אחזור אליך בהקדם האפשרי.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[var(--color-gold-soft)] underline hover:text-[var(--color-cream)] transition-colors pt-2 cursor-pointer"
                >
                  שליחת פנייה נוספת
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-3"
                suppressHydrationWarning
                {...({
                  toolname: "request_consultation",
                  tooldescription:
                    "תיאום שיחת התאמה קצרה ללא התחייבות עם סער אילוף כלבים (אילוף ביתי, פנסיון אילוף או פנסיון חופשה במושב מיטב)",
                } as Record<string, string>)}
              >
                {/* Honeypot field for spam prevention */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                    clipPath: "inset(50%)",
                    whiteSpace: "nowrap",
                  }}
                >
                  <label>
                    Website
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      name="website"
                      value=""
                      readOnly
                      suppressHydrationWarning
                    />
                  </label>
                </div>

                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    name="name"
                    required
                    aria-label="השם המלא"
                    placeholder="השם המלא *"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    suppressHydrationWarning
                    className="w-full bg-white/95 text-[var(--color-brown-deepest)] placeholder-[var(--color-text-muted)] rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-gold)] transition"
                  />
                  <input
                    type="tel"
                    name="phone"
                    required
                    dir="ltr"
                    aria-label="מספר טלפון"
                    placeholder="050-000-0000 *"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    suppressHydrationWarning
                    className="w-full bg-white/95 text-[var(--color-brown-deepest)] placeholder-[var(--color-text-muted)] rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-gold)] transition tnum text-right"
                  />
                </div>

                {/* Row 2: Service Selection */}
                <div className="relative">
                  <select
                    name="service"
                    aria-label="בחירת שירות מבוקש"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    suppressHydrationWarning
                    className="w-full appearance-none bg-white/95 text-[var(--color-brown-deepest)] rounded-xl ps-5 pe-12 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-gold)] transition cursor-pointer"
                  >
                    <option value="שיחת התאמה — לא בטוחים">שיחת התאמה — לא בטוחים</option>
                    <option value="אילוף ביתי (תהליך יד ביד)">אילוף ביתי (תהליך יד ביד)</option>
                    <option value="פנסיון אילוף אצלכם בבית">פנסיון אילוף אצלכם בבית</option>
                    <option value="אילוף בפנסיון (אצלי במושב מיטב)">אילוף בפנסיון (אצלי במושב מיטב)</option>
                    <option value="פנסיון בוטיק לחופשה">פנסיון בוטיק לחופשה</option>
                    <option value="חינוך גורים">חינוך גורים</option>
                    <option value="פתרון בעיות התנהגות">פתרון בעיות התנהגות</option>
                    <option value="הכנה ללידה (וליווי לאחר הלידה)">הכנה ללידה (וליווי לאחר הלידה)</option>
                    <option value="התאמת כלב למשפחה">התאמת כלב למשפחה</option>
                  </select>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 end-5 text-[var(--color-brown)]"
                  />
                </div>

                {/* Row 3: Notes */}
                <input
                  type="text"
                  name="note"
                  aria-label="הערות על הכלב או האתגר"
                  placeholder="כמה מילים על הכלב או האתגר (אופציונלי)"
                  value={formData.note}
                  onChange={(e) =>
                    setFormData({ ...formData, note: e.target.value })
                  }
                  suppressHydrationWarning
                  className="w-full bg-white/95 text-[var(--color-brown-deepest)] placeholder-[var(--color-text-muted)] rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-[var(--color-gold)] transition"
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  suppressHydrationWarning
                  className="w-full mt-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[14px] font-semibold text-[var(--color-brown-deepest)] transition hover:brightness-105 shadow-md cursor-pointer disabled:opacity-60"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-gold-soft) 0%, var(--color-gold) 100%)",
                  }}
                >
                  <span>לתיאום שיחת התאמה</span>
                  <ArrowLeft size={16} className="rtl:rotate-0" />
                </button>

                {/* Subtle Divider */}
                <div className="flex items-center gap-3 pt-2 text-[12px] text-[rgba(250,243,234,0.55)]">
                  <span className="flex-1 h-px bg-[rgba(212,165,116,0.18)]" />
                  <span>או</span>
                  <span className="flex-1 h-px bg-[rgba(212,165,116,0.18)]" />
                </div>

                {/* Secondary Direct Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] border border-[#25D366]/60 text-[#25D366] hover:bg-[#25D366]/10 transition"
                  >
                    <MessageCircle size={15} />
                    <span>וואטסאפ ישיר</span>
                  </a>

                  <a
                    href="tel:0528248872"
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] border border-[var(--color-gold)]/50 text-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 transition"
                  >
                    <Phone size={15} />
                    <span dir="ltr" className="tnum">052-8248872</span>
                  </a>
                </div>

                {/* Micro info footer inside card */}
                <div className="pt-3 border-t border-[rgba(212,165,116,0.18)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[rgba(250,243,234,0.65)] font-light">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-[var(--color-gold)]" />
                    מושב מיטב 202, עמק יזרעאל / גלבוע
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} className="text-[var(--color-gold)]" />
                    א׳–ש׳: 09:00–20:30
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Side 2: Living Video with Seamless Gradient Bleed (order-2: left side in RTL) */}
          <div className="order-2 relative min-h-[280px] sm:min-h-[340px] md:min-h-[480px] bg-[#2a170d] overflow-hidden">
            {/* Preloaded poster image ensures zero blank flash while video loads */}
            <Image
              src="/vids/puppy_poster.webp"
              alt="גור כלבים מתוק במתחם האילוף במושב מיטב"
              fill
              className="object-cover object-[center_35%] pointer-events-none"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            {/* Ambient living video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/vids/puppy_poster.webp"
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-[center_35%] pointer-events-none"
            >
              <source src="/vids/puppy.mp4" type="video/mp4" />
            </video>

            {/* Mobile vertical gradient: blends from solid #482C1A at top into video */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none md:hidden"
              style={{
                background:
                  "linear-gradient(to bottom, #482C1A 0%, rgba(72,44,26,0.55) 20%, transparent 60%)",
              }}
            />

            {/* Desktop horizontal gradient (RTL: to left, from solid #482C1A at right seam to transparent) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none hidden md:block"
              style={{
                background:
                  "linear-gradient(to left, #482C1A 0%, rgba(72,44,26,0.6) 22%, transparent 65%)",
              }}
            />

            {/* Overlay Location Badge */}
            <div className="absolute bottom-5 inset-inline-end-5 glass-strip rounded-xl px-3.5 py-2 text-[var(--color-cream)] text-[12px] flex items-center gap-2 pointer-events-none shadow-md z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" />
              <MapPin size={14} className="text-[var(--color-gold)]" />
              <span>מתחם ופנסיון במושב מיטב</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
