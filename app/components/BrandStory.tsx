"use client";

import Image from "next/image";
import { Award, ShieldCheck, Heart } from "lucide-react";
import { GoldUnderlineKicker, ScrollReveal } from "./ScrollMotion";

export default function BrandStory() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-[var(--color-deep-bg)] text-[var(--color-cream)] overflow-hidden"
      aria-label="מי אני והגישה שלי - סער אילוף כלבים"
    >
      {/* Subtle background ambient light */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[var(--color-gold)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-[var(--color-brown)]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="snz-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Column (7 cols on lg) */}
          <ScrollReveal className="lg:col-span-7">
            <article
              tabIndex={0}
              role="region"
              aria-label="מי אני והגישה שלי - סער אילוף כלבים"
              onFocus={(e) => {
                const target = e.currentTarget;
                requestAnimationFrame(() => {
                  target.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                    inline: "nearest",
                  });
                });
              }}
              className="rounded-3xl p-5 sm:p-6 -mx-2 sm:-mx-6 scroll-my-[24vh] transition-all focus:outline-none"
            >
              {/* Tag */}
              <div className="mb-6">
                <GoldUnderlineKicker>מי אני והגישה שלי</GoldUnderlineKicker>
              </div>

              {/* Main Headline */}
              <h2 className="serif text-3xl md:text-5xl font-bold text-[var(--color-cream)] leading-tight tracking-tight mb-6">
                אילוף, תקשורת, תוצאות - בגובה העיניים ועם גבולות ברורים
              </h2>

              {/* Paragraphs */}
              <div className="space-y-3 text-[15.5px] md:text-[15px] text-[var(--color-cream)]/85 font-normal leading-[1.65] mb-8">
                <p>
                  נעים מאוד - אני <strong className="text-[var(--color-gold)] font-medium">סער איזנבוים</strong>. החיבור שלי לכלבים התחיל כאהבה גדולה, והפך למקצוע שלמדתי והתמחיתי בו לעומק. היום אני מאלף כלבים מוסמך בגישה מאוזנת עם 3 שנות ניסיון וליווי של 185+ כלבים - מגורים ועד מקרים מורכבים.
                </p>
                <p>
                  הגישה שלי מבוססת על תקשורת ברורה, גבולות והתאמה אישית לכל כלב ולכל משפחה. הבית הוא מקדש של רוגע ומסגרת, וגבול ברור מייצר חופש עתידי - גם לכלב וגם לכם.
                </p>
                <p>
                  בנוסף לעבודה בשטח ובבתי הלקוחות, הקמתי במושב מיטב פנסיון חופשה ואילוף בוטיקי שמשמש כמרחב משלים לתהליכי אילוף ושהות בטוחה ומפוקחת.
                </p>
              </div>

              {/* Trust Badges Row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/30 flex items-center justify-center text-[var(--color-gold)] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="serif text-lg font-bold text-[var(--color-cream)]">גישה מאוזנת</div>
                    <div className="text-xs text-[var(--color-gold-soft)]/90 font-medium">תקשורת, גבולות ותוצאות</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/30 flex items-center justify-center text-[var(--color-gold)] shrink-0">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="serif text-lg font-bold text-[var(--color-cream)]">3 שנות ניסיון</div>
                    <div className="text-xs text-[var(--color-gold-soft)]/90 font-medium">185+ כלבים שליוויתי</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/30 flex items-center justify-center text-[var(--color-gold)] shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="serif text-lg font-bold text-[var(--color-cream)]">מגורים ועד מקרי קצה</div>
                    <div className="text-xs text-[var(--color-gold-soft)]/90 font-medium">ניסיון בכל רמות המורכבות</div>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Visual Column: Dual Overlapping Photo Collage (5 cols on lg) */}
          <ScrollReveal delay={120} className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none group">
              {/* Primary Large Image */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20">
                <Image
                  src="/images/DSC02221-1024.webp"
                  alt="סער איזנבוים מאלף כלבים בעבודה בשטח"
                  fill
                  sizes="(min-width: 1024px) 35vw, 90vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-bg)]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 right-5 left-5 text-right">
                  <div className="serif text-lg font-bold text-white">סער אילוף כלבים</div>
                  <div className="text-xs text-[var(--color-gold)]">מאלף כלבים מוסמך בגישה מאוזנת</div>
                </div>
              </div>

              {/* Secondary Overlapping Small Card */}
              <div className="absolute -bottom-8 -left-6 sm:-left-8 w-44 sm:w-52 aspect-square rounded-2xl overflow-hidden shadow-2xl border-2 border-[var(--color-gold)] hidden sm:block">
                <Image
                  src="/images/DSC02221-480.webp"
                  alt="אימון כלבים במרחב הכפרי במושב מיטב"
                  fill
                  sizes="220px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[var(--color-deep-bg)]/30" />
              </div>

              {/* Floating Gold Seal Badge (Spa float + ambient-pulse) */}
              <div className="float ambient-pulse absolute -top-6 -left-4 sm:-left-6 w-28 h-28 rounded-full bg-[var(--color-gold)] text-[var(--color-brown-deepest)] p-2 shadow-2xl flex flex-col items-center justify-center text-center border-4 border-[var(--color-deep-bg)]">
                <ShieldCheck className="w-5 h-5 mb-0.5" />
                <span className="serif text-xs font-bold leading-tight">פנסיון בוטיק</span>
                <span className="caption text-[9px] tracking-normal opacity-80">ממוזג ומפוקח</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
