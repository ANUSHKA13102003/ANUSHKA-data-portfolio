import Link from "next/link";
import { ArrowUpRight, AlertTriangle } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EditorialReveal } from "@/components/MotionWrapper";

export function ProofMetricsBand() {
  return (
    <section
      aria-label="Verified analytical proof metrics"
      className="border-b border-line bg-ink text-ivory editorial-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
              Evidence Snapshot
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium italic text-ivory sm:text-3xl">
              Three numbers pulled straight from the work.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ivory/60">
            Every figure links directly to its repository-backed case study.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-ivory/15 pt-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ivory/15">
          {PROFILE.proofMetrics.map((metric, idx) => {
            const isDiscrepancy = Boolean(metric.correctedValue);
            return (
              <EditorialReveal
                key={metric.label}
                delay={idx * 0.08}
                className="flex flex-col justify-between md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      metric.tone === "teal"
                        ? "border-teal/40 bg-teal/15 text-[#A6D3CC]"
                        : metric.tone === "coral"
                        ? "border-coral/40 bg-coral/15 text-[#F9B4A6]"
                        : "border-amber/45 bg-amber/15 text-[#F4D08F]"
                    }`}
                  >
                    {isDiscrepancy && <AlertTriangle className="h-3 w-3" />}
                    {metric.badge}
                  </span>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2.5 tabular-nums">
                    {isDiscrepancy ? (
                      <>
                        <span className="font-display text-3xl font-bold tracking-tight text-coral line-through decoration-coral/80 sm:text-4xl">
                          {metric.value}
                        </span>
                        <span className="font-mono text-sm text-ivory/50">→</span>
                        <span className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
                          {metric.correctedValue}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
                        {metric.value}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-semibold text-ivory">
                    {metric.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/65">
                    {metric.context}
                  </p>
                </div>

                <Link
                  href={metric.href}
                  className="mt-5 inline-flex items-center gap-1 font-display text-xs font-semibold text-ivory/85 transition-colors hover:text-amber"
                >
                  <span>Inspect proof</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
