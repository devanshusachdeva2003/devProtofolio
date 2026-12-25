import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const DoorsCanvas = lazy(() => import('./DoorsCanvas'));

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isMobile;
}

export default function DoorsSection({ isDark, onOpenProject }) {
  const projects = portfolioData.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [openingIndex, setOpeningIndex] = useState(null);
  const [canvasMounted, setCanvasMounted] = useState(false);

  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const use2DFallback = reducedMotion || isMobile;

  useEffect(() => {
    if (use2DFallback || !sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCanvasMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [use2DFallback]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            projects.length - 1,
            Math.floor(self.progress * projects.length)
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [projects.length]);

  const handleSelectDoor = (idx) => {
    if (use2DFallback) {
      setOpeningIndex(idx);
      setTimeout(() => {
        onOpenProject(projects[idx]);
        setOpeningIndex(null);
      }, 320);
      return;
    }
    setOpeningIndex(idx);
  };

  const handleFlightComplete = (idx) => {
    onOpenProject(projects[idx]);
    setTimeout(() => setOpeningIndex(null), 250);
  };

  const activeProject = projects[activeIndex];

  return (
    <section
      id="doors"
      ref={sectionRef}
      className="relative min-h-[165vh] border-t border-[var(--border-subtle)]"
    >
      <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] items-center py-10 sm:py-14">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta dark:text-brass-light">
                Selected Work · 03 Doors
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight">
                Step inside my work
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all ${
                    activeIndex === idx
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-primary)] shadow-sm'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {p.plateNumber} · {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Doors Stage */}
            <div className="lg:col-span-7">
              {!use2DFallback ? (
                <div className="relative h-[380px] sm:h-[460px] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-lg">
                  {canvasMounted ? (
                    <Suspense
                      fallback={
                        <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                          Loading 3D Doors...
                        </div>
                      }
                    >
                      <DoorsCanvas
                        projects={projects}
                        activeIndex={activeIndex}
                        openingIndex={openingIndex}
                        isDark={isDark}
                        onSelectDoor={handleSelectDoor}
                        onFlightComplete={handleFlightComplete}
                      />
                    </Suspense>
                  ) : (
                    <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                      Preparing 3D Stage...
                    </div>
                  )}

                  <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    <span>Hover a door to preview live portal</span>
                    <span>Click to enter</span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {projects.map((p, idx) => {
                    const isActive = activeIndex === idx;
                    const isOpen = openingIndex === idx;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleSelectDoor(idx)}
                        className={`group relative h-64 rounded-t-[100px] rounded-b-xl border-4 border-[var(--border-subtle)] bg-sand-950 p-2 text-left transition-all ${
                          isActive ? 'ring-2 ring-terracotta dark:ring-brass-light' : ''
                        }`}
                      >
                        <div
                          style={{ backgroundColor: p.accent }}
                          className={`relative flex h-full w-full flex-col items-center justify-between rounded-t-[92px] rounded-b-lg p-5 text-sand-50 transition-transform duration-500 origin-left ${
                            isOpen ? 'opacity-20 scale-95' : 'group-hover:brightness-110'
                          }`}
                        >
                          <span className="font-mono text-[10px] tracking-[0.18em] opacity-80">
                            {p.plateNumber}
                          </span>
                          <span className="rounded bg-brass-light px-3 py-1 font-display text-sm font-bold text-sand-950 shadow">
                            {p.name}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">
                            Tap to enter
                          </span>
                          <span className="absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-brass-light shadow" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Active Door Feature List */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 shadow-md">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  <span>Door {activeProject.plateNumber}</span>
                  <span className="inline-flex items-center gap-1 text-terracotta dark:text-brass-light">
                    <Sparkles className="h-3.5 w-3.5" />
                    In Focus
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {activeProject.name}
                </h3>
                <p className="mt-1 font-serif italic text-lg text-[var(--ink-muted)]">
                  {activeProject.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {activeProject.tagline}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {activeProject.features.map((f) => (
                    <li
                      key={f.title}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: activeProject.accent }}
                      />
                      <span>{f.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectDoor(activeIndex)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta dark:bg-brass-light px-5 py-3.5 text-sm font-semibold text-sand-50 dark:text-sand-950 transition-transform hover:-translate-y-0.5"
                  >
                    Enter {activeProject.name}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-3.5 text-sm font-semibold transition-colors hover:border-[var(--ink-primary)]"
                    >
                      Live Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
