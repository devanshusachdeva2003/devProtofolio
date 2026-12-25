import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Code2, Database, Layers, Radio, Server, TrendingUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const GROUP_META = {
  Frontend: {
    icon: Layers,
    span: 'md:col-span-2',
    subtitle: 'Component architecture & responsive UI',
  },
  Backend: {
    icon: Server,
    span: 'md:col-span-2',
    subtitle: 'RESTful APIs, auth & middleware',
  },
  'Real-Time & Web': {
    icon: Radio,
    span: 'md:col-span-2',
    subtitle: 'Low-latency rooms & installable PWAs',
  },
  Databases: {
    icon: Database,
    span: 'md:col-span-3',
    subtitle: 'Document & relational persistence',
  },
  'Tools & Concepts': {
    icon: Code2,
    span: 'md:col-span-3',
    subtitle: 'Version control, design & OOP',
  },
};

const ORDERED_GROUPS = [
  'Frontend',
  'Backend',
  'Real-Time & Web',
  'Databases',
  'Tools & Concepts',
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta dark:text-brass-light">
              Technical Toolkit
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              What I build with
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-muted)]">
            Full-stack engineering across modern React &amp; Next.js interfaces, Node.js APIs, and real-time systems.
          </p>
        </div>

        {/* Balanced 6-column Bento Grid (3 + 2) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-5">
          {ORDERED_GROUPS.map((group) => {
            const items = portfolioData.skills[group] || [];
            const meta = GROUP_META[group];
            const Icon = meta.icon;

            return (
              <div
                key={group}
                className={`skill-card flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-sm transition-colors duration-300 hover:border-terracotta/40 dark:hover:border-brass-light/40 ${meta.span}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-terracotta dark:text-brass-light">
                      {group}
                    </h3>
                    <Icon className="h-4 w-4 text-[var(--ink-muted)]" />
                  </div>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {meta.subtitle}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Balanced Credentials & Impact Row */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="skill-card flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <TrendingUp className="h-5 w-5 text-terracotta dark:text-brass-light" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Achievement
              </div>
              <div className="mt-0.5 text-sm font-semibold">
                1M+ LinkedIn Impressions
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {portfolioData.person.achievement}
              </p>
            </div>
          </div>

          <div className="skill-card flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <Award className="h-5 w-5 text-brass dark:text-brass-light" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Certification · {portfolioData.person.certification.date}
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  ID {portfolioData.person.certification.code}
                </span>
              </div>
              <div className="mt-0.5 text-sm font-semibold">
                {portfolioData.person.certification.title}
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {portfolioData.person.certification.issuer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
