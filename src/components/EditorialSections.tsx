import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  ExternalLink,
  Github,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  Database,
  TrendingUp,
  MessageSquare,
} from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "@/data/profile";
import { ADDITIONAL_PROJECTS, COMPANION_LINKS } from "@/data/projects";
import { ACCENT_STYLES } from "@/lib/accent";
import { EditorialReveal } from "@/components/MotionWrapper";

const STEP_ICONS = [Search, Database, ShieldCheck, TrendingUp, MessageSquare];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-line bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <EditorialReveal className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
              About Me
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {PROFILE.about.headline}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              {PROFILE.about.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Grounded qualities grid */}
            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-line pt-7 sm:grid-cols-2">
              {PROFILE.qualities.map((q) => (
                <div key={q.title} className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-ink">{q.title}</h3>
                  <p className="text-xs leading-relaxed text-ink-muted">{q.evidence}</p>
                </div>
              ))}
            </div>
          </EditorialReveal>

          {/* Right Quick Dossier */}
          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <div className="sticky top-24 rounded-[1.75rem] border border-line-strong bg-ivory p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  Candidate Profile
                </p>
                <span className="rounded-full bg-cobalt/[0.1] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-cobalt">
                  Fresher
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div className="flex items-start gap-3.5">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                      Degree
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-ink">
                      {PROFILE.education.degree}
                    </p>
                    <p className="text-xs text-ink-muted">{PROFILE.education.institution}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-amber-deep" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                      Academic Standing
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold tabular-nums text-ink">
                      {PROFILE.education.score}
                    </p>
                    <p className="text-xs text-ink-muted">{PROFILE.education.period}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                      Location
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-ink">
                      {PROFILE.location}
                    </p>
                    <p className="text-xs text-ink-muted">Open to remote & on-site roles in India</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-line bg-paper p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  What differentiates my work
                </p>
                <p className="mt-1.5 font-serif text-base italic leading-relaxed text-ink">
                  &ldquo;I don&apos;t just build dashboards. I investigate the data behind them,
                  question unexpected results, and explain what the numbers mean for decisions.&rdquo;
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}

