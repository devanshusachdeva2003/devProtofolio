import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Interactive hanging pull-cord with damped pendulum + vertical spring physics.
 * Pulling down past the threshold or clicking toggles Light/Dark mode.
 */
export default function PullCord({ isDark, onToggle }) {
  const reducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);
  const [renderState, setRenderState] = useState({ x: 0, y: 54 });

  // Physics state kept in ref for 60fps rAF without stale closures
  const phys = useRef({
    x: 0,
    y: 54,
    vx: 0,
    vy: 0,
    restY: 54,
    dragging: false,
    startClientX: 0,
    startClientY: 0,
    toggledInDrag: false,
  });

  useEffect(() => {
    if (reducedMotion) {
      setRenderState({ x: 0, y: 54 });
      return;
    }

    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      const p = phys.current;

      if (!p.dragging) {
        // Horizontal pendulum restoring force + damping
        const kX = 52;
        const dampX = 3.2;
        const ax = -kX * p.x - dampX * p.vx;
        p.vx += ax * dt;
        p.x += p.vx * dt;

        // Vertical spring restoring force + damping
        const kY = 140;
        const dampY = 8.5;
        const ay = -kY * (p.y - p.restY) - dampY * p.vy;
        p.vy += ay * dt;
        p.y += p.vy * dt;
      }

      setRenderState({ x: p.x, y: p.y });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = phys.current;
    p.dragging = true;
    p.startClientX = e.clientX - p.x;
    p.startClientY = e.clientY - p.y;
    p.toggledInDrag = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const p = phys.current;
    if (!p.dragging) return;

    const dx = Math.max(-34, Math.min(34, e.clientX - p.startClientX));
    const dy = Math.max(44, Math.min(96, e.clientY - p.startClientY));
    p.x = dx;
    p.y = dy;

    if (dy > 78 && !p.toggledInDrag) {
      p.toggledInDrag = true;
      onToggle();
    }
  };

  const handlePointerUp = () => {
    const p = phys.current;
    if (!p.dragging) return;
    p.dragging = false;
    setIsDragging(false);

    // If it was a quick click/tap without dragging past threshold, toggle and give a crisp tug impulse
    if (!p.toggledInDrag) {
      onToggle();
      p.vy = 240;
      p.vx += (Math.random() > 0.5 ? 1 : -1) * 95;
    } else {
      p.vy = -120;
      p.vx += -p.x * 3;
    }
  };

  const handleMouseEnter = () => {
    if (reducedMotion || phys.current.dragging) return;
    phys.current.vx += 75;
  };

  const svgWidth = 84;
  const svgHeight = 112;
  const anchorX = svgWidth / 2;
  const anchorY = 4;
  const bobX = anchorX + renderState.x;
  const bobY = renderState.y;
  const ctrlX = anchorX + renderState.x * 0.42;
  const ctrlY = (anchorY + bobY) * 0.52;

  return (
    <div className="relative flex flex-col items-center select-none">
      <button
        type="button"
        onClick={(e) => {
          // Keyboard activation (Enter/Space) triggers click with detail === 0
          if (e.detail === 0) {
            onToggle();
            phys.current.vy = 220;
            phys.current.vx = 80;
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={handleMouseEnter}
        aria-label={isDark ? 'Pull cord to switch to light mode' : 'Pull cord to switch to dark mode'}
        title={isDark ? 'Pull for Daylight' : 'Pull for Midnight'}
        className={`group relative -mt-2 touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-full ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ width: svgWidth, height: svgHeight }}
      >
        <svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="overflow-visible block"
        >
          {/* Brass ceiling/nav grommet */}
          <circle
            cx={anchorX}
            cy={anchorY}
            r="4.5"
            className="fill-brass dark:fill-brass-light"
          />
          <circle
            cx={anchorX}
            cy={anchorY}
            r="2"
            className="fill-sand-100 dark:fill-sand-950"
          />

          {/* Braided cord path */}
          <path
            d={`M ${anchorX} ${anchorY} Q ${ctrlX} ${ctrlY} ${bobX} ${bobY}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-sand-800/75 dark:text-sand-200/80 transition-colors"
          />

          {/* Brass collar above weight */}
          <rect
            x={bobX - 3.5}
            y={bobY - 4}
            width="7"
            height="5"
            rx="1.5"
            className="fill-brass dark:fill-brass-light"
          />

          {/* Turned brass pull weight / bulb */}
          <g transform={`translate(${bobX}, ${bobY + 9})`}>
            {/* Subtle glow in dark mode */}
            {isDark && (
              <circle
                cx="0"
                cy="0"
                r="14"
                className="fill-brass-light/20 blur-[2px]"
              />
            )}
            <ellipse
              cx="0"
              cy="0"
              rx="6.5"
              ry="9.5"
              className="fill-terracotta dark:fill-brass-light stroke-sand-900/20 dark:stroke-sand-50/30"
              strokeWidth="1"
            />
            {/* Highlight */}
            <ellipse
              cx="-2"
              cy="-3"
              rx="1.6"
              ry="3.2"
              className="fill-white/40"
            />
          </g>
        </svg>

        <span className="sr-only">
          {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        </span>
      </button>

      {/* Tiny micro-label */}
      <span className="pointer-events-none -mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--ink-muted)] opacity-75">
        {isDark ? 'Night' : 'Day'}
      </span>
    </div>
  );
}
