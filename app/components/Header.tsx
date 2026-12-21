"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Compass,
  Sparkles,
  HeartHandshake,
  Award,
  Star,
  HelpCircle,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";

interface HeaderProps {
  onBookClick?: () => void;
  overlayHero?: boolean;
}

interface NavLinkItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const RIGHT_NAV_LINKS: NavLinkItem[] = [
  { label: "תהליך האילוף", href: "/#process", icon: Compass },
  { label: "שירותים", href: "/#services", icon: Sparkles },
  { label: "הסיפור שלי", href: "/#about", icon: HeartHandshake },
  { label: "למה אני", href: "/#why-us", icon: Award },
];

const LEFT_NAV_LINKS: NavLinkItem[] = [
  { label: "המלצות", href: "/#reviews", icon: Star },
  { label: "שאלות נפוצות", href: "/#faq", icon: HelpCircle },
  { label: "צור קשר", href: "/#contact", icon: Phone },
];

const ALL_NAV_LINKS: NavLinkItem[] = [...RIGHT_NAV_LINKS, ...LEFT_NAV_LINKS];

const WHATSAPP_URL =
  "https://wa.me/972528248872?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%A1%D7%A2%D7%A8%2C%20%D7%90%D7%A0%D7%99%20%D7%A4%D7%95%D7%A0%D7%94%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A4%D7%A8%D7%98%D7%99%D7%9D";

