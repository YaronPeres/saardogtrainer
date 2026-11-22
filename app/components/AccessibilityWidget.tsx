"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Contrast,
  Droplet,
  ZoomIn,
  ZoomOut,
  Type,
  Keyboard,
  Link2,
  MousePointer,
  Pause,
  AlignJustify,
  ImageOff,
  Volume2,
  RotateCcw,
  X,
} from "lucide-react";

interface AccessibilityState {
  highContrast: boolean;
  monochrome: boolean;
  fontSize: number; // -2 (-15%), -1 (-8%), 0 (default), 1 (+15%), 2 (+30%), 3 (+45%)
  readableFont: boolean;
  keyboardNav: boolean;
  highlightLinks: boolean;
  largeCursor: boolean;
  readingBar: boolean;
  stopAnimations: boolean;
  hideImages: boolean;
  screenReader: boolean;
}

const DEFAULT_STATE: AccessibilityState = {
  highContrast: false,
  monochrome: false,
  fontSize: 0,
  readableFont: false,
  keyboardNav: false,
  highlightLinks: false,
  largeCursor: false,
  readingBar: false,
  stopAnimations: false,
  hideImages: false,
  screenReader: false,
};

const STORAGE_KEY = "saar_accessibility_settings_v1";

const FONT_SCALES: Record<number, number> = {
  [-2]: 0.85,
  [-1]: 0.92,
  0: 1,
  1: 1.15,
  2: 1.3,
  3: 1.45,
};

const FONT_LABELS: Record<number, string> = {
  [-2]: "-15%",
  [-1]: "-8%",
  0: "100%",
  1: "+15%",
  2: "+30%",
  3: "+45%",
};

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "SVG",
  "PATH",
  "CIRCLE",
  "LINE",
  "RECT",
  "POLYGON",
  "POLYLINE",
  "IMG",
  "PICTURE",
  "SOURCE",
  "BR",
  "HR",
]);

function applySiteFontScale(level: number) {
  if (typeof document === "undefined") return;
  const clamped = Math.max(-2, Math.min(3, level));
  const scale = FONT_SCALES[clamped] ?? 1;

  // Target site content only — keep the accessibility widget stable and readable
  const roots = document.querySelectorAll<HTMLElement>(
    "header, main, footer, #mobile-nav-drawer"
  );
  const targets: HTMLElement[] = [];

  roots.forEach((root) => {
    targets.push(root);
    root.querySelectorAll<HTMLElement>("*").forEach((el) => {
      if (SKIP_TAGS.has(el.tagName) || el.closest("svg")) return;
      targets.push(el);
    });
  });

  if (clamped === 0) {
    targets.forEach((el) => {
      if (el.dataset.accBaseFs) {
        el.style.removeProperty("font-size");
        delete el.dataset.accBaseFs;
      }
    });
    return;
  }

  // If any newly mounted elements lack a base snapshot, temporarily strip inline overrides
  // synchronously in the same frame so inherited computed sizes are measured 100% unscaled.
  const hasUnsnapshotted = targets.some((el) => !el.dataset.accBaseFs);
  if (hasUnsnapshotted) {
    targets.forEach((el) => {
      if (el.dataset.accBaseFs) {
        el.style.removeProperty("font-size");
      }
    });
    targets.forEach((el) => {
      if (!el.dataset.accBaseFs) {
        const computed = parseFloat(window.getComputedStyle(el).fontSize);
        if (Number.isFinite(computed) && computed > 0) {
          el.dataset.accBaseFs = String(computed);
        }
      }
    });
  }

  // Apply exact scaled pixel size to all site typography (px, rem, clamp alike)
  targets.forEach((el) => {
    const base = parseFloat(el.dataset.accBaseFs || "");
    if (Number.isFinite(base) && base > 0) {
      el.style.setProperty(
        "font-size",
        `${(base * scale).toFixed(2)}px`,
        "important"
      );
    }
  });
}

