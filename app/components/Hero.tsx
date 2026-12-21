import Image from "next/image";
import { ArrowLeft, Star, Award, HeartHandshake } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="pt-3 pb-4 lg:pt-4 lg:pb-6 min-h-[100svh] lg:min-h-[calc(100svh-96px)] flex flex-col"
      id="hero"
    >
      <div className="snz-container flex-1 flex flex-col">
        {/* Main Panoramic Box: Dynamically fills all remaining viewport height above narrative + CTAs */}
        <div className="relative flex-1 min-h-[420px] lg:min-h-[440px] max-h-[700px] rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-lift)] flex flex-col justify-between px-4 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:px-14 lg:py-12">
          {/* Background Media: Living Video with Instant Poster Fallback (Flipped horizontally for perfect RTL balance) */}
          <div
            className="absolute inset-0 z-0 bg-[#20150e] overflow-hidden"
            style={{ transform: "scaleX(-1)" }}
          >
            {/* Preloaded poster image ensures zero blank flash while video loads */}
            <Image
              src="/vids/new_poster.webp"
              alt="מרחב כפרי פתוח וכלב רועים במושב מיטב"
              fill
              priority
              className="snz-hero-media pointer-events-none"
              sizes="100vw"
            />
            {/* Ambient living video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/vids/new_poster.webp"
              preload="auto"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full snz-hero-media pointer-events-none"
            >
              <source src="/vids/new.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Dual Overlays for contrast & elegance */}
          <div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{
              background:
                "linear-gradient(180deg, rgba(32, 21, 14, 0.72) 0%, rgba(32, 21, 14, 0.35) 45%, rgba(32, 21, 14, 0.88) 100%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 40%, rgba(28, 17, 10, 0.45) 100%)",
            }}
          />

          {/* Top Row / Kicker */}
          <div className="relative z-10">
            <div className="caption text-[var(--color-gold-soft)] text-[11px] md:text-[12px] mb-3 [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]">
              סער אילוף כלבים · עפולה, עמק יזרעאל והעמקים
            </div>
            <h1 className="serif text-[clamp(40px,7vw,82px)] leading-[1.04] m-0 text-[var(--color-cream)] font-normal max-w-[720px] [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
              <span className="block">תקשורת ברורה.</span>
              <span className="block italic text-[var(--color-gold-soft)] font-medium">
                בית שקט.
              </span>
            </h1>
          </div>

          {/* Bottom Row / Stats Badges on Hero */}
          <div className="relative z-10 pt-6 lg:pt-8">
            <div className="flex flex-wrap gap-2.5 md:gap-3.5 self-start">
              {/* Badge 1 - Spa Site Style */}
              <a
                href="#reviews"
                className="glass-strip rounded-xl px-3.5 py-2 md:px-4 md:py-2.5 text-[var(--color-cream)] flex items-center gap-2 hover:bg-white/15 transition-all"
                aria-label="מעבר להמלצות ודירוג Google (52 ביקורות בדירוג 5.0)"
              >
                <Star
                  size={15}
                  className="text-[var(--color-gold)] fill-[var(--color-gold)] shrink-0"
                />
                <span className="serif tnum text-[17px] md:text-[19px] font-bold">
                  5.0
                </span>
                <span className="text-[10px] md:text-[11px] text-[var(--color-gold-soft)] tracking-wider">
                  דירוג גוגל (52 ביקורות)
                </span>
              </a>

              {/* Badge 2 */}
              <div className="glass-strip rounded-xl px-3.5 py-2 md:px-4 md:py-2.5 text-[var(--color-cream)] flex items-center gap-2">
                <Award size={16} className="text-[var(--color-gold)] shrink-0" />
                <span className="serif text-[15px] md:text-[16px] font-medium">
                  3 שנות ניסיון
                </span>
                <span className="text-[var(--color-gold-soft)]/70" aria-hidden="true">·</span>
                <span className="text-[10px] md:text-[11px] text-[var(--color-gold-soft)] tracking-wider">
                  185+ כלבים שליוויתי
                </span>
              </div>

              {/* Badge 3 */}
              <div className="glass-strip rounded-xl px-3.5 py-2 md:px-4 md:py-2.5 text-[var(--color-cream)] flex items-center gap-2">
                <HeartHandshake size={16} className="text-[var(--color-gold)] shrink-0" />
                <span className="serif text-[15px] md:text-[16px] font-medium">
                  100% יחס אישי
                </span>
                <span className="text-[var(--color-gold-soft)]/70" aria-hidden="true">·</span>
                <span className="text-[10px] md:text-[11px] text-[var(--color-gold-soft)] tracking-wider">
                  ללא Copy-Paste
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative & Dual CTA under hero */}
        <div className="pt-5 pb-2 lg:pt-6 lg:pb-2 text-center max-w-[700px] mx-auto shrink-0">
          <p className="text-base md:text-[17px] leading-[1.75] text-[var(--color-deep)] mb-6 font-normal">
            מפסיקים לנהל בעיות. מתחילים להוביל. אילוף כלבים מקצועי בגישה מאוזנת - בסביבת המחיה הטבעית של הכלב או בפנסיון בוטיק ביתי. טיול רגוע ברצועה רפויה, כניסת אורחים בלי בלגן ובית שקט.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center sm:items-start">
            <div className="flex flex-col items-center">
              <a href="#contact" className="btn btn-primary text-[15px] !py-3 !px-7">
                לתיאום שיחת התאמה
              </a>
              <span className="text-xs text-[var(--color-brown)]/80 mt-2 font-normal max-w-[280px] leading-snug">
                שיחה טלפונית קצרה ללא התחייבות לבדיקת התאמה לתהליך
              </span>
            </div>
            <a
              href="#services"
              className="btn btn-outline text-[15px] !py-3 !px-6"
            >
              הכירו את מסלולי האילוף
              <ArrowLeft size={16} className="rtl:rotate-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
