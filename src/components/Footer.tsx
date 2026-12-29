"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, Code2 } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line bg-ink text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1 font-serif text-2xl font-bold tracking-tight text-ivory"
            >
              <span>Anushka</span>
              <span className="inline-block h-2 w-2 rounded-full bg-cobalt" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ivory/70">
              Data Analyst (Fresher) based in Greater Noida, India. Checking data definitions,
              joins, and filter context before trusting the headline number.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-ivory/50">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ivory/80">
                <li>
                  <Link href="/#work" className="hover:text-ivory">
                    Featured Work
                  </Link>
                </li>
                <li>
                  <Link href="/#approach" className="hover:text-ivory">
                    Analytical Approach
                  </Link>
                </li>
                <li>
                  <Link href="/#skills" className="hover:text-ivory">
                    Skills
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="hover:text-ivory">
                    Experience
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-ivory/50">
                Case Studies
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ivory/80">
                <li>
                  <Link href="/projects/finance360" className="hover:text-ivory">
                    Finance360
                  </Link>
                </li>
                <li>
                  <Link href="/projects/ecommerce-revenue-retention" className="hover:text-ivory">
                    E-Commerce Retention
                  </Link>
                </li>
                <li>
                  <Link href="/projects/retail-customer-winback" className="hover:text-ivory">
                    Retail Win-Back
                  </Link>
                </li>
                <li>
                  <Link href="/projects/ai-citizen-assistant" className="hover:text-ivory">
                    AI Citizen Assistant
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-ivory/50">
                Connect
              </h3>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Anushka"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-3 text-xs text-ivory/55">{PROFILE.phone}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ivory/55">
            © {new Date().getFullYear()} Anushka · Built with Next.js, TypeScript & verified GitHub
            evidence. No fabricated metrics.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-1.5 font-display text-xs font-medium text-ivory/80 transition-colors hover:border-ivory hover:text-ivory"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
