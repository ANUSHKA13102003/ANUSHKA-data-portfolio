"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Download,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line editorial-grid-bg"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-12 h-[420px] w-[420px] rounded-full border border-cobalt/15 bg-cobalt/[0.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full border border-teal/20"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-24 lg:pt-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink-muted">
              {PROFILE.secondaryLabel}
            </span>
            <span className="hidden h-px w-8 bg-line-strong sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/35 bg-teal/[0.1] px-3 py-1 font-display text-[11px] font-semibold text-teal-deep">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {PROFILE.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[4.1rem]"
          >
            {PROFILE.hero.headlineStart}{" "}
            <span className="relative inline-block italic text-cobalt">
              {PROFILE.hero.headlineItalic}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 18"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-coral/80"
              >
                <path
                  d="M2 13.5C64 4.5 182 2.5 258 11.5"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl font-display text-base font-medium leading-relaxed text-ink sm:text-lg"
          >
            {PROFILE.hero.supportingHeadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base"
          >
            {PROFILE.hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="#work"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-3.5 font-display text-sm font-semibold text-ivory shadow-editorial transition-all hover:bg-cobalt"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href={PROFILE.resumeUrl}
              download="Anushka_Data_Analyst_Resume.pdf"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line-strong bg-paper px-6 py-3.5 font-display text-sm font-semibold text-ink transition-all hover:border-ink"
            >
              <span>Download Resume</span>
              <Download className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Socials + Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-sm text-ink-muted"
          >
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:text-cobalt"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:text-cobalt"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:text-cobalt"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>LeetCode</span>
            </a>
            <span className="inline-flex items-center gap-1 text-xs text-ink-soft sm:ml-auto">
              <MapPin className="h-3.5 w-3.5" />
              <span>{PROFILE.location}</span>
            </span>
          </motion.div>
        </div>

        {/* Right Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none"
        >
          {/* Offset editorial backdrop plate */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 top-6 left-6 rounded-[2rem] border border-cobalt/25 bg-ink"
          />

          {/* Main Portrait Frame (Actual uploaded portrait preserved identically) */}
          <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-[#C3C9D4] shadow-editorial">
            <img
              src={PROFILE.portraitUrl}
              alt="Portrait of Anushka, Data Analyst based in Greater Noida, India"
              className="aspect-[4/4.35] w-full object-cover object-top"
            />

            {/* Subtle bottom gradient for caption legibility */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent p-5 pt-16 text-ivory">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/75">
                    B.Tech CSE (Data Science) · 2027
                  </p>
                  <p className="font-serif text-xl font-semibold">Anushka</p>
                </div>
                <span className="rounded-full border border-ivory/25 bg-ink/60 px-3 py-1 font-mono text-[11px] tabular-nums text-ivory backdrop-blur-sm">
                  CGPA 8.00 / 10
                </span>
              </div>
            </div>
          </div>

          {/* Floating analytical audit badge (top-left) */}
          <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-0">
            <div className="sm:absolute sm:-left-6 sm:top-8 rounded-xl border border-line-strong bg-paper px-3.5 py-2.5 shadow-card">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-deep" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                    Finance360 Audit
                  </p>
                  <p className="font-display text-xs font-bold tabular-nums text-ink">
                    360.56% <span className="text-ink-soft">→</span>{" "}
                    <span className="text-cobalt">1.98% ✓</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary analytical badge (right edge) */}
            <div className="sm:absolute sm:-right-4 sm:bottom-24 rounded-xl border border-line-strong bg-paper px-3.5 py-2 shadow-card">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                Core Stack
              </p>
              <p className="font-display text-xs font-semibold text-ink">
                SQL · Python · Power BI
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
