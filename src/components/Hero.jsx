import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import SpiralFlipCalendar from './SpiralFlipCalendar';

export default function Hero({ onNavigate }) {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });
      gsap.from('.hero-portrait', {
        y: 34,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });
      gsap.to('.hero-portrait-float', {
        y: -8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen pt-24 pb-16 sm:pt-28 sm:pb-20 flex items-center overflow-hidden"
    >
      {/* Subtle Jaipur-inspired architectural arch watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[520px] w-[420px] rounded-t-full border border-[var(--border-subtle)] opacity-45"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro + Spiral Flip Calendar + CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              <span className="h-2 w-2 rounded-full bg-terracotta dark:bg-brass-light" />
              {portfolioData.hero.eyebrow}
            </div>

            <h1 className="hero-stagger mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
              {portfolioData.hero.greeting}
              <span className="block mt-1 font-serif italic font-normal text-3xl sm:text-4xl lg:text-5xl text-[var(--ink-muted)]">
                {portfolioData.hero.leadIn}
              </span>
            </h1>

            {/* Spiral Flip Calendar */}
            <SpiralFlipCalendar />

            <p className="hero-stagger mt-7 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
              {portfolioData.person.summary}
            </p>

            {/* Action Buttons */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contact');
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-terracotta dark:bg-brass-light px-6 py-3.5 text-sm font-semibold text-sand-50 dark:text-sand-950 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Mail className="h-4 w-4" />
                {portfolioData.hero.ctaPrimary}
              </a>

              <a
                href="#doors"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#doors');
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-terracotta dark:hover:border-brass-light"
              >
                {portfolioData.hero.ctaSecondary}
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Resume Quick Facts */}
            <div className="hero-stagger mt-10 grid w-full max-w-xl grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6">
              {portfolioData.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-semibold">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Cut-out Photo Frame */}
          <div className="hero-portrait lg:col-span-5 flex justify-center lg:justify-end">
            <div className="hero-portrait-float relative w-full max-w-[380px]">
              {/* Architectural Jaipur Jharokha / Arch Backdrop */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[190px] rounded-b-3xl border border-[var(--border-subtle)] bg-gradient-to-b from-terracotta/15 via-brass/10 to-[var(--bg-card)] shadow-xl">
                {/* Decorative inner arch line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-t-[180px] rounded-b-2xl border border-brass/30 dark:border-brass-light/25"
                />

                {!imgError ? (
                  <>
                    <img
                      src={portfolioData.person.photoSrc}
                      alt={`${portfolioData.person.name} — ${portfolioData.person.role}`}
                      onError={() => setImgError(true)}
                      className="relative z-10 h-full w-full object-cover object-[center_14%] scale-[1.04] contrast-[1.03] saturate-[0.96]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-sand-950/35 via-sand-950/10 to-transparent"
                    />
                  </>
                ) : (
                  /* Bespoke fallback until cut-out photo is placed at public/images/devanshu-cutout.png */
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-brass/60 bg-[var(--bg-elevated)] font-display text-4xl font-extrabold text-terracotta dark:text-brass-light">
                      DS
                    </div>
                    <p className="mt-5 font-display text-lg font-bold">
                      {portfolioData.person.name}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      Cut-out Photo Slot
                    </p>
                    <p className="mt-3 max-w-[230px] text-xs text-[var(--ink-muted)]">
                      Place your cut-out image at{' '}
                      <code className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono text-[10px]">
                        public/images/devanshu-cutout.png
                      </code>
                    </p>
                  </div>
                )}
              </div>

              {/* Floating Location & Role Tag */}
              <div className="absolute -bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3.5 shadow-xl">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Based in
                  </div>
                  <div className="text-xs font-semibold text-[var(--ink-primary)]">
                    Jaipur, Rajasthan
                  </div>
                </div>
                <div className="h-6 w-px bg-[var(--border-subtle)]" />
                <div className="text-right">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Focus
                  </div>
                  <div className="text-xs font-semibold text-terracotta dark:text-brass-light">
                    MERN · Next.js
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
