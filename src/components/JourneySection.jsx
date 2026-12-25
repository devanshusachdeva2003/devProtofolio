import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function OdometerYear({ year, reducedMotion }) {
  const chars = year.padStart(4, '0').split('');

  return (
    <div
      aria-label={`Year ${year}`}
      className="mt-4 inline-flex items-baseline overflow-hidden font-display text-7xl sm:text-8xl lg:text-[9.5rem] font-extrabold leading-none tracking-tighter text-terracotta dark:text-brass-light tabular-nums"
    >
      {chars.map((char, idx) => {
        const digitIndex = Number(char);
        return (
          <div key={idx} className="relative h-[1em] overflow-hidden">
            <div
              className={
                reducedMotion
                  ? ''
                  : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
              }
              style={{
                transform: `translateY(-${digitIndex * 10}%)`,
              }}
            >
              {DIGITS.map((d) => (
                <div key={d} className="h-[1em] leading-none">
                  {d}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function JourneySection() {
  const items = portfolioData.journey;
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef([]);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (!reducedMotion) {
          gsap.from(el, {
            x: 24,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          });
        }
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeYear = items[activeIdx]?.year ?? '2026';

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Pinned Heading + Rolling Odometer Year */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Experience & Education
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              Let's rewind
            </h2>

            <OdometerYear year={activeYear} reducedMotion={reducedMotion} />

            <p className="mt-4 max-w-sm text-sm text-[var(--ink-muted)]">
              {items[activeIdx]?.period} · {items[activeIdx]?.org}
            </p>
          </div>

          {/* Right: Glowing Timeline */}
          <div className="lg:col-span-7">
            <ol className="relative border-l-2 border-[var(--border-subtle)] pl-7 sm:pl-10 space-y-16 sm:space-y-24">
              {items.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li
                    key={`${item.title}-${item.period}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className={`relative transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    {/* Glowing timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[35px] sm:-left-[47px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-primary)] transition-all duration-500 ${
                        isActive
                          ? 'bg-terracotta dark:bg-brass-light shadow-[0_0_0_6px_rgba(200,75,49,0.22)] dark:shadow-[0_0_0_6px_rgba(224,169,82,0.25)] scale-110'
                          : 'bg-[var(--ink-muted)]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px]">
                        {item.type}
                      </span>
                      <span>{item.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                      {item.title}
                    </h3>
                    <div className="mt-1 font-serif italic text-lg text-[var(--ink-muted)]">
                      {item.org}
                    </div>

                    <ul className="mt-4 space-y-2 text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta dark:bg-brass-light" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
