import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import PullCord from './PullCord';

function useJaipurTime() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: portfolioData.person.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });

    const update = () => setTimeStr(formatter.format(new Date()).toUpperCase());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}

export default function Navbar({ isDark, onToggleTheme, onNavigate }) {
  const jaipurTime = useJaipurTime();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left: Monogram & Name */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[var(--border-subtle)] bg-black shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/ds-logo.jpg"
              alt="DS Logo"
              className="h-full w-full object-cover"
            />
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight">
              {portfolioData.person.name}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              MERN · Jaipur
            </span>
          </div>
        </a>

        {/* Center: Page Links */}
        <nav aria-label="Primary Navigation" className="flex items-center gap-5 sm:gap-8">
          {portfolioData.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative font-sans text-xs sm:text-sm font-medium tracking-wide text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Live Jaipur Time + Hanging Pull-Cord */}
        <div className="flex items-start gap-3 sm:gap-5">
          <div className="hidden md:flex flex-col items-end justify-center h-16 font-mono text-[11px] leading-tight">
            <span className="flex items-center gap-1.5 text-[var(--ink-muted)] uppercase tracking-[0.14em]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sage animate-pulse" />
              Jaipur, IN
            </span>
            <span className="mt-0.5 font-medium tabular-nums text-[var(--ink-primary)]">
              {jaipurTime || '--:--:--'} IST
            </span>
          </div>

          {/* Hanging pull-cord extends below the navbar border */}
          <div className="relative h-16 flex items-start pt-1">
            <PullCord isDark={isDark} onToggle={onToggleTheme} />
          </div>
        </div>
      </div>
    </header>
  );
}
