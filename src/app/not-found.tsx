import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-5 py-20 editorial-grid-bg">
      <div className="max-w-lg rounded-3xl border border-line-strong bg-paper p-10 text-center shadow-card">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-cobalt">
          404 · Not Found
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
          That number isn&apos;t in this table.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back to
          Anushka&apos;s verified case studies.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-display text-xs font-semibold text-ivory transition-colors hover:bg-cobalt"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}
