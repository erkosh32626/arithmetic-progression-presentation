import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface WaterfallGlyphConfig {
  id: number;
  symbol: string;
  xPercent: number;
  sizePx: number;
  fallDuration: number;
  fallDelay: number;
  colorCycleDuration: number;
  colorAnim: 'satinClayCycleA' | 'satinClayCycleB' | 'satinClayCycleC';
  depth: number;
  opacity: number;
}

// 27 volumetric 3D Satin Claymorphism math symbols (no circles, no boxes)
const GLYPHS: WaterfallGlyphConfig[] = [
  { id: 0, symbol: '∑', xPercent: 3.5, sizePx: 54, fallDuration: 26, fallDelay: -4, colorCycleDuration: 8.5, colorAnim: 'satinClayCycleA', depth: 0.9, opacity: 0.44 },
  { id: 1, symbol: '+', xPercent: 8.2, sizePx: 38, fallDuration: 21, fallDelay: -15, colorCycleDuration: 7.2, colorAnim: 'satinClayCycleB', depth: 0.55, opacity: 0.34 },
  { id: 2, symbol: 'aₙ', xPercent: 12.8, sizePx: 44, fallDuration: 29, fallDelay: -9, colorCycleDuration: 10.4, colorAnim: 'satinClayCycleC', depth: 0.75, opacity: 0.40 },
  { id: 3, symbol: 'π', xPercent: 17.0, sizePx: 48, fallDuration: 24, fallDelay: -19, colorCycleDuration: 9.0, colorAnim: 'satinClayCycleA', depth: 0.85, opacity: 0.38 },
  { id: 4, symbol: '1', xPercent: 21.4, sizePx: 34, fallDuration: 20, fallDelay: -6, colorCycleDuration: 6.4, colorAnim: 'satinClayCycleB', depth: 0.45, opacity: 0.28 },
  { id: 5, symbol: '−', xPercent: 25.5, sizePx: 42, fallDuration: 27, fallDelay: -22, colorCycleDuration: 11.2, colorAnim: 'satinClayCycleC', depth: 0.65, opacity: 0.34 },
  { id: 6, symbol: 'Sₙ', xPercent: 29.8, sizePx: 50, fallDuration: 31, fallDelay: -12, colorCycleDuration: 8.8, colorAnim: 'satinClayCycleA', depth: 0.95, opacity: 0.42 },
  { id: 7, symbol: '√', xPercent: 34.0, sizePx: 46, fallDuration: 23, fallDelay: -2, colorCycleDuration: 7.6, colorAnim: 'satinClayCycleB', depth: 0.7, opacity: 0.35 },
  { id: 8, symbol: '2', xPercent: 37.8, sizePx: 32, fallDuration: 19, fallDelay: -11, colorCycleDuration: 6.8, colorAnim: 'satinClayCycleC', depth: 0.4, opacity: 0.26 },
  { id: 9, symbol: '∞', xPercent: 42.0, sizePx: 52, fallDuration: 28, fallDelay: -17, colorCycleDuration: 9.8, colorAnim: 'satinClayCycleA', depth: 0.88, opacity: 0.38 },
  { id: 10, symbol: '×', xPercent: 46.2, sizePx: 36, fallDuration: 22, fallDelay: -7, colorCycleDuration: 7.4, colorAnim: 'satinClayCycleB', depth: 0.52, opacity: 0.30 },
  { id: 11, symbol: 'd', xPercent: 50.4, sizePx: 46, fallDuration: 30, fallDelay: -24, colorCycleDuration: 10.8, colorAnim: 'satinClayCycleC', depth: 0.78, opacity: 0.38 },
  { id: 12, symbol: '3', xPercent: 54.5, sizePx: 35, fallDuration: 20, fallDelay: -14, colorCycleDuration: 6.5, colorAnim: 'satinClayCycleA', depth: 0.48, opacity: 0.28 },
  { id: 13, symbol: '÷', xPercent: 58.6, sizePx: 42, fallDuration: 25, fallDelay: -3, colorCycleDuration: 8.2, colorAnim: 'satinClayCycleB', depth: 0.66, opacity: 0.34 },
  { id: 14, symbol: 'x²', xPercent: 62.5, sizePx: 48, fallDuration: 29, fallDelay: -20, colorCycleDuration: 11.5, colorAnim: 'satinClayCycleC', depth: 0.84, opacity: 0.40 },
  { id: 15, symbol: '5', xPercent: 66.8, sizePx: 36, fallDuration: 21, fallDelay: -8, colorCycleDuration: 7.0, colorAnim: 'satinClayCycleA', depth: 0.5, opacity: 0.29 },
  { id: 16, symbol: '=', xPercent: 70.6, sizePx: 40, fallDuration: 24, fallDelay: -16, colorCycleDuration: 8.9, colorAnim: 'satinClayCycleB', depth: 0.6, opacity: 0.33 },
  { id: 17, symbol: '7', xPercent: 74.4, sizePx: 34, fallDuration: 19, fallDelay: -5, colorCycleDuration: 6.2, colorAnim: 'satinClayCycleC', depth: 0.44, opacity: 0.28 },
  { id: 18, symbol: 'n', xPercent: 78.5, sizePx: 46, fallDuration: 27, fallDelay: -21, colorCycleDuration: 9.6, colorAnim: 'satinClayCycleA', depth: 0.8, opacity: 0.38 },
  { id: 19, symbol: '8', xPercent: 82.4, sizePx: 38, fallDuration: 22, fallDelay: -10, colorCycleDuration: 7.8, colorAnim: 'satinClayCycleB', depth: 0.56, opacity: 0.31 },
  { id: 20, symbol: 'Δ', xPercent: 86.2, sizePx: 48, fallDuration: 30, fallDelay: -25, colorCycleDuration: 11.8, colorAnim: 'satinClayCycleC', depth: 0.86, opacity: 0.40 },
  { id: 21, symbol: '9', xPercent: 89.8, sizePx: 35, fallDuration: 20, fallDelay: -13, colorCycleDuration: 6.9, colorAnim: 'satinClayCycleA', depth: 0.48, opacity: 0.29 },
  { id: 22, symbol: '±', xPercent: 93.4, sizePx: 44, fallDuration: 26, fallDelay: -18, colorCycleDuration: 9.2, colorAnim: 'satinClayCycleB', depth: 0.72, opacity: 0.36 },
  { id: 23, symbol: '0', xPercent: 96.6, sizePx: 38, fallDuration: 23, fallDelay: -1, colorCycleDuration: 8.0, colorAnim: 'satinClayCycleC', depth: 0.58, opacity: 0.32 },
  { id: 24, symbol: '4', xPercent: 15.0, sizePx: 33, fallDuration: 32, fallDelay: -27, colorCycleDuration: 10.1, colorAnim: 'satinClayCycleB', depth: 0.42, opacity: 0.25 },
  { id: 25, symbol: '6', xPercent: 48.2, sizePx: 34, fallDuration: 33, fallDelay: -28, colorCycleDuration: 11.0, colorAnim: 'satinClayCycleA', depth: 0.46, opacity: 0.26 },
  { id: 26, symbol: '∫', xPercent: 72.5, sizePx: 52, fallDuration: 34, fallDelay: -29, colorCycleDuration: 12.0, colorAnim: 'satinClayCycleC', depth: 0.92, opacity: 0.37 },
];

