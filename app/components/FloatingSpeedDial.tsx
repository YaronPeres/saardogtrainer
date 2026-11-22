"use client";

import { useEffect, useState, useRef } from "react";
import { 
  Phone, 
  MessageCircle, 
  Navigation, 
  Calendar, 
  X, 
  Plus 
} from "lucide-react";

export default function FloatingSpeedDial() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <aside
      className="fixed bottom-6 right-6 z-25 flex flex-col-reverse items-center gap-3"
      aria-label="תפריט פעולות מהיר"
    >
      {/* Main Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "סגירת תפריט יצירת קשר" : "פתיחת תפריט יצירת קשר מהיר"}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 cursor-pointer border-2 border-white/40 ${
          isOpen
            ? "bg-[var(--color-brown-deepest)] text-white rotate-90"
            : "bg-[#25d366] text-white hover:scale-105 animate-bounce-subtle"
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </button>

      {/* Speed Dial Actions (Revealed when open) */}
      {isOpen && (
        <div className="flex flex-col-reverse items-center gap-2.5 animate-fadeIn">
          {/* Action 1: WhatsApp */}
          <a
            href="https://wa.me/972528248872?text=%D7%94%D7%99%D7%99%20%D7%A1%D7%A2%D7%A8%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%AA%D7%99%D7%99%D7%A2%D7%A5%20%D7%90%D7%99%D7%AA%D7%9A"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="שליחת וואטסאפ ישיר לסער"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white text-[var(--color-brown-deepest)] shadow-lg hover:shadow-xl border border-[var(--color-border-soft)] hover:bg-[var(--color-warm)] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-xs">
              <MessageCircle className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold whitespace-nowrap pl-1">
              וואטסאפ מהיר
            </span>
          </a>

          {/* Action 2: Phone call */}
          <a
            href="tel:0528248872"
            aria-label="חיוג טלפוני ישיר לסער 052-824-8872"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white text-[var(--color-brown-deepest)] shadow-lg hover:shadow-xl border border-[var(--color-border-soft)] hover:bg-[var(--color-warm)] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--color-brown)] text-white flex items-center justify-center shadow-xs">
              <Phone className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold whitespace-nowrap pl-1">
              חיוג 052-824-8872
            </span>
          </a>

          {/* Action 3: Waze navigation */}
          <a
            href="https://waze.com/ul?q=%D7%9E%D7%99%D7%98%D7%91%20202"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ניווט בוויז למתחם במושב מיטב 202"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white text-[var(--color-brown-deepest)] shadow-lg hover:shadow-xl border border-[var(--color-border-soft)] hover:bg-[var(--color-warm)] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shadow-xs">
              <Navigation className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold whitespace-nowrap pl-1">
              ניווט ב-Waze
            </span>
          </a>

          {/* Action 4: Quick form scroll */}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            aria-label="מעבר לטופס יצירת קשר"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white text-[var(--color-brown-deepest)] shadow-lg hover:shadow-xl border border-[var(--color-border-soft)] hover:bg-[var(--color-warm)] transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--color-gold)] text-[var(--color-brown-deepest)] flex items-center justify-center shadow-xs">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold whitespace-nowrap pl-1">
              השארת פרטים
            </span>
          </a>
        </div>
      )}
    </aside>
  );
}

