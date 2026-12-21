import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Wifi,
  Sparkles,
} from 'lucide-react';

interface ChromeShellProps {
  currentSlide: number;
  totalSlides: number;
  slideShortTitle: string;
  transitionLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (idx: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const ChromeShell: React.FC<ChromeShellProps> = ({
  currentSlide,
  totalSlides,
  slideShortTitle,
  transitionLabel,
  onPrev,
  onNext,
  onSelectSlide,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const prefersReduced = useReducedMotion();
  const [clock, setClock] = useState<string>(() => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    };
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const progressPct = ((currentSlide + 1) / totalSlides) * 100;
  const paddedCurrent = String(currentSlide + 1).padStart(2, '0');
  const paddedTotal = String(totalSlides).padStart(2, '0');

  return (
    <>
      {/* 1. Top 3px Animated Progress Bar (violet -> fuchsia -> white) */}
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-white/10">
        <motion.div
          className="h-full"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 220, damping: 28 }
          }
          style={{
            background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 68%, #FFFFFF 100%)',
            boxShadow: '0 0 16px rgba(236, 72, 153, 0.85), 0 0 6px rgba(255, 255, 255, 0.9)',
          }}
        />
      </div>

      {/* 2. Top iOS Status Bar + Dynamic Island */}
      <header className="pointer-events-none fixed top-[3px] right-0 left-0 z-40 flex h-16 items-center justify-between px-5 md:px-9">
        {/* Left: Real-time HH:MM */}
        <div className="pointer-events-auto flex items-center gap-2 text-[15px] font-semibold tracking-tight text-white/90 tabular-nums">
          <span>{clock}</span>
        </div>

        {/* Center: Glossy Black Dynamic Island Capsule (#161422 -> #05050A, height 46px, 17-18px font) */}
        <motion.div
          layout
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 360, damping: 29 }
          }
          className="pointer-events-auto flex h-[46px] max-w-[74vw] items-center gap-3.5 rounded-full px-5"
          style={{
            background: 'linear-gradient(180deg, #161422 0%, #05050A 100%)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow:
              '0 14px 32px rgba(0, 0, 0, 0.62), 0 0 24px rgba(139, 92, 246, 0.24), inset 0 1px 1.5px rgba(255, 255, 255, 0.22)',
          }}
        >
          {/* Camera lens dot */}
          <span
            className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#0d0d18] ring-1 ring-white/15"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/75 shadow-[0_0_4px_#818cf8]" />
          </span>

          {/* Slide number & short title (17-18px readable from interactive board) */}
          <motion.div
            key={currentSlide}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
            className="font-display truncate text-[16px] font-bold tracking-tight text-white md:text-[17.5px] tabular-nums"
          >
            <span className="text-violet-300">{paddedCurrent}</span>
            <span className="mx-1 text-white/40">/</span>
            <span className="text-white/65">{paddedTotal}</span>
            <span className="mx-2 text-fuchsia-400">•</span>
            <span className="text-white">{slideShortTitle}</span>
          </motion.div>

          {/* Glowing violet pulse indicator */}
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
          </span>
        </motion.div>

        {/* Right: Cellular signal, Wi-Fi, 100% Battery */}
        <div className="pointer-events-auto hidden sm:flex items-center gap-2.5 text-white/90">
          {/* Cellular bars */}
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none" aria-hidden="true">
            <rect x="0.5" y="8" width="2.6" height="3.5" rx="0.8" fill="currentColor" />
            <rect x="4.6" y="5.8" width="2.6" height="5.7" rx="0.8" fill="currentColor" />
            <rect x="8.7" y="3.3" width="2.6" height="8.2" rx="0.8" fill="currentColor" />
            <rect x="12.8" y="0.8" width="2.6" height="10.7" rx="0.8" fill="currentColor" />
          </svg>
          <Wifi className="h-4 w-4" strokeWidth={2.3} />
          <div className="flex items-center gap-1.5 text-xs font-bold tabular-nums">
            <span>100%</span>
            <div className="relative flex h-3.5 w-6 items-center rounded-[4px] border border-white/75 p-[1.5px]">
              <div className="h-full w-full rounded-[2px] bg-emerald-400" />
              <div className="absolute -right-[3px] h-1.5 w-[2px] rounded-r-sm bg-white/75" />
            </div>
          </div>
        </div>
      </header>

      {/* 3. Bottom Floating Glass Dock + iOS Home Indicator */}
      <footer className="pointer-events-none fixed right-0 bottom-1.5 left-0 z-40 flex flex-col items-center gap-2 px-3">
        <div
          className="pointer-events-auto flex items-center gap-2.5 rounded-full px-3.5 py-2 md:gap-3.5 md:px-5"
          style={{
            background: 'rgba(20, 15, 46, 0.56)',
            backdropFilter: 'blur(32px) saturate(160%)',
            WebkitBackdropFilter: 'blur(32px) saturate(160%)',
            border: '1px solid rgba(255, 255, 255, 0.22)',
            boxShadow:
              '0 18px 42px rgba(6, 3, 20, 0.65), inset 0 1px 1px rgba(255, 255, 255, 0.32)',
          }}
        >
          {/* Slide counter */}
          <span className="font-display px-1.5 text-xs font-bold tracking-wider text-white/85 md:text-sm tabular-nums">
            {paddedCurrent} / {paddedTotal}
          </span>

          <div className="h-4 w-px bg-white/15" />

          {/* Prev Circular Button */}
          <button
            type="button"
            onClick={onPrev}
            disabled={currentSlide === 0}
            aria-label="Предыдущий слайд"
            title="Предыдущий слайд (←)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          </button>

          {/* Spring Dot Indicators (active dot morphs into long white capsule) */}
          <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Навигация по слайдам">
            {Array.from({ length: totalSlides }).map((_, idx) => {
              const active = idx === currentSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Перейти к слайду ${idx + 1}`}
                  onClick={() => onSelectSlide(idx)}
                  className="group py-1.5 focus:outline-none"
                >
                  <motion.span
                    layout
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 28 }
                    }
                    className={`block h-2 rounded-full transition-colors ${
                      active
                        ? 'w-7 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]'
                        : 'w-2 bg-white/30 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Next Circular Button */}
          <button
            type="button"
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            aria-label="Следующий слайд"
            title="Следующий слайд (→ / Пробел)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-300/35 bg-gradient-to-b from-[#9C7BFF] to-[#653EE0] text-white shadow-[0_0_16px_rgba(156,123,255,0.5)] transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.6} />
          </button>

          {/* Current Transition Indicator Badge (desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-violet-200/90">
            <Sparkles className="h-3 w-3 text-fuchsia-300" />
            <span>{transitionLabel}</span>
          </div>

          <div className="h-4 w-px bg-white/15" />

          {/* Fullscreen Button (F key) */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label="Полный экран (F)"
            title="Полный экран (клавиша F)"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" strokeWidth={2.2} />
            ) : (
              <Maximize2 className="h-4 w-4" strokeWidth={2.2} />
            )}
          </button>
        </div>

        {/* Thin white iOS Home Indicator bar */}
        <div
          className="h-[4px] w-32 rounded-full bg-white/45 shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          aria-hidden="true"
        />
      </footer>
    </>
  );
};