export default function Header({ onBookClick, overlayHero = false }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const isOverHero = overlayHero && !isScrolled && !mobileMenuOpen;

  // Sync sticky header elevation cleanly on scroll without changing box height
  useEffect(() => {
    const handleScroll = () => {
      const scrollY =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsScrolled(scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("touchmove", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchmove", handleScroll);
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Track currently visible section for accessible navigation state
  useEffect(() => {
    const sectionIds = ALL_NAV_LINKS.map((item) => item.href.replace(/^\/?#/, ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`/#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Escape-to-close, body scroll lock, and airtight focus trap when drawer opens
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableSelector =
      'a[href]:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    // Focus the first link in the drawer when opened
    const drawerLinks = drawerRef.current
      ? Array.from(drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector))
      : [];
    const firstLink = drawerLinks[0];
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === "Tab") {
        const toggleBtn = menuButtonRef.current;
        const currentDrawerElements = drawerRef.current
          ? Array.from(drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector))
          : [];
        
        // Full trap set includes the header toggle close button + drawer elements
        const allTrapElements = [toggleBtn, ...currentDrawerElements].filter(
          (el): el is HTMLElement => el !== null
        );

        const first = allTrapElements[0];
        const last = allTrapElements[allTrapElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string, triggerBook = false) => {
    setActiveHref(href);
    setMobileMenuOpen(false);
    if (triggerBook) {
      onBookClick?.();
    }
  };

  return (
    <>
      <header
        className={`${
          overlayHero ? "fixed top-0 inset-x-0 lg:sticky" : "sticky top-0"
        } z-40 transition-all duration-300 ${
          isOverHero
            ? "bg-transparent lg:bg-[var(--color-cream)]"
            : isScrolled
              ? "bg-[var(--color-cream)]/95 backdrop-blur-md shadow-[var(--shadow-soft)]"
              : "bg-[var(--color-cream)]"
        }`}
        role="banner"
      >
        <div className="snz-container relative py-5 md:py-6">
          {/* Mobile & Tablet Bar */}
          <div
            className={`lg:hidden flex items-center justify-between transition-all duration-300 ${
              isOverHero ? "px-4 sm:px-8 pt-2.5" : "px-0 pt-0"
            }`}
          >
            <a
              href="/#hero"
              onClick={() => handleLinkClick("/#hero")}
              className={`flex items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${
                isOverHero
                  ? "w-12 h-12 bg-[var(--color-cream)]/95 p-1 shadow-md border border-[var(--color-gold)]/40"
                  : "w-11 h-11 bg-transparent p-0 shadow-none border border-transparent"
              }`}
              aria-label="סער אילוף כלבים - דף הבית"
            >
              <Image
                src="/logo.webp"
                alt="סער אילוף כלבים"
                width={46}
                height={46}
                priority
                className="object-contain"
              />
            </a>

            <div className="flex items-center gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="שליחת הודעת וואטסאפ לסער"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${
                  isOverHero
                    ? "text-[var(--color-cream)] bg-black/25 backdrop-blur-sm border border-white/25 hover:bg-black/40 focus-visible:ring-[var(--color-gold)]"
                    : "text-[var(--color-brown)] hover:bg-[var(--color-warm)] focus-visible:ring-[var(--color-brown)]"
                }`}
              >
                <MessageCircle size={19} strokeWidth={1.6} aria-hidden="true" />
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 ${
                  isOverHero
                    ? "text-[var(--color-cream)] bg-black/25 backdrop-blur-sm border border-white/25 hover:bg-black/40 focus-visible:ring-[var(--color-gold)]"
                    : "text-[var(--color-brown)] hover:bg-[var(--color-warm)] focus-visible:ring-[var(--color-brown)]"
                }`}
                aria-label={mobileMenuOpen ? "סגור תפריט" : "פתח תפריט"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? (
                  <X size={22} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Symmetric 3-Column Layout with Centered Overlapping Medallion */}
          <div className="hidden lg:grid items-center gap-4 xl:gap-5 grid-cols-[1fr_auto_1fr]">
            {/* Column 1 (Right in RTL): Primary section links */}
            <nav
              className="flex items-center gap-4 xl:gap-6 2xl:gap-7 justify-end text-[14px] whitespace-nowrap"
              aria-label="ניווט ראשי - מדורים"
            >
              {RIGHT_NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleLinkClick(link.href)}
                    className={`transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-cream)] ${
                      isActive
                        ? "text-[var(--color-brown)] font-medium underline decoration-[var(--color-gold)] decoration-2 underline-offset-8"
                        : "text-[var(--color-text)] hover:text-[var(--color-brown)]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Column 2 (Center): Overlapping Circular Logo Medallion */}
            <div className="relative self-stretch w-[134px] xl:w-[144px] 2xl:w-[150px]">
              <a
                href="/#hero"
                aria-label="סער אילוף כלבים - דף הבית"
                onClick={() => handleLinkClick("/#hero")}
                className="flex absolute left-1/2 -translate-x-1/2 top-[10px] group rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)]"
              >
                <span
                  className="relative w-[112px] h-[112px] rounded-full bg-[var(--color-cream)] flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.04]"
                  style={{
                    boxShadow:
                      "0 8px 28px rgba(60,40,23,0.12), 0 2px 8px rgba(60,40,23,0.07)",
                    border: "1px solid var(--color-border-soft)",
                  }}
                >
                  <Image
                    src="/logo.webp"
                    alt="לוגו סער אילוף כלבים"
                    width={92}
                    height={92}
                    priority
                    className="object-contain"
                  />
                  <span
                    className="absolute -inset-2 rounded-full pointer-events-none opacity-60"
                    style={{ border: "1px solid var(--color-gold-soft)" }}
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>

            {/* Column 3 (Left in RTL): Secondary links + Quick Actions */}
            <div className="flex items-center justify-between gap-4 2xl:gap-6">
              <nav
                className="flex items-center gap-4 xl:gap-6 2xl:gap-7 justify-start text-[14px] whitespace-nowrap"
                aria-label="ניווט ראשי - יצירת קשר והמלצות"
              >
                {LEFT_NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => handleLinkClick(link.href)}
                      className={`transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-cream)] ${
                        isActive
                          ? "text-[var(--color-brown)] font-medium underline decoration-[var(--color-gold)] decoration-2 underline-offset-8"
                          : "text-[var(--color-text)] hover:text-[var(--color-brown)]"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="tel:0528248872"
                  aria-label="חיוג ישיר לסער 052-8248872"
                  className="hidden xl:flex w-9 h-9 rounded-full items-center justify-center text-[var(--color-brown)] hover:bg-[var(--color-warm)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)]"
                >
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="שלח וואטסאפ לסער"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--color-brown)] hover:bg-[var(--color-warm)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)]"
                >
                  <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  onClick={() => handleLinkClick("#contact", true)}
                  className="btn btn-primary !py-2.5 !px-5 !text-[13px]"
                >
                  תיאום שיחת התאמה
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Drawer (Sibling of sticky header to prevent backdrop-filter clipping) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          className="fixed inset-0 z-30 lg:hidden bg-[var(--color-cream)] pt-[86px] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="תפריט ניווט נייד"
        >
          <nav
            className="flex-1 min-h-0 overflow-y-auto px-6 py-5 flex flex-col gap-1"
            aria-label="ניווט ראשי"
          >
            {ALL_NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isCurrent = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => handleLinkClick(link.href)}
                  className="group flex items-center gap-4 py-2.5 border-b border-[var(--color-border-soft)] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brown)]"
                >
                  <span
                    className={`flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-colors ${
                      isCurrent
                        ? "bg-[var(--color-brown)] text-[var(--color-cream)]"
                        : "bg-[var(--color-warm)] text-[var(--color-brown)] group-hover:bg-[var(--color-gold-soft)]"
                    }`}
                  >
                    <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="serif text-[21px] text-[var(--color-brown-deepest)]">
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="px-6 pt-5 pb-24 border-t border-[var(--color-border-soft)] flex flex-col gap-3 shrink-0">
            <a
              href="/#contact"
              onClick={() => handleLinkClick("/#contact", true)}
              className="btn btn-primary justify-center w-full"
            >
              <CalendarCheck size={16} aria-hidden="true" />
              <span>תיאום שיחת התאמה</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline justify-center w-full"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:0528248872"
              className="text-center text-[14px] text-[var(--color-text-secondary)] tnum"
              dir="ltr"
            >
              052-8248872
            </a>
          </div>
        </div>
      )}
    </>
  );
}
