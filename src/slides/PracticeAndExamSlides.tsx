import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle,
  Download,
  PenTool,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BentoCard,
  ClayButton,
  Floating3DEmblem,
  IMessageBubble,
} from '../components/BentoCard';
import {
  AnimatedText,
  StaggerGroup,
  StaggerItem,
} from '../components/MicroAnimations';
import { WhiteboardCanvas } from '../components/WhiteboardCanvas';

/* ============================================================================
   SLIDE 10: ПРИМЕР 1 (ТОЛЬКО УСЛОВИЕ + ИНТЕРАКТИВНАЯ ДОСКА ДЛЯ КИСТИ!)
   БЕЗ ШАГОВ РЕШЕНИЯ И БЕЗ ГОТОВОГО ОТВЕТА!
   ============================================================================ */
export const Slide10Example1: React.FC = () => (
  <div className="flex h-full max-h-[78dvh] flex-col gap-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <span className="text-xs font-bold tracking-widest text-violet-300 uppercase">
          Раздел 05 • Практика у доски (Задача 1 из 3)
        </span>
        <AnimatedText
          as="h2"
          mode="words"
          text="5. Пример 1 — Нахождение члена и суммы"
          className="font-display mt-0.5 text-2xl font-black text-white md:text-3xl"
        />
      </div>
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-emerald-200">
        <PenTool className="h-3.5 w-3.5" />
        <span>Живое решение кистью</span>
      </span>
    </div>

    <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 min-h-0">
      {/* Левая карточка — ТОЛЬКО УСЛОВИЕ (Дано и Найти) */}
      <BentoCard
        variant="highlight"
        tilt={false}
        className="flex flex-col justify-between p-6 lg:col-span-4"
      >
        <div className="space-y-5">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-violet-100 uppercase">
            Условие задачи № 1
          </span>

          <div className="rounded-2xl border border-white/20 bg-black/25 p-5">
            <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">Дано:</div>
            <div className="font-display mt-2 space-y-2 text-3xl font-black text-white tabular-nums">
              <div>
                a<sub className="text-xl text-violet-200">1</sub> ={' '}
                <span className="text-sky-300">3</span>
              </div>
              <div>
                d = <span className="text-fuchsia-300">4</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-300/35 bg-emerald-500/15 p-5">
            <div className="text-xs font-bold tracking-wider text-emerald-200 uppercase">
              Найти:
            </div>
            <div className="font-display mt-2 text-3xl font-black text-white">
              a<sub className="text-xl text-emerald-200">10</sub> и S
              <sub className="text-xl text-emerald-200">10</sub>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-xs leading-relaxed text-white/70">
          Опорные формулы: <strong>aₙ = a₁ + (n &minus; 1)&middot;d</strong> и{' '}
          <strong>Sₙ = (a₁ + aₙ)&middot;n / 2</strong>
        </div>
      </BentoCard>

      {/* Правая область — ЧИСТАЯ ДОСКА ДЛЯ РЕШЕНИЯ КИСТЬЮ */}
      <div className="flex flex-col lg:col-span-8 min-h-[260px]">
        <WhiteboardCanvas boardId="example-1" />
      </div>
    </div>
  </div>
);

/* ============================================================================
   SLIDE 11: ПРИМЕР 2 (ТОЛЬКО УСЛОВИЕ + ИНТЕРАКТИВНАЯ ДОСКА ДЛЯ КИСТИ!)
   БЕЗ ШАГОВ РЕШЕНИЯ!
   ============================================================================ */
