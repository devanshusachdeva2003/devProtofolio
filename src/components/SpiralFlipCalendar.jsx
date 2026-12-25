import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ROLES = portfolioData.hero.flipRoles;
const SPIRAL_RINGS = Array.from({ length: 9 });

export default function SpiralFlipCalendar() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const leafRef = useRef(null);
  const isFlippingRef = useRef(false);

  const nextIndex = (index + 1) % ROLES.length;
  const currentRole = ROLES[index];
  const upcomingRole = ROLES[nextIndex];

  const triggerFlip = useCallback(() => {
    if (isFlippingRef.current) return;

    if (reducedMotion || !leafRef.current) {
      setIndex((prev) => (prev + 1) % ROLES.length);
      return;
    }

    isFlippingRef.current = true;
    const leaf = leafRef.current;

    gsap.killTweensOf(leaf);
    gsap.set(leaf, { rotateX: 0, opacity: 1, boxShadow: '0 10px 25px rgba(0,0,0,0.08)' });

    gsap.to(leaf, {
      rotateX: -165,
      opacity: 0.1,
      duration: 0.72,
      ease: 'power2.inOut',
      onComplete: () => {
        setIndex((prev) => (prev + 1) % ROLES.length);
        gsap.set(leaf, { rotateX: 0, opacity: 1 });
        isFlippingRef.current = false;
      },
    });
  }, [reducedMotion]);

  useEffect(() => {
    isFlippingRef.current = false;
    const timer = setInterval(() => {
      triggerFlip();
    }, 2600);
    return () => {
      clearInterval(timer);
      isFlippingRef.current = false;
    };
  }, [triggerFlip]);

  return (
    <div className="relative mt-4 w-full max-w-xl select-none">
      {/* Twin-wire spiral binding along the top */}
      <div
        aria-hidden="true"
        className="relative z-20 mx-auto flex w-[88%] justify-between px-4 -mb-3"
      >
        {SPIRAL_RINGS.map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="h-6 w-2.5 rounded-full border-2 border-brass dark:border-brass-light bg-transparent shadow-sm" />
            <div className="-mt-1.5 h-2 w-2 rounded-full bg-[var(--bg-primary)] ring-1 ring-[var(--border-subtle)]" />
          </div>
        ))}
      </div>

      {/* Calendar deck */}
      <button
        type="button"
        onClick={triggerFlip}
        aria-label={`Current role: ${currentRole.title}. Click to flip to next role.`}
        className="flip-perspective group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-2xl"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-2 -bottom-2 h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-1 -bottom-1 h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]"
        />

        {/* Underlying next page */}
        <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 shadow-md">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            <span>{upcomingRole.tag}</span>
            <span>Auto-flipping · Click</span>
          </div>
          <div className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-terracotta dark:text-brass-light">
            {upcomingRole.title}
          </div>
          <div className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
            {upcomingRole.note}
          </div>
        </div>

        {/* Active flipping top leaf */}
        <div
          ref={leafRef}
          className="flip-leaf absolute inset-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 shadow-lg transition-shadow group-hover:shadow-xl"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            <span>{currentRole.tag}</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta dark:bg-brass-light animate-pulse" />
              0{index + 1} / 0{ROLES.length}
            </span>
          </div>
          <div className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-terracotta dark:text-brass-light">
            {currentRole.title}
          </div>
          <div className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
            {currentRole.note}
          </div>
        </div>
      </button>
    </div>
  );
}
