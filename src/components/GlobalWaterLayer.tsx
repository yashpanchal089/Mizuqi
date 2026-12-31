import React, { useState, useEffect } from 'react';

const BUBBLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${(i * 9.5 + 4) % 94}%`,
  size: 6 + (i % 3) * 3,
  delay: `${(i * 0.6) % 4}s`,
  duration: `${5 + (i % 3) * 1.2}s`,
}));

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export const GlobalWaterLayer: React.FC = () => {
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const [animateActive, setAnimateActive] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const readyTimer = setTimeout(() => setAnimateActive(true), 2200);

    const handleClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 900);
    };

    window.addEventListener('click', handleClick, { passive: true });
    return () => {
      clearTimeout(readyTimer);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      style={{ contain: 'strict' }}
      aria-hidden="true"
    >
      {/* Hero Pure-Water Radial Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 32%, rgba(224, 242, 254, 0.6) 0%, rgba(240, 249, 255, 0.32) 55%, rgba(255, 255, 255, 0) 85%)',
        }}
      />

      {/* GPU-Composited Layered Flowing Water Waves at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 sm:h-52 overflow-hidden opacity-80">
        <svg
          className={`absolute bottom-0 left-0 w-[200%] h-full text-sky-200/40 ${
            animateActive ? 'animate-water-wave' : ''
          }`}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C150,95 350,5 600,55 C850,105 1050,15 1200,45 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          className={`absolute bottom-0 left-0 w-[200%] h-4/5 text-sky-300/30 ${
            animateActive ? 'animate-water-wave-slow' : ''
          }`}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,65 C200,15 400,105 600,55 C800,5 1000,95 1200,65 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* GPU-Composited Rising H2 Micro-Bubbles */}
      {animateActive &&
        BUBBLES.map((b) => (
          <span
            key={b.id}
            className="absolute bottom-0 rounded-full bg-sky-300/25 border border-sky-400/35 animate-bubble-rise"
            style={{
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          />
        ))}

      {/* On-Demand Click Water Ripples */}
      {ripples.map((rp) => (
        <span
          key={rp.id}
          className="fixed -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-sky-400/50 animate-ripple-expand pointer-events-none"
          style={{ left: rp.x, top: rp.y }}
        />
      ))}
    </div>
  );
};