export const Slide11Example2: React.FC = () => (
  <div className="flex h-full max-h-[78dvh] flex-col gap-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <span className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
          Раздел 05 • Практика у доски (Задача 2 из 3)
        </span>
        <AnimatedText
          as="h2"
          mode="words"
          text="5. Пример 2 — Восстановление прогрессии по двум членам"
          className="font-display mt-0.5 text-2xl font-black text-white md:text-3xl"
        />
      </div>
      <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-3.5 py-1 text-xs font-bold text-violet-200">
        <PenTool className="h-3.5 w-3.5" />
        <span>Живое решение кистью</span>
      </span>
    </div>

    <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 min-h-0">
      <BentoCard
        variant="emerald"
        tilt={false}
        className="flex flex-col justify-between p-6 lg:col-span-4"
      >
        <div className="space-y-5">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-100 uppercase">
            Условие задачи № 2
          </span>

          <div className="rounded-2xl border border-white/20 bg-black/25 p-5">
            <div className="text-xs font-bold tracking-wider text-emerald-200 uppercase">Дано:</div>
            <div className="font-display mt-2 space-y-2 text-3xl font-black text-white tabular-nums">
              <div>
                a<sub className="text-xl text-emerald-200">5</sub> ={' '}
                <span className="text-sky-300">14</span>
              </div>
              <div>
                a<sub className="text-xl text-emerald-200">12</sub> ={' '}
                <span className="text-amber-300">35</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-violet-300/35 bg-violet-500/20 p-5">
            <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">
              Найти:
            </div>
            <div className="font-display mt-2 text-3xl font-black text-white">
              S<sub className="text-xl text-violet-200">20</sub> &mdash; ?
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-xs leading-relaxed text-white/75">
          Сначала найдите разность <strong>d</strong> и первый член <strong>a₁</strong>, затем вычислите сумму <strong>S₂₀</strong>.
        </div>
      </BentoCard>

      <div className="flex flex-col lg:col-span-8 min-h-[260px]">
        <WhiteboardCanvas boardId="example-2" />
      </div>
    </div>
  </div>
);

/* ============================================================================
   SLIDE 12: ПРИМЕР 3 — ЖИЗНЕННАЯ ЗАДАЧА (ТОЛЬКО УСЛОВИЕ + ЧИСТАЯ ДОСКА!)
   БЕЗ ШАГОВ РЕШЕНИЯ!
   ============================================================================ */
export const Slide12Example3: React.FC = () => (
  <div className="flex h-full max-h-[78dvh] flex-col gap-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <span className="text-xs font-bold tracking-widest text-amber-300 uppercase">
          Раздел 05 • Практика у доски (Задача 3 из 3)
        </span>
        <AnimatedText
          as="h2"
          mode="words"
          text="5. Пример 3 — Жизненная задача о местах в зале"
          className="font-display mt-0.5 text-2xl font-black text-white md:text-3xl"
        />
      </div>
      <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-500/15 px-3.5 py-1 text-xs font-bold text-amber-200">
        <PenTool className="h-3.5 w-3.5" />
        <span>Живое решение кистью</span>
      </span>
    </div>

    <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 min-h-0">
      <BentoCard
        variant="amber"
        tilt={false}
        className="flex flex-col justify-between p-6 lg:col-span-4"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-amber-200" />
            <span className="text-xs font-bold tracking-wider text-amber-100 uppercase">
              Прикладная задача
            </span>
          </div>

          <p className="rounded-2xl border border-white/20 bg-black/25 p-4 text-base leading-relaxed font-medium text-white md:text-lg">
            В зале <strong className="text-amber-300">15 рядов</strong>. В первом ряду{' '}
            <strong className="text-sky-300">20 мест</strong>, а в каждом следующем на{' '}
            <strong className="text-emerald-300">2 места больше</strong>.
          </p>

          <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="rounded-xl border border-white/15 bg-white/10 p-2.5">
              <div className="text-[11px] text-white/70">Рядов (n)</div>
              <div className="font-display text-xl font-black text-amber-200">15</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-2.5">
              <div className="text-[11px] text-white/70">1-й ряд (a₁)</div>
              <div className="font-display text-xl font-black text-sky-200">20</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-2.5">
              <div className="text-[11px] text-white/70">Шаг (d)</div>
              <div className="font-display text-xl font-black text-emerald-200">+2</div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/25 bg-white/12 p-4">
            <div className="text-xs font-bold tracking-wider text-amber-200 uppercase">Вопрос:</div>
            <div className="font-display mt-1 text-xl font-black text-white md:text-2xl">
              Сколько всего мест в зале?
            </div>
          </div>
        </div>
      </BentoCard>

      <div className="flex flex-col lg:col-span-8 min-h-[260px]">
        <WhiteboardCanvas boardId="example-3" />
      </div>
    </div>
  </div>
);

