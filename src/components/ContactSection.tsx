"use client";

import { useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ivory py-20 sm:py-24 editorial-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal className="rounded-[2rem] border border-line-strong bg-paper p-7 shadow-editorial sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
                Let&apos;s Talk Data
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {PROFILE.contact.headline}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                {PROFILE.contact.copy}
              </p>

              {/* Target roles */}
              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE.contact.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-line-strong bg-ivory px-3 py-1 font-display text-xs font-medium text-ink"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-5">
              {/* Primary email action */}
              <div className="flex flex-col gap-2 rounded-2xl border border-line-strong bg-ivory p-4 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-w-0 items-center gap-2.5 font-display text-sm font-semibold text-ink transition-colors hover:text-cobalt"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cobalt" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-line-strong bg-paper px-3 py-1.5 font-display text-xs font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-deep" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2.5 rounded-2xl border border-line-strong bg-ivory px-4 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <Phone className="h-4 w-4 text-teal-deep" />
                <span>{PROFILE.phone}</span>
                <span className="ml-auto font-mono text-[11px] font-normal text-ink-soft">
                  Greater Noida, IN
                </span>
              </a>

              {/* Resume download */}
              <a
                href={PROFILE.resumeUrl}
                download="Anushka_Data_Analyst_Resume.pdf"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-4 font-display text-sm font-semibold text-ivory transition-colors hover:bg-cobalt"
              >
                <Download className="h-4 w-4" />
                <span>Download Data Analyst Resume (PDF)</span>
              </a>

              {/* Social buttons */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong bg-paper px-3 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong bg-paper px-3 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong bg-paper px-3 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
