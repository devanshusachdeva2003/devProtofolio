import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] pt-24 pb-12 sm:pt-32 sm:pb-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <span className="contact-reveal inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta dark:text-brass-light">
          Get in Touch
        </span>

        <h2 className="contact-reveal mt-4 max-w-4xl font-display text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight leading-[1.02]">
          {portfolioData.contact.heading}
        </h2>

        <p className="contact-reveal mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
          {portfolioData.contact.subcopy}
        </p>

        {/* Email + Copy + Socials */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-terracotta dark:bg-brass-light px-7 py-4 text-sm font-semibold text-sand-50 dark:text-sand-950 shadow-md transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" />
            {portfolioData.contact.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-4 text-sm font-semibold transition-colors hover:border-terracotta dark:hover:border-brass-light"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-sage" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy email
              </>
            )}
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {portfolioData.contact.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium transition-colors hover:border-[var(--ink-primary)]"
            >
              <span>{s.label}</span>
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                · {s.note}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 font-mono text-xs text-[var(--ink-muted)]">
          <span>
            © 2026 {portfolioData.person.name} · {portfolioData.person.role}
          </span>
          <span>Jaipur, Rajasthan · Built with React, R3F, GSAP & Lenis</span>
        </footer>
      </div>
    </section>
  );
}
