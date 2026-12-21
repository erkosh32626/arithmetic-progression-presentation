import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type BentoVariant = 'panel' | 'highlight' | 'emerald' | 'amber';

interface BentoCardProps {
  children: React.ReactNode;
  variant?: BentoVariant;
  className?: string;
  tilt?: boolean;
  maxTilt?: number;
  onClick?: () => void;
  noSwipe?: boolean;
  style?: React.CSSProperties;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  children,
  variant = 'panel',
  className = '',
  tilt = true,
  maxTilt = 4.5,
  onClick,
  noSwipe = false,
  style,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (tilt && !prefersReduced) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      const rx = (-py * maxTilt).toFixed(2);
      const ry = (px * maxTilt * 1.15).toFixed(2);
      el.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (tilt && !prefersReduced) {
      el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-no-swipe={noSwipe ? 'true' : undefined}
      style={{
        transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease',
        ...style,
      }}
      className={`bento-card bento-card--${variant} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="bento-spotlight-ring" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

interface ClayButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export const ClayButton: React.FC<ClayButtonProps> = ({
  children,
  onClick,
  className = '',
  type = 'button',
}) => (
  <button
    type={type}
    onClick={onClick}
    className={`clay-cta-btn px-6 py-3 text-base ${className}`}
  >
    {children}
  </button>
);

interface IMessageBubbleProps {
  sender?: string;
  children: React.ReactNode;
  className?: string;
}

export const IMessageBubble: React.FC<IMessageBubbleProps> = ({
  sender = 'Совет к экзамену',
  children,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className={`imessage-bubble px-5 py-3.5 text-white ${className}`}
  >
    <div className="mb-1 flex items-center gap-2 text-xs font-bold tracking-wider text-violet-200 uppercase">
      <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
      <span>{sender}</span>
    </div>
    <div className="text-sm leading-relaxed text-white/95 md:text-[15px]">{children}</div>
  </motion.div>
);

/* 3D Satin Clay Mascot / Geometric Emblem — shown ONLY on spacious slides */
export const Floating3DEmblem: React.FC<{ label?: string }> = ({ label = '+d' }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -10, 0],
              rotateZ: [-2, 2.5, -2],
            }
      }
      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      className="pointer-events-none hidden xl:flex flex-col items-center justify-center select-none"
      aria-hidden="true"
    >
      <div
        className="relative flex h-28 w-28 items-center justify-center rounded-[32px]"
        style={{
          background: 'linear-gradient(145deg, #b794f4 0%, #7c3aed 52%, #4c1d95 100%)',
          boxShadow:
            '0 22px 44px rgba(17, 10, 48, 0.62), 0 0 32px rgba(167, 139, 250, 0.42), inset 0 3px 6px rgba(255,255,255,0.62), inset 0 -8px 16px rgba(30, 10, 68, 0.65)',
          transform: 'rotate(-8deg)',
        }}
      >
        <div
          className="absolute top-2.5 left-4 h-4 w-12 rounded-full opacity-55 blur-[1px]"
          style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.85), transparent)' }}
        />
        <span className="font-display text-3xl font-black tracking-tight text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]">
          {label}
        </span>
      </div>
    </motion.div>
  );
};
