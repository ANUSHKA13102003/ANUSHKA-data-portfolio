"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { ProjectScreenshot } from "@/types/portfolio";

export function ScreenshotGallery({ screenshots }: { screenshots: ProjectScreenshot[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const active = screenshots[activeIndex] ?? screenshots[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!active) return null;

  return (
    <div>
      {/* Main preview */}
      <div className="group relative overflow-hidden rounded-2xl border border-line-strong bg-paper shadow-card">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          aria-label={`Expand screenshot: ${active.alt}`}
          className="relative block w-full overflow-hidden text-left"
        >
          <img
            src={active.src}
            alt={active.alt}
            loading="lazy"
            decoding="async"
            className="max-h-[540px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 font-display text-[11px] font-medium text-ivory backdrop-blur-sm transition-colors group-hover:bg-cobalt">
            <Expand className="h-3.5 w-3.5" />
            <span>Expand</span>
          </span>
        </button>
        <div className="flex flex-col gap-1 border-t border-line bg-ivory px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">{active.caption}</p>
          {active.label && (
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
              {active.label}
            </span>
          )}
        </div>
      </div>

      {/* Selector tabs when multiple */}
      {screenshots.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full border px-3.5 py-1.5 font-display text-xs font-medium transition-colors ${
                idx === activeIndex
                  ? "border-ink bg-ink text-ivory"
                  : "border-line-strong bg-paper text-ink-muted hover:border-ink hover:text-ink"
              }`}
            >
              {shot.label ?? `View ${idx + 1}`}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close enlarged screenshot"
              className="fixed right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink transition-colors hover:bg-cobalt hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-6xl overflow-hidden rounded-xl border border-ivory/20 bg-paper"
            >
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[80vh] w-auto object-contain"
              />
              <p className="border-t border-line bg-ivory px-4 py-3 text-xs text-ink-muted">
                {active.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
