import React, { useCallback, useEffect, useRef, useState } from 'react';
import { WaterfallBackground } from './components/WaterfallBackground';
import { ChromeShell } from './components/ChromeShell';
import {
  SlideTransitionEngine,
  TRANSITION_META,
  TransitionContext,
} from './components/SlideTransitionEngine';
import {
  Slide01Hero,
  Slide02Definition,
  Slide03Difference,
  Slide04TypesChart,
  Slide05NthTerm,
  Slide06Property,
  Slide07SumFormulas,
  Slide08Derivation,
  Slide09Gauss,
} from './slides/TheorySlides';
import {
  Slide10Example1,
  Slide11Example2,
  Slide12Example3,
  Slide13FormulaAtlas,
  Slide14ExamRoadmap,
  Slide15Finale,
} from './slides/PracticeAndExamSlides';

const SLIDE_TITLES: string[] = [
  'Арифметическая прогрессия',
  '1. Определение',
  'Разность прогрессии d',
  'Виды прогрессии и график',
  '2. Формула n-го члена',
  '3. Свойство соседей',
  '4. Сумма первых n членов',
  'Вывод формулы суммы',
  'Метод маленького Гаусса',
  '5. Пример 1 (у доски)',
  '5. Пример 2 (у доски)',
  '5. Пример 3 (жизненная задача)',
  'Все формулы темы',
  'Как отвечать на экзамене',
  'Итоги и вопросы',
];

export const App: React.FC = () => {
  const totalSlides = SLIDE_TITLES.length; // 15 slides -> 14 unique transitions!
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [transitionSeq, setTransitionSeq] = useState<number>(0);
  const [halfWidth, setHalfWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.round(window.innerWidth / 2) : 640
  );
  const [transitionCtx, setTransitionCtx] = useState<TransitionContext>({
    tIdx: 0,
    direction: 1,
    halfWidth: typeof window !== 'undefined' ? Math.round(window.innerWidth / 2) : 640,
  });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const isAnimatingRef = useRef<boolean>(false);
  const swipeStartRef = useRef<{ x: number; y: number; blocked: boolean } | null>(null);

  useEffect(() => {
    const onResize = () => setHalfWidth(Math.round(window.innerWidth / 2));
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    window.addEventListener('resize', onResize);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const navigateTo = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, targetIdx));
      if (clamped === slideIndex || isAnimatingRef.current) return;

      const direction: 1 | -1 = clamped > slideIndex ? 1 : -1;
      // Pair index: (0<->1 => 0, 1<->2 => 1, ..., 13<->14 => 13)
      const pairIdx =
        Math.abs(clamped - slideIndex) === 1
          ? Math.min(clamped, slideIndex)
          : Math.min(13, Math.max(0, direction > 0 ? clamped - 1 : slideIndex - 1));

      const durMs = (TRANSITION_META[pairIdx]?.duration ?? 0.95) * 1000;
      isAnimatingRef.current = true;
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, durMs * 0.65);

      setTransitionCtx({
        tIdx: pairIdx,
        direction,
        halfWidth,
      });
      setTransitionSeq((s) => s + 1);
      setSlideIndex(clamped);
    },
    [slideIndex, totalSlides, halfWidth]
  );

  const handleNext = useCallback(() => {
    if (slideIndex < totalSlides - 1) navigateTo(slideIndex + 1);
  }, [slideIndex, totalSlides, navigateTo]);

  const handlePrev = useCallback(() => {
    if (slideIndex > 0) navigateTo(slideIndex - 1);
  }, [slideIndex, navigateTo]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  // Keyboard navigation: <-, ->, Space, PageUp/PageDown, 1-9, Home/End, F
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateTo(totalSlides - 1);
      } else if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
        e.preventDefault();
        toggleFullscreen();
      } else if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        navigateTo(Number(e.key) - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, navigateTo, totalSlides, toggleFullscreen]);

  // Touch horizontal swipe (disabled over charts, tables, sliders, and whiteboards!)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const blocked = Boolean(target?.closest('[data-no-swipe="true"], canvas, table, input, button'));
    const t = e.touches[0];
    swipeStartRef.current = { x: t.clientX, y: t.clientY, blocked };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || start.blocked) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const renderSlide = (idx: number) => {
    switch (idx) {
      case 0:
        return <Slide01Hero onStart={handleNext} onJumpToExamples={() => navigateTo(9)} />;
      case 1:
        return <Slide02Definition />;
      case 2:
        return <Slide03Difference />;
      case 3:
        return <Slide04TypesChart />;
      case 4:
        return <Slide05NthTerm />;
      case 5:
        return <Slide06Property />;
      case 6:
        return <Slide07SumFormulas />;
      case 7:
        return <Slide08Derivation />;
      case 8:
        return <Slide09Gauss />;
      case 9:
        return <Slide10Example1 />;
      case 10:
        return <Slide11Example2 />;
      case 11:
        return <Slide12Example3 />;
      case 12:
        return <Slide13FormulaAtlas />;
      case 13:
        return <Slide14ExamRoadmap />;
      case 14:
      default:
        return <Slide15Finale onGoToSlide={navigateTo} />;
    }
  };

  const activeTransitionLabel =
    slideIndex < totalSlides - 1
      ? `Далее: ${TRANSITION_META[slideIndex].name}`
      : TRANSITION_META[13].name;

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[100dvh] w-screen overflow-hidden select-none"
    >
      <WaterfallBackground />

      <ChromeShell
        currentSlide={slideIndex}
        totalSlides={totalSlides}
        slideShortTitle={SLIDE_TITLES[slideIndex]}
        transitionLabel={activeTransitionLabel}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectSlide={navigateTo}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <SlideTransitionEngine
        slideIndex={slideIndex}
        transitionSeq={transitionSeq}
        ctx={transitionCtx}
      >
        {renderSlide(slideIndex)}
      </SlideTransitionEngine>
    </div>
  );
};

export default App;