export default function AccessibilityWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<AccessibilityState>(DEFAULT_STATE);
  const [readingBarY, setReadingBarY] = useState<number>(150);
  const [announcement, setAnnouncement] = useState<string>("");
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Sync state to <html> class list and localStorage
  const applyState = useCallback((s: AccessibilityState) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;

    // 1. High contrast
    root.classList.toggle("acc-high-contrast", s.highContrast);

    // 2. Monochrome
    root.classList.toggle("acc-monochrome", s.monochrome);

    // 3. Font Size (applied directly to site content so px & rem both scale cleanly)
    applySiteFontScale(s.fontSize);

    // 4. Readable Font
    root.classList.toggle("acc-readable-font", s.readableFont);

    // 5. Keyboard Navigation
    root.classList.toggle("acc-keyboard-nav", s.keyboardNav);

    // 6. Highlight Links
    root.classList.toggle("acc-highlight-links", s.highlightLinks);

    // 7. Large Cursor
    root.classList.toggle("acc-large-cursor", s.largeCursor);

    // 8. Stop Animations
    root.classList.toggle("acc-stop-animations", s.stopAnimations);

    // 9. Hide Images
    root.classList.toggle("acc-hide-images", s.hideImages);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch {
      // localStorage may fail in restricted/private modes
    }
  }, []);

  // Load saved state on initial mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AccessibilityState;
        setState(parsed);
        applyState(parsed);
      }
    } catch {
      // ignore
    }
  }, [applyState]);

  // Keep dynamic content (FAQ accordions, BehaviorFilter, Mobile drawer) and route changes scaled
  useEffect(() => {
    applySiteFontScale(state.fontSize);
    if (state.fontSize === 0) return;

    let rafId: number | null = null;
    const observer = new MutationObserver((mutations) => {
      const hasRelevantAddition = mutations.some(
        (m) =>
          m.addedNodes.length > 0 &&
          !(m.target instanceof Element && m.target.closest("#accessibility-modal"))
      );
      if (!hasRelevantAddition) return;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        applySiteFontScale(state.fontSize);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [state.fontSize, pathname]);

  // Track mouse for reading bar
  useEffect(() => {
    if (!state.readingBar) return;
    const handleMouseMove = (e: MouseEvent) => {
      setReadingBarY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [state.readingBar]);

  // Focus trapping and keyboard management when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;
    if (!modal) return;

    const focusableSelector =
      'button:not([disabled]), a[href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusables = Array.from(
      modal.querySelectorAll<HTMLElement>(focusableSelector)
    );
    const firstElement = focusables[0];
    firstElement?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (e.key === "Tab") {
        const currentFocusables = Array.from(
          modal.querySelectorAll<HTMLElement>(focusableSelector)
        );
        const first = currentFocusables[0];
        const last = currentFocusables[currentFocusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || document.activeElement === modal) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const updateOption = <K extends keyof AccessibilityState>(
    key: K,
    value: AccessibilityState[K],
    announceText: string
  ) => {
    setState((prev) => {
      const next = { ...prev, [key]: value };
      applyState(next);
      return next;
    });
    setAnnouncement(announceText);
  };

  const resetAll = () => {
    setState(DEFAULT_STATE);
    applyState(DEFAULT_STATE);
    setAnnouncement("כל הגדרות הנגישות אופסו לברירת המחדל");
  };

  const hasAnyActive =
    state.highContrast ||
    state.monochrome ||
    state.fontSize !== 0 ||
    state.readableFont ||
    state.keyboardNav ||
    state.highlightLinks ||
    state.largeCursor ||
    state.readingBar ||
    state.stopAnimations ||
    state.hideImages ||
    state.screenReader;

  return (
    <>
      {/* Screen Reader Live Announcement */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* Reading Bar Guide */}
      {state.readingBar && (
        <div
          className="fixed left-0 right-0 h-10 bg-yellow-400/25 border-y-2 border-yellow-600/70 pointer-events-none z-[9999]"
          style={{ top: `${readingBarY - 20}px` }}
          aria-hidden="true"
        />
      )}

      {/* Floating Trigger Button (Bottom Left, Orange Wheelchair Symbol) */}
      <button
        id="accessibility-trigger"
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="accessibility-modal"
        aria-label={isOpen ? "סגירת תפריט נגישות" : "פתיחת תפריט נגישות (תקן ת\"י 5568)"}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-[#D04918] hover:bg-[#B83E12] text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center border-2 border-white focus:outline-none focus:ring-4 focus:ring-[#D04918]/40"
      >
        {/* Official Universal Wheelchair Symbol */}
        <svg
          className="w-7 h-7 fill-white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
          <circle cx="12" cy="4" r="2" />
          <path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.72-.34-1.61-.26-2.26.23l-3.32 2.5c-.39.29-.62.74-.62 1.22v4.76h2v-4.07l1.78-1.34L9.1 19.04c-.11.51.05 1.04.42 1.39.49.46 1.23.51 1.77.12l4.89-3.51c.36-.26.58-.68.58-1.13V13h2.24zM10 13c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
        </svg>

        {hasAnyActive && (
          <span
            className="absolute top-0 right-0 w-4 h-4 rounded-full bg-yellow-300 border-2 border-white"
            title="הגדרות נגישות פעילות"
          />
        )}
      </button>

      {/* Accessibility Menu Drawer / Modal */}
      {isOpen && (
        <div
          id="accessibility-modal"
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="acc-menu-title"
          className="fixed bottom-24 left-4 sm:left-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[82vh] bg-white text-gray-900 rounded-3xl shadow-2xl border-2 border-[#D04918]/30 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          dir="rtl"
        >
          {/* Header: Title on Right, Close (X) on Left (RTL) */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70 shrink-0">
            <h2
              id="acc-menu-title"
              className="text-lg font-bold text-gray-900 font-sans"
            >
              תפריט נגישות
            </h2>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="סגירת תפריט נגישות"
              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-200/70 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-4 overflow-y-auto space-y-5 flex-1 text-right">
            {/* Category 1: ראייה */}
            <div>
              <div className="text-xs font-bold text-gray-500 mb-2 px-1">ראייה</div>
              <div className="grid grid-cols-2 gap-2.5">
                {/* 1.1 ניגודיות גבוהה */}
                <button
                  type="button"
                  onClick={() =>
                    updateOption(
                      "highContrast",
                      !state.highContrast,
                      state.highContrast ? "ניגודיות גבוהה כובתה" : "ניגודיות גבוהה הופעלה"
                    )
                  }
                  aria-pressed={state.highContrast}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.highContrast
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <Contrast className="w-5 h-5 text-gray-700" />
                  <span>ניגודיות גבוהה</span>
                </button>

                {/* 1.2 מונוכרום */}
                <button
                  type="button"
                  onClick={() =>
                    updateOption(
                      "monochrome",
                      !state.monochrome,
                      state.monochrome ? "מצב מונוכרום כובה" : "מצב מונוכרום הופעל"
                    )
                  }
                  aria-pressed={state.monochrome}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.monochrome
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <Droplet className="w-5 h-5 text-gray-700" />
                  <span>מונוכרום</span>
                </button>

                {/* 1.3 הגדלת גופן */}
                <button
                  type="button"
                  onClick={() => {
                    const nextSize = Math.min(3, state.fontSize + 1);
                    updateOption(
                      "fontSize",
                      nextSize,
                      nextSize === 0
                        ? "גודל הגופן הוחזר לברירת המחדל"
                        : `גודל גופן הוגדל (${FONT_LABELS[nextSize]})`
                    );
                  }}
                  aria-pressed={state.fontSize > 0}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.fontSize > 0
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <ZoomIn className="w-5 h-5 text-gray-700" />
                  <span>
                    הגדלת גופן {state.fontSize > 0 ? `(${FONT_LABELS[state.fontSize]})` : ""}
                  </span>
                </button>

                {/* 1.4 הקטנת גופן */}
                <button
                  type="button"
                  onClick={() => {
                    const nextSize = Math.max(-2, state.fontSize - 1);
                    updateOption(
                      "fontSize",
                      nextSize,
                      nextSize === 0
                        ? "גודל הגופן הוחזר לברירת המחדל"
                        : `גודל גופן הוקטן (${FONT_LABELS[nextSize]})`
                    );
                  }}
                  aria-pressed={state.fontSize < 0}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.fontSize < 0
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <ZoomOut className="w-5 h-5 text-gray-700" />
                  <span>
                    הקטנת גופן {state.fontSize < 0 ? `(${FONT_LABELS[state.fontSize]})` : ""}
                  </span>
                </button>
              </div>

              {/* 1.5 גופן קריא (דיסלקציה) */}
              <button
                type="button"
                onClick={() =>
                  updateOption(
                    "readableFont",
                    !state.readableFont,
                    state.readableFont ? "גופן קריא כובה" : "גופן קריא הופעל"
                  )
                }
                aria-pressed={state.readableFont}
                className={`mt-2.5 w-full p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                  state.readableFont
                    ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                }`}
              >
                <Type className="w-5 h-5 text-gray-700" />
                <span>גופן קריא (דיסלקציה)</span>
              </button>
            </div>

            {/* Category 2: מוטוריקה */}
            <div>
              <div className="text-xs font-bold text-gray-500 mb-2 px-1">מוטוריקה</div>
              <div className="grid grid-cols-2 gap-2.5">
                {/* 2.1 ניווט מקלדת */}
                <button
                  type="button"
                  onClick={() =>
                    updateOption(
                      "keyboardNav",
                      !state.keyboardNav,
                      state.keyboardNav ? "הדגשת פוקוס מקלדת כובתה" : "הדגשת פוקוס מקלדת הופעלה"
                    )
                  }
                  aria-pressed={state.keyboardNav}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.keyboardNav
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <Keyboard className="w-5 h-5 text-gray-700" />
                  <span>ניווט מקלדת</span>
                </button>

                {/* 2.2 הדגשת קישורים */}
                <button
                  type="button"
                  onClick={() =>
                    updateOption(
                      "highlightLinks",
                      !state.highlightLinks,
                      state.highlightLinks ? "הדגשת קישורים כובתה" : "הדגשת קישורים הופעלה"
                    )
                  }
                  aria-pressed={state.highlightLinks}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.highlightLinks
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <Link2 className="w-5 h-5 text-gray-700" />
                  <span>הדגשת קישורים</span>
                </button>
              </div>

              {/* 2.3 סמן גדול */}
              <button
                type="button"
                onClick={() =>
                  updateOption(
                    "largeCursor",
                    !state.largeCursor,
                    state.largeCursor ? "סמן גדול כובה" : "סמן גדול הופעל"
                  )
                }
                aria-pressed={state.largeCursor}
                className={`mt-2.5 w-full p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                  state.largeCursor
                    ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                }`}
              >
                <MousePointer className="w-5 h-5 text-gray-700" />
                <span>סמן גדול</span>
              </button>
            </div>

            {/* Category 3: קוגניציה */}
            <div>
              <div className="text-xs font-bold text-gray-500 mb-2 px-1">קוגניציה</div>
              <div className="grid grid-cols-2 gap-2.5">
                {/* 3.1 פס קריאה */}
                <button
                  type="button"
                  onClick={() =>
                    updateOption(
                      "readingBar",
                      !state.readingBar,
                      state.readingBar ? "פס קריאה כובה" : "פס קריאה הופעל"
                    )
                  }
                  aria-pressed={state.readingBar}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.readingBar
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <AlignJustify className="w-5 h-5 text-gray-700" />
                  <span>פס קריאה</span>
                </button>

                {/* 3.2 עצירת אנימציות */}
                <button
                  type="button"
                  onClick={() =>
                    updateOption(
                      "stopAnimations",
                      !state.stopAnimations,
                      state.stopAnimations ? "אנימציות הופעלו מחדש" : "אנימציות ותנועה נעצרו"
                    )
                  }
                  aria-pressed={state.stopAnimations}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                    state.stopAnimations
                      ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <Pause className="w-5 h-5 text-gray-700" />
                  <span>עצירת אנימציות</span>
                </button>
              </div>

              {/* 3.3 הסתרת תמונות */}
              <button
                type="button"
                onClick={() =>
                  updateOption(
                    "hideImages",
                    !state.hideImages,
                    state.hideImages ? "תמונות מוצגות" : "תמונות הוסתרו לקריאה נקייה"
                  )
                }
                aria-pressed={state.hideImages}
                className={`mt-2.5 w-full p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                  state.hideImages
                    ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                }`}
              >
                <ImageOff className="w-5 h-5 text-gray-700" />
                <span>הסתרת תמונות</span>
              </button>
            </div>

            {/* Category 4: קורא מסך */}
            <div>
              <div className="text-xs font-bold text-gray-500 mb-2 px-1">קורא מסך</div>
              <button
                type="button"
                onClick={() =>
                  updateOption(
                    "screenReader",
                    !state.screenReader,
                    state.screenReader ? "מצב קורא מסך כובה" : "מצב קורא מסך הופעל עם הנחיות קוליות מורחבות"
                  )
                }
                aria-pressed={state.screenReader}
                className={`w-full p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all text-xs font-medium cursor-pointer ${
                  state.screenReader
                    ? "border-2 border-[#D04918] bg-orange-50/70 text-[#D04918] font-bold shadow-xs"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50/50"
                }`}
              >
                <Volume2 className="w-5 h-5 text-gray-700" />
                <span>התאמה לקורא מסך</span>
              </button>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="p-3 bg-gray-50/90 border-t border-gray-100 flex flex-col gap-2 shrink-0">
            {/* Reset Button */}
            <button
              type="button"
              onClick={resetAll}
              disabled={!hasAnyActive}
              className={`w-full py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                hasAnyActive
                  ? "bg-white border-gray-300 text-gray-800 hover:bg-gray-100 cursor-pointer shadow-xs"
                  : "bg-gray-100/60 border-transparent text-gray-400 cursor-not-allowed"
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>איפוס הגדרות</span>
            </button>

            {/* Legal / Policy Links */}
            <div className="flex items-center justify-center gap-3 text-[11px] text-gray-500 pt-1">
              <Link
                href="/accessibility/"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#D04918] underline underline-offset-2"
              >
                הצהרת נגישות
              </Link>
              <span>•</span>
              <Link
                href="/privacy/"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#D04918] underline underline-offset-2"
              >
                מדיניות פרטיות
              </Link>
              <span>•</span>
              <Link
                href="/terms/"
                onClick={() => setIsOpen(false)}
                className="hover:text-[#D04918] underline underline-offset-2"
              >
                תקנון האתר
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
