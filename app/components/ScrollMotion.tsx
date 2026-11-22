"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function useRevealObserver<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  // Progressive enhancement: start visible ("idle") in SSR/static HTML so content
  // is NEVER stuck at opacity: 0 if JS is slow, blocked, or on mobile momentum scroll.
  const [phase, setPhase] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("acc-stop-animations");

    if (prefersReduced) {
      setPhase("visible");
      return;
    }

    const isInOrAboveViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight + 60;
    };

    // Elements already in or above the viewport stay visible immediately (no flash)
    if (isInOrAboveViewport()) {
      setPhase("visible");
      return;
    }

    // Only elements strictly below the viewport animate in as the user scrolls down
    setPhase("hidden");

    const reveal = () => {
      setPhase("visible");
      if (once) {
        observer?.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    const onScroll = () => {
      if (isInOrAboveViewport()) {
        reveal();
      }
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting || isInOrAboveViewport()) {
                reveal();
              } else if (!once) {
                setPhase("hidden");
              }
            },
            { rootMargin: "100px 0px 60px 0px", threshold: 0 }
          )
        : null;

    observer?.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [once]);

  return {
    ref,
    isHidden: phase === "hidden",
    isVisible: phase !== "hidden",
  };
}

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  delay = 0,
  duration = 600,
  y = 24,
  className = "",
  once = true,
}: ScrollRevealProps) {
  const { ref, isHidden } = useRevealObserver<HTMLDivElement>(once);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isHidden ? 0 : 1,
        transform: isHidden ? `translateY(${y}px)` : "translateY(0)",
        transition: `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface GoldUnderlineKickerProps {
  children: ReactNode;
  className?: string;
}

export function GoldUnderlineKicker({
  children,
  className = "",
}: GoldUnderlineKickerProps) {
  const { ref, isHidden } = useRevealObserver<HTMLSpanElement>(true);

  return (
    <span
      ref={ref}
      className={`relative inline-block caption text-[var(--color-gold)] ${className}`}
      style={{ paddingBottom: "5.5px" }}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[var(--color-gold)]"
        style={{
          transformOrigin: "right center",
          transform: isHidden ? "scaleX(0)" : "scaleX(1)",
          transition: "transform 900ms cubic-bezier(0.7, 0, 0.2, 1) 80ms",
        }}
      />
    </span>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
}

export function Stagger({ children, className = "" }: StaggerProps) {
  const { ref, isHidden } = useRevealObserver<HTMLDivElement>(true);

  return (
    <div
      ref={ref}
      data-hidden={isHidden ? "true" : "false"}
      data-visible={isHidden ? "false" : "true"}
      className={`stagger-parent ${className}`}
    >
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`stagger-item ${className}`}>{children}</div>;
}
