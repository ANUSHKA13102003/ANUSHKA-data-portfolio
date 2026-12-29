"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Approach", href: "/#approach" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-line shadow-[0_6px_24px_-18px_rgba(23,27,43,0.18)]"
          : "bg-ivory/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-1 font-serif text-2xl font-bold tracking-tight text-ink"
          aria-label="Anushka — Home"
        >
          <span>Anushka</span>
          <span className="inline-block h-2 w-2 rounded-full bg-cobalt transition-transform duration-300 group-hover:scale-125" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative font-display text-sm font-medium text-ink-muted transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-cobalt after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumeUrl}
            download="Anushka_Data_Analyst_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.08em] text-ivory transition-all hover:bg-cobalt"
          >
            <span>Resume</span>
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={PROFILE.resumeUrl}
            download="Anushka_Data_Analyst_Resume.pdf"
            aria-label="Download resume"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-wider text-ivory"
          >
            <span>CV</span>
            <Download className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-paper text-ink"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-3 font-display text-base font-medium text-ink transition-colors hover:bg-ivory"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-cobalt">→</span>
                </Link>
              ))}
              <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full border border-line-strong px-4 py-2.5 text-center font-display text-xs font-semibold text-ink"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full border border-line-strong px-4 py-2.5 text-center font-display text-xs font-semibold text-ink"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full border border-line-strong px-4 py-2.5 text-center font-display text-xs font-semibold text-ink"
                >
                  LeetCode
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