export function AnalyticalApproachSection() {
  return (
    <section
      id="approach"
      className="border-b border-line bg-ivory py-20 sm:py-24 editorial-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
              Analytical Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              How I think <span className="italic">through data.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Five disciplined steps I follow before trusting a chart or pitching a recommendation —
            each backed by a real decision from my repositories.
          </p>
        </EditorialReveal>

        {/* Horizontal/stacked editorial step ledger */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
          {PROFILE.analyticalApproach.map((step, idx) => {
            const Icon = STEP_ICONS[idx] ?? Search;
            const accent = ACCENT_STYLES[step.accent];
            return (
              <EditorialReveal
                key={step.number}
                delay={idx * 0.06}
                className="flex flex-col justify-between rounded-2xl border border-line-strong bg-paper p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tabular-nums text-ink-soft">
                      {step.number}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${accent.bgSoft} ${accent.border} ${accent.text}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-1 font-display text-xs font-semibold text-ink-muted">
                    {step.tagline}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>

                <Link
                  href={`/projects/${step.exampleSlug}`}
                  className="mt-5 block rounded-xl border border-line bg-ivory p-3 transition-colors hover:border-cobalt/40"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
                    Proof · {step.exampleProject}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-ink-muted">
                    {step.exampleText}
                  </p>
                </Link>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              Tools backed by <span className="italic">evidence.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            No fabricated proficiency bars or percentage meters. Click any tagged skill to jump
            directly to the case study where it was applied.
          </p>
        </EditorialReveal>

        <div className="mt-10 divide-y divide-line">
          {SKILL_GROUPS.map((group, idx) => {
            const accent = ACCENT_STYLES[group.accent];
            return (
              <EditorialReveal
                key={group.id}
                delay={idx * 0.05}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
                    <h3 className="font-display text-lg font-bold text-ink">{group.category}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 lg:col-span-8">
                  {group.items.map((item) =>
                    item.evidenceProjectSlug ? (
                      <Link
                        key={item.name}
                        href={`/projects/${item.evidenceProjectSlug}`}
                        className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-ivory px-3.5 py-2 text-xs font-medium text-ink transition-all hover:border-cobalt hover:bg-paper"
                      >
                        <span className="font-display font-semibold">{item.name}</span>
                        {item.evidenceLabel && (
                          <span className="rounded-full bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-soft transition-colors group-hover:bg-cobalt/[0.08] group-hover:text-cobalt">
                            {item.evidenceLabel}
                          </span>
                        )}
                      </Link>
                    ) : (
                      <span
                        key={item.name}
                        className="inline-flex items-center rounded-full border border-line bg-ivory px-3.5 py-2 font-display text-xs font-semibold text-ink-muted"
                      >
                        {item.name}
                      </span>
                    )
                  )}
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AdditionalProjectsSection() {
  return (
    <section
      id="additional-work"
      className="border-b border-line bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
              More Technical Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Additional projects & <span className="italic">experiments.</span>
            </h2>
          </div>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] text-cobalt hover:underline"
          >
            <span>Browse all 20 GitHub repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </EditorialReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ADDITIONAL_PROJECTS.map((project, idx) => {
            const accent = ACCENT_STYLES[project.accent];
            return (
              <EditorialReveal
                key={project.title}
                delay={idx * 0.06}
                className="flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-ivory transition-shadow hover:shadow-card"
              >
                {project.screenshot && (
                  <div className="border-b border-line bg-paper">
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt ?? project.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/8.5] w-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}
                      >
                        {project.domain}
                      </span>
                      {project.note && (
                        <span className="font-mono text-[10px] text-ink-soft">
                          {project.note}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ink"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                    {project.slug && (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-display text-xs font-semibold text-ivory transition-colors hover:bg-cobalt"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-paper px-3.5 py-2 font-display text-xs font-semibold text-ink hover:border-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Repo</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-xs font-semibold text-cobalt hover:underline"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Compact companion links */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {COMPANION_LINKS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-line bg-ivory p-4 transition-colors hover:border-cobalt/40 hover:bg-paper"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-ink group-hover:text-cobalt">
                    {item.title}
                  </h4>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-soft group-hover:text-cobalt" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-line bg-ivory py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <EditorialReveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
            Background & Credentials
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Experience, education & <span className="italic">recognition.</span>
          </h2>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience + Education */}
          <div className="space-y-6 lg:col-span-7">
            {/* Internship */}
            {PROFILE.experience.map((exp) => (
              <EditorialReveal
                key={exp.company}
                className="rounded-2xl border border-line-strong bg-paper p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/[0.1] text-cobalt">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{exp.role}</h3>
                      <p className="font-display text-sm font-medium text-ink-muted">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-line bg-ivory px-3 py-1 font-mono text-[11px] font-medium text-ink-muted">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 border-t border-line pt-3 text-xs text-ink-soft">
                  {exp.note}{" "}
                  <a
                    href="https://github.com/ANUSHKA13102003/StopScroll-project"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-cobalt hover:underline"
                  >
                    StopScroll repo ↗
                  </a>
                </p>
              </EditorialReveal>
            ))}

            {/* Education */}
            <EditorialReveal
              delay={0.08}
              className="rounded-2xl border border-line-strong bg-paper p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/[0.14] text-teal-deep">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      {PROFILE.education.degree}
                    </h3>
                    <p className="font-display text-sm font-medium text-ink-muted">
                      {PROFILE.education.institution}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-line bg-ivory px-3 py-1 font-mono text-[11px] font-medium text-ink-muted">
                  {PROFILE.education.period}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-teal/35 bg-teal/[0.1] px-3.5 py-1 font-mono text-xs font-bold tabular-nums text-teal-deep">
                  {PROFILE.education.score}
                </span>
                <span className="text-xs text-ink-soft">{PROFILE.education.location}</span>
              </div>
            </EditorialReveal>
          </div>

          {/* Certifications + Achievement */}
          <div className="space-y-6 lg:col-span-5">
            <EditorialReveal
              delay={0.1}
              className="rounded-2xl border border-line-strong bg-paper p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                Certifications
              </p>
              <div className="mt-4 divide-y divide-line">
                {PROFILE.certifications.map((cert) => (
                  <div key={cert.title} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-sm font-bold text-ink">{cert.title}</h3>
                    <p className="mt-0.5 font-mono text-[11px] text-cobalt">{cert.issuer}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{cert.focus}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-t border-line pt-3 text-[11px] text-ink-soft">
                Verified from resume. Certificate IDs omitted rather than invented.
              </p>
            </EditorialReveal>

            <EditorialReveal
              delay={0.14}
              className="rounded-2xl border border-amber/40 bg-amber/[0.1] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber text-ink">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-amber-deep">
                    Achievement
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                    {PROFILE.achievement.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {PROFILE.achievement.detail}
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
