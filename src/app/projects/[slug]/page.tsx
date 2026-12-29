import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
} from "lucide-react";
import { ALL_CASE_STUDIES } from "@/data/projects";
import { ACCENT_STYLES } from "@/lib/accent";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { ProjectChart } from "@/components/ProjectCharts";
import { AskProjectButton } from "@/components/AskAnushka";
import { ContactSection } from "@/components/ContactSection";

export function generateStaticParams() {
  return ALL_CASE_STUDIES.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = ALL_CASE_STUDIES.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found | Anushka" };

  return {
    title: `${project.shortTitle} | Case Study | Anushka Data Analyst`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — Anushka`,
      description: project.tagline,
      images: [project.primaryScreenshot.src],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = ALL_CASE_STUDIES.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = ALL_CASE_STUDIES[index];
  const prevProject =
    ALL_CASE_STUDIES[(index - 1 + ALL_CASE_STUDIES.length) % ALL_CASE_STUDIES.length];
  const nextProject = ALL_CASE_STUDIES[(index + 1) % ALL_CASE_STUDIES.length];
  const accent = ACCENT_STYLES[project.accent];

  return (
    <>
      <article className="bg-ivory">
        {/* Hero */}
        <header className="border-b border-line editorial-grid-bg">
          <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-16 lg:px-10">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-cobalt"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to all case studies</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full border px-3 py-0.5 font-mono text-xs font-bold tabular-nums ${accent.badge}`}
              >
                Case Study {project.number}
              </span>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {project.domain}
              </span>
              <span className="hidden text-line-strong sm:inline">·</span>
              <span className="font-mono text-[11px] text-ink-soft">{project.roleLabel}</span>
            </div>

            <h1 className="mt-4 max-w-4xl font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {project.tagline}
            </p>

            {/* Action bar */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-display text-xs font-semibold text-ivory transition-colors hover:bg-cobalt"
              >
                <Github className="h-4 w-4" />
                <span>Inspect GitHub Repository</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-5 py-2.5 font-display text-xs font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <span>Open Live App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <AskProjectButton
                question={project.suggestedQuestions[0] ?? `Walk me through ${project.shortTitle}.`}
              />
            </div>

            {/* Verified Metrics Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-line-strong bg-paper p-5"
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                    {metric.label}
                  </p>
                  <p
                    className={`mt-2 font-display text-2xl font-bold tabular-nums sm:text-[1.7rem] ${
                      metric.tone === "warning"
                        ? "text-coral-deep"
                        : metric.tone === "positive"
                        ? "text-teal-deep"
                        : metric.tone === "accent"
                        ? "text-cobalt"
                        : "text-ink"
                    }`}
                  >
                    {metric.value}
                  </p>
                  {metric.note && (
                    <p className="mt-1 text-xs leading-snug text-ink-muted">{metric.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* Main Body */}
        <div className="mx-auto max-w-6xl min-w-0 space-y-14 overflow-x-clip px-5 py-14 sm:px-8 lg:px-10">
          {/* Individual contribution audit notice if present */}
          {project.individualContributionNote && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber/40 bg-amber/[0.1] p-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-deep" />
              <p className="text-sm leading-relaxed text-ink">
                {project.individualContributionNote}
              </p>
            </div>
          )}

          {/* Concrete data validation check */}
          <div className="flex items-start gap-3 rounded-2xl border border-teal/40 bg-teal/[0.08] p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" />
            <p className="text-sm leading-relaxed text-ink">
              <span className="font-display font-bold text-teal-deep">Data check · </span>
              {project.dataCheck}
            </p>
          </div>

          {/* Screenshot Gallery */}
          <section aria-label="Verified project screenshots">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  Actual Outputs
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                  Screenshots from the repository
                </h2>
              </div>
              <p className="font-mono text-[11px] text-ink-soft">Click image to expand</p>
            </div>
            <ScreenshotGallery screenshots={project.screenshots} />
          </section>

          {/* Metadata Strip */}
          <section className="grid grid-cols-1 gap-6 rounded-2xl border border-line bg-paper p-6 md:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                Dataset Source
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ink">
                {project.dataset.source}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">{project.dataset.period}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                Scope & Volume
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-ink">
                {project.dataset.size}
              </p>
              {project.dataset.license && (
                <p className="mt-0.5 text-xs text-ink-muted">License: {project.dataset.license}</p>
              )}
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                Tech Stack
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-ivory px-2 py-0.5 font-mono text-[11px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* STAR + Business Implication */}
          <section className="space-y-8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cobalt">
                Recruiter Case Study Format
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Situation → Task → Action → Result → Business Implication
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-line-strong bg-paper p-6">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                  01 · Situation
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {project.star.situation}
                </p>
              </div>
              <div className="rounded-2xl border border-line-strong bg-paper p-6">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                  02 · Task
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.star.task}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-line-strong bg-paper p-6 sm:p-8">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
                03 · Action (What I actually built & checked)
              </span>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                {project.star.action.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-mono text-xs font-bold tabular-nums text-cobalt">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-teal/35 bg-teal/[0.07] p-6">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-teal-deep">
                  04 · Verified Results
                </span>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
                  {project.star.result.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-ink/15 bg-ink p-6 text-ivory">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber">
                  05 · Business Implication
                </span>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ivory/85">
                  {project.star.businessImplication.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Interactive Verified Chart */}
          {project.chart && <ProjectChart config={project.chart} />}

          {/* Architecture Steps (for AI Citizen Assistant) */}
          {project.architectureSteps && (
            <section className="rounded-2xl border border-line-strong bg-paper p-6 sm:p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-deep">
                System Architecture
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
                How documents turn into grounded answers
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {project.architectureSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-line bg-ivory p-4"
                  >
                    <p className="font-mono text-[10px] font-bold text-amber-deep">{s.step}</p>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-ink">{s.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{s.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Technical Deep Dive */}
          <section id="deep-dive" className="min-w-0 space-y-6 scroll-mt-24">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cobalt">
                Technical Deep Dive
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                {project.technicalDeepDive.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.technicalDeepDive.points.map((pt) => (
                <div
                  key={pt.heading}
                  className="rounded-2xl border border-line-strong bg-paper p-6"
                >
                  <h3 className="font-display text-base font-bold text-ink">{pt.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pt.detail}</p>
                </div>
              ))}
            </div>

            {project.codeSnippet && (
              <div className="min-w-0 max-w-full overflow-hidden rounded-2xl border border-ink/20 bg-ink text-ivory">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/15 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-semibold text-ivory">
                      {project.codeSnippet.title}
                    </p>
                    <p className="break-all font-mono text-[11px] text-ivory/60">
                      {project.codeSnippet.sourcePath}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-ivory/20 px-2.5 py-0.5 font-mono text-[10px] uppercase text-amber">
                    {project.codeSnippet.language}
                  </span>
                </div>
                <pre className="max-w-full overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#E4E7F0]">
                  <code className="block w-max min-w-full">{project.codeSnippet.code}</code>
                </pre>
                <p className="border-t border-ivory/15 bg-ink/80 px-5 py-3 text-xs text-ivory/70">
                  {project.codeSnippet.explanation}
                </p>
              </div>
            )}
          </section>

          {/* Limitations + Recruiter Takeaways */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-coral/35 bg-coral/[0.06] p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-coral-deep" />
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-coral-deep">
                  Known Limitations & Disclaimers
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                {project.limitations.map((lim, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line-strong bg-paper p-6 sm:p-7 lg:col-span-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-cobalt">
                What Recruiters Should Take Away
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
                {project.recruiterTakeaways.map((t, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Prev / Next Case Study */}
          <nav
            aria-label="Case study pagination"
            className="grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col rounded-2xl border border-line-strong bg-paper p-5 transition-colors hover:border-cobalt"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Case Study
              </span>
              <span className="mt-1.5 font-serif text-xl font-semibold text-ink group-hover:text-cobalt">
                {prevProject.number} · {prevProject.shortTitle}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-start rounded-2xl border border-line-strong bg-paper p-5 transition-colors hover:border-cobalt sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                Next Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 font-serif text-xl font-semibold text-ink group-hover:text-cobalt">
                {nextProject.number} · {nextProject.shortTitle}
              </span>
            </Link>
          </nav>
        </div>
      </article>

      <ContactSection />
    </>
  );
}
