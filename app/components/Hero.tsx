import Image from "next/image";
import { ArrowLeft, Star, ShieldCheck, HeartHandshake } from "lucide-react";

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
              סער מאלף כלבים · מושב מיטב, עפולה והעמקים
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
                <ShieldCheck size={16} className="text-[var(--color-gold)]" />
                <span className="serif text-[15px] md:text-[16px] font-medium">
                  פנסיון בוטיק ממוזג
                </span>
                <span className="text-[10px] md:text-[11px] text-[var(--color-gold-soft)] tracking-wider">
                  במושב מיטב
                </span>
              </div>

              {/* Badge 3 */}
              <div className="glass-strip rounded-xl px-3.5 py-2 md:px-4 md:py-2.5 text-[var(--color-cream)] flex items-center gap-2">
                <HeartHandshake size={16} className="text-[var(--color-gold)]" />
                <span className="serif text-[15px] md:text-[16px] font-medium">
                  100% יחס אישי
                </span>
                <span className="text-[10px] md:text-[11px] text-[var(--color-gold-soft)] tracking-wider">
                  ללא Copy-Paste
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative & Dual CTA under hero */}
        <div className="pt-5 pb-2 lg:pt-6 lg:pb-2 text-center max-w-[700px] mx-auto shrink-0">
          <p className="text-[15px] md:text-[17px] leading-[1.7] text-[var(--color-deep)] mb-5 lg:mb-6 font-normal">
            אילוף כלבים מקצועי בסביבת המחיה הטבעית או בפנסיון בוטיק ממוזג
            ומפוקח. חינוך גורים, פתרון בעיות התנהגות מורכבות, וליווי שמחזיר את
            הביטחון, ההבנה והרוגע לכל המשפחה.
          </p>

          <div className="flex flex-wrap gap-3.5 justify-center items-center">
            <a href="#contact" className="btn btn-primary text-[15px] !py-3 !px-7">
              קבעו שיחת אבחון חינם
            </a>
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
