"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { PhoneIcon } from "./icons";

interface TopbarProps {
  onGetQuote?: () => void;
}

export function Topbar({ onGetQuote }: TopbarProps) {
  const ctaRef = useRef<HTMLButtonElement>(null);

  // One-time pulse animation on mount
  useEffect(() => {
    const btn = ctaRef.current;
    if (!btn) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Add pulse class
    btn.classList.add("cta-pulse");

    // Remove after animation completes
    const timer = setTimeout(() => {
      btn.classList.remove("cta-pulse");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <Link href="/" className="topbar-logo">
          Perfect Blasting
        </Link>
        <Link href="/landing-test" className="topbar-nav-link">
          Landing (test)
        </Link>
      </div>
      <div className="topbar-actions">
        <a href="tel:42411179" className="btn btn-ghost">
          <PhoneIcon />
          <span className="hidden sm:inline">Ring nu</span>
        </a>
        <button
          ref={ctaRef}
          type="button"
          className="btn btn-primary"
          onClick={onGetQuote}
        >
          Få tilbud
        </button>
      </div>
    </header>
  );
}

export default Topbar;
