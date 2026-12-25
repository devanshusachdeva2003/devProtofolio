import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function ProjectPage({ project, onBack }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({ top: 0 });

    if (!reducedMotion) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
      );
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  const handleClose = () => {
    if (reducedMotion || !containerRef.current) {
      onBack();
      return;
    }
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 0.96,
      duration: 0.35,
      ease: 'power2.in',
      onComplete: onBack,
    });
  };

  if (!project) return null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} project details`}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[var(--bg-primary)] text-[var(--ink-primary)]"
    >
      {/* Fixed Back to the doors button */}
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 sm:bottom-auto sm:top-6 sm:left-8 sm:translate-x-0">
        <button
          type="button"
          onClick={handleClose}
          className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 px-5 py-3 text-xs sm:text-sm font-semibold shadow-xl backdrop-blur-md transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4 text-terracotta dark:text-brass-light" />
          Back to the doors
        </button>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-16 pb-32 sm:px-8 sm:pt-28">
        {/* Project Header */}
        <div className="border-b border-[var(--border-subtle)] pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              <span>Door {project.plateNumber}</span>
              <span>·</span>
              <span>Case Study</span>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta dark:bg-brass-light px-5 py-2.5 text-xs sm:text-sm font-semibold text-sand-50 dark:text-sand-950 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Visit Live Site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <h1 className="mt-4 font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            {project.name}
          </h1>
          <p className="mt-3 font-serif italic text-xl sm:text-3xl text-[var(--ink-muted)]">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
            {project.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-xs"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Stacked Cards that slide over each other on scroll */}
        <div className="mt-14 space-y-12 pb-24">
          {project.features.map((feature, idx) => (
            <article
              key={feature.title}
              style={{
                top: `${88 + idx * 16}px`,
                zIndex: 10 + idx,
              }}
              className="sticky rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-10 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Feature Copy & Tags */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                      Feature 0{idx + 1} / 0{project.features.length}
                    </div>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                      {feature.title}
                    </h2>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                      {feature.detail}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-[11px] text-[var(--ink-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Device Mockup playing screen recording */}
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-sand-950 shadow-lg">
                    <div className="flex items-center justify-between border-b border-white/10 bg-sand-900 px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-terracotta-light/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-brass-light/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-sage-light/80" />
                      </div>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-sand-300/85 hover:text-white"
                      >
                        {project.displayHost}
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                      <span className="w-8" />
                    </div>

                    <div className="relative aspect-video w-full bg-sand-950">
                      {feature.imageSrc || project.screenshotSrc ? (
                        <img
                          src={feature.imageSrc || project.screenshotSrc}
                          alt={`${project.name} — ${feature.title}`}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <video
                          src={project.videoSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