export const WaterfallBackground: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReduced) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.065;
      currentY += (targetY - currentY) * 0.065;

      for (let i = 0; i < GLYPHS.length; i++) {
        const el = layerRefs.current[i];
        if (!el) continue;
        const d = GLYPHS[i].depth;
        const px = (-currentX * 26 * d).toFixed(2);
        const py = (-currentY * 16 * d).toFixed(2);
        const rx = (currentY * 12 * d).toFixed(2);
        const ry = (-currentX * 14 * d).toFixed(2);
        el.style.transform = `translate3d(${px}px, ${py}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #241B4D 0%, #2F2364 50%, #3B2D7A 100%)',
        perspective: '900px',
      }}
      aria-hidden="true"
    >
      {/* 3 Soft Radial Light Spots (Violet / Indigo / Fuchsia) */}
      <div
        className="absolute -top-32 -left-24 h-[580px] w-[580px] rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(167, 139, 250, 0.36) 0%, rgba(124, 58, 237, 0.10) 52%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-1/4 -right-28 h-[620px] w-[620px] rounded-full opacity-50 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(79, 70, 229, 0.12) 55%, transparent 76%)',
        }}
      />
      <div
        className="absolute -bottom-36 left-1/3 h-[540px] w-[660px] rounded-full opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(217, 70, 239, 0.25) 0%, rgba(99, 102, 241, 0.12) 55%, transparent 75%)',
        }}
      />

      {/* 27 Flowing 3D Satin Claymorphism Math Symbols (No Boxes / No Circles) */}
      {GLYPHS.map((g, idx) => (
        <div
          key={g.id}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          className="absolute top-0 will-change-transform"
          style={{
            left: `${g.xPercent}%`,
            opacity: prefersReduced ? g.opacity * 0.65 : g.opacity,
          }}
        >
          <div
            className="waterfall-glyph"
            style={{
              fontSize: `${g.sizePx}px`,
              animationName: prefersReduced ? g.colorAnim : `waterfallDrop, ${g.colorAnim}`,
              animationDuration: prefersReduced
                ? `${g.colorCycleDuration}s`
                : `${g.fallDuration}s, ${g.colorCycleDuration}s`,
              animationTimingFunction: prefersReduced ? 'ease-in-out' : 'linear, ease-in-out',
              animationIterationCount: 'infinite, infinite',
              animationDelay: prefersReduced ? '0s' : `${g.fallDelay}s, -${(g.id * 1.3) % 7}s`,
              transform: prefersReduced ? `translate3d(0, ${(g.id * 19) % 88}vh, 0)` : undefined,
            }}
          >
            {g.symbol}
          </div>
        </div>
      ))}
    </div>
  );
};