/* ============================================================================
   SLIDE 13: ВСЕ ФОРМУЛЫ НА ОДНОМ ЭКРАНЕ + ЖИВОЙ ТРЕНАЖЁР RECHARTS
   (Использует нейтральные значения по умолчанию a1=5, d=2, n=8 — НЕ спойлерит Примеры 1-3!)
   ============================================================================ */
export const Slide13FormulaAtlas: React.FC = () => {
  const [a1, setA1] = useState(5);
  const [d, setD] = useState(2);
  const [n, setN] = useState(8);

  const an = a1 + (n - 1) * d;
  const sn = ((a1 + an) * n) / 2;

  const chartData = Array.from({ length: n }, (_, i) => ({
    idx: `a${i + 1}`,
    val: a1 + i * d,
  }));

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-sky-300 uppercase">
          Сводный справочник • Все формулы темы
        </span>
        <AnimatedText
          as="h2"
          mode="blur"
          text="Система формул и интерактивная модель"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <StaggerGroup className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
          <StaggerItem>
            <BentoCard variant="panel" className="h-full p-4">
              <div className="text-[11px] font-bold text-violet-300 uppercase">1. Определение и разность</div>
              <div className="font-display mt-2 text-xl font-black text-white">
                aₙ₊₁ = aₙ + d
              </div>
              <div className="font-display mt-1 text-base font-bold text-sky-300">
                d = a₂ &minus; a₁
              </div>
            </BentoCard>
          </StaggerItem>

          <StaggerItem>
            <BentoCard variant="highlight" className="h-full p-4">
              <div className="text-[11px] font-bold text-violet-200 uppercase">2. Формула n-го члена</div>
              <div className="font-display mt-2 text-xl font-black text-white">
                aₙ = a₁ + (n &minus; 1)&middot;d
              </div>
              <div className="mt-1 text-xs text-white/75">(n &minus; 1) шагов величиной d</div>
            </BentoCard>
          </StaggerItem>

          <StaggerItem>
            <BentoCard variant="emerald" className="h-full p-4">
              <div className="text-[11px] font-bold text-emerald-200 uppercase">3. Свойство соседей</div>
              <div className="font-display mt-2 text-xl font-black text-white">
                aₙ = (aₙ₋₁ + aₙ₊₁) / 2
              </div>
              <div className="mt-1 text-xs text-white/75">Среднее арифметическое</div>
            </BentoCard>
          </StaggerItem>

          <StaggerItem>
            <BentoCard variant="amber" className="h-full p-4">
              <div className="text-[11px] font-bold text-amber-200 uppercase">4. Сумма первых n членов</div>
              <div className="font-display mt-1.5 text-lg font-black text-white">
                Sₙ = (a₁ + aₙ)&middot;n / 2
              </div>
              <div className="font-display mt-1 text-sm font-bold text-amber-200">
                Sₙ = (2a₁ + (n &minus; 1)&middot;d)&middot;n / 2
              </div>
            </BentoCard>
          </StaggerItem>
        </StaggerGroup>

        <BentoCard variant="panel" noSwipe className="p-5 lg:col-span-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-white">
              <Sliders className="h-4 w-4 text-violet-300" />
              <span>Демо-модель:</span>
            </div>
            <div className="flex items-center gap-3 font-display text-sm font-extrabold tabular-nums">
              <span className="rounded-lg bg-violet-500/25 px-2.5 py-1 text-violet-200">
                a₍{n}₎ = {an}
              </span>
              <span className="rounded-lg bg-emerald-500/25 px-2.5 py-1 text-emerald-200">
                S₍{n}₎ = {sn}
              </span>
            </div>
          </div>

          <div className="mb-3 grid grid-cols-3 gap-3 text-xs" data-no-swipe="true">
            <label className="flex flex-col gap-1">
              <span className="text-white/75">a₁ = {a1}</span>
              <input
                type="range"
                min={-10}
                max={25}
                value={a1}
                onChange={(e) => setA1(Number(e.target.value))}
                className="accent-violet-400"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-white/75">d = {d}</span>
              <input
                type="range"
                min={-6}
                max={8}
                value={d}
                onChange={(e) => setD(Number(e.target.value))}
                className="accent-fuchsia-400"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-white/75">n = {n}</span>
              <input
                type="range"
                min={4}
                max={12}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="accent-emerald-400"
              />
            </label>
          </div>

          <div className="h-[155px] w-full" data-no-swipe="true">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="idx" stroke="rgba(255,255,255,0.65)" tick={{ fontSize: 11 }} />
                <YAxis stroke="rgba(255,255,255,0.65)" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(20, 14, 48, 0.94)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    borderRadius: '14px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="val" name="Значение члена" fill="#A78BFA" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 14: КАК ОТВЕЧАТЬ НА ЭКЗАМЕНЕ (ИНТЕРАКТИВНАЯ БЛОК-СХЕМА + iMESSAGE)
   ============================================================================ */
const EXAM_FLOW_NODES = [
  {
    step: '01',
    title: 'Определение',
    formula: 'aₙ₊₁ = aₙ + d',
    cue: 'Начните чётко: «Арифметическая прогрессия — это последовательность чисел, где каждый член, начиная со второго, равен предыдущему плюс одно и то же число d».',
  },
  {
    step: '02',
    title: 'Разность d',
    formula: 'd = a₂ − a₁',
    cue: 'Поясните знак разности: при d > 0 прогрессия возрастает, при d < 0 — убывает, при d = 0 — все члены равны.',
  },
  {
    step: '03',
    title: 'Формула n-го члена',
    formula: 'aₙ = a₁ + (n − 1)·d',
    cue: 'Объясните смысл скобки (n − 1): от первого члена до n-го нужно сделать ровно (n − 1) шагов величиной d.',
  },
  {
    step: '04',
    title: 'Свойство',
    formula: 'aₙ = (aₙ₋₁ + aₙ₊₁) / 2',
    cue: 'Сформулируйте характеристическое свойство: каждый член (со второго) равен среднему арифметическому двух соседних.',
  },
  {
    step: '05',
    title: 'Сумма с выводом',
    formula: 'Sₙ = (a₁ + aₙ)·n / 2',
    cue: 'Обязательно запишите сумму дважды — в прямом и обратном порядке — и покажите, что 2Sₙ = (a₁ + aₙ)·n, приведя пример Гаусса (50 пар по 101 = 5050).',
  },
  {
    step: '06',
    title: 'Примеры у доски',
    formula: 'Примеры 1, 2, 3',
    cue: 'Решите у доски три задачи от базовой к жизненной (места в зале), комментируя вслух каждую подстановку в формулу.',
  },
];

export const Slide14ExamRoadmap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<number>(4);
  const current = EXAM_FLOW_NODES[selectedNode];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-amber-300 uppercase">
          Стратегия идеальной защиты • Алгоритм выступления
        </span>
        <AnimatedText
          as="h2"
          mode="reveal"
          text="Как отвечать на экзамене"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      {/* Интерактивные басылатын блок-схема түйіндері */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {EXAM_FLOW_NODES.map((node, idx) => {
          const active = idx === selectedNode;
          return (
            <BentoCard
              key={node.step}
              variant={active ? 'highlight' : 'panel'}
              onClick={() => setSelectedNode(idx)}
              className={`p-4 transition ${active ? 'ring-2 ring-white/80' : 'opacity-85 hover:opacity-100'}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-black text-violet-300">
                  ШАГ {node.step}
                </span>
                <CheckCircle
                  className={`h-4 w-4 ${active ? 'text-emerald-300' : 'text-white/25'}`}
                />
              </div>
              <div className="font-display mt-2 text-base font-extrabold text-white leading-snug">
                {node.title}
              </div>
              <div className="mt-1.5 text-xs font-semibold text-violet-200/85">{node.formula}</div>
            </BentoCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <IMessageBubble
            key={selectedNode}
            sender={`Речевая подсказка • Этап ${current.step}: ${current.title}`}
            className="h-full"
          >
            {current.cue}
          </IMessageBubble>
        </div>

        <BentoCard variant="amber" className="p-5 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-200 uppercase">
            <Award className="h-4 w-4" />
            <span>Главное правило ответа</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-white/95 md:text-[15px]">
            Идите строго по порядку:{' '}
            <strong>
              определение &rarr; разность &rarr; формула n-го члена &rarr; свойство &rarr; сумма с
              выводом &rarr; примеры
            </strong>
            . Вывод формулы суммы сразу показывает комиссии глубокое понимание темы!
          </p>
        </BentoCard>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 15: ФИНАЛЬНЫЙ СЛАЙД (ЗАКЛЮЧЕНИЕ И БЫСТРЫЙ ПЕРЕХОД)
   ============================================================================ */
export const Slide15Finale: React.FC<{ onGoToSlide: (idx: number) => void }> = ({
  onGoToSlide,
}) => (
  <div className="flex flex-col items-center justify-center gap-6 text-center">
    <Floating3DEmblem label="∑" />

    <div className="space-y-3">
      <span className="inline-block rounded-full border border-emerald-300/35 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold tracking-widest text-emerald-200 uppercase">
        Доклад завершён • Готов к вопросам комиссии
      </span>
      <AnimatedText
        as="h2"
        mode="chars"
        text="Благодарю за внимание!"
        className="font-display text-4xl font-black text-white sm:text-5xl xl:text-6xl"
      />
      <AnimatedText
        as="p"
        mode="blur"
        delay={0.2}
        text="Арифметическая прогрессия позволяет описать любой процесс с постоянным шагом изменения и мгновенно вычислять сумму сколь угодно длинного ряда."
        className="mx-auto max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
      />
    </div>

    {/* Быстрый возврат к любому разделу во время вопросов комиссии */}
    <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-3xl">
      <button
        type="button"
        onClick={() => onGoToSlide(1)}
        className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
      >
        Определение (02)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(4)}
        className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
      >
        Формула aₙ (05)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(7)}
        className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
      >
        Вывод суммы Sₙ (08)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(9)}
        className="rounded-full border border-violet-300/35 bg-violet-500/20 px-4 py-2 text-xs font-bold text-violet-100 transition hover:bg-violet-500/35"
      >
        Пример 1 у доски (10)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(10)}
        className="rounded-full border border-emerald-300/35 bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-100 transition hover:bg-emerald-500/35"
      >
        Пример 2 у доски (11)
      </button>
      <button
        type="button"
        onClick={() => onGoToSlide(11)}
        className="rounded-full border border-amber-300/35 bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-100 transition hover:bg-amber-500/35"
      >
        Пример 3 у доски (12)
      </button>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
      <ClayButton onClick={() => onGoToSlide(0)}>
        <RotateCcw className="h-4 w-4" />
        <span>В начало презентации</span>
      </ClayButton>

      <a
        href="/download/guide.docx"
        download="Арифметическая_прогрессия_Сессия_Речь_и_Конспект.docx"
        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-white/20"
      >
        <Download className="h-4 w-4 text-violet-300" />
        <span>Конспект речи (.docx)</span>
      </a>
    </div>
  </div>
);
