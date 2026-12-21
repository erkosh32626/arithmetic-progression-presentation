import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Minus,
  Scale,
  Lightbulb,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BentoCard,
  ClayButton,
  Floating3DEmblem,
} from '../components/BentoCard';
import {
  AnimatedText,
  CountUp,
  StaggerGroup,
  StaggerItem,
} from '../components/MicroAnimations';

/* ============================================================================
   SLIDE 01: ТИТУЛЬНЫЙ СЛАЙД
   ============================================================================ */
export const Slide01Hero: React.FC<{ onStart: () => void; onJumpToExamples: () => void }> = ({
  onStart,
  onJumpToExamples,
}) => (
  <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
    <div className="flex flex-col gap-5 lg:col-span-7">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-300/30 bg-violet-500/15 px-4 py-1.5 text-xs font-bold tracking-widest text-violet-200 uppercase">
        <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
        <span>Алгебра • 9 класс • Выполнил: Асқар Еркебұлан</span>
      </div>

      <div>
        <AnimatedText
          as="h1"
          mode="chars"
          text="Арифметическая прогрессия"
          className="font-display text-4xl leading-[1.08] font-black tracking-tight text-white sm:text-5xl xl:text-6xl"
        />
        <AnimatedText
          as="div"
          mode="gradient"
          delay={0.22}
          text="и сумма её членов"
          className="font-display mt-1 text-3xl leading-tight font-extrabold sm:text-4xl xl:text-5xl"
        />
      </div>

      <AnimatedText
        as="p"
        mode="blur"
        delay={0.3}
        text="Строгое определение, разность прогрессии, формула n-го члена, характеристическое свойство, вывод суммы по методу Гаусса и решение задач у доски."
        className="max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
      />

      <div className="flex flex-wrap items-center gap-3.5 pt-1">
        <ClayButton onClick={onStart}>
          <span>Начать презентацию</span>
          <ArrowRight className="h-4 w-4" />
        </ClayButton>
        <button
          type="button"
          onClick={onJumpToExamples}
          className="rounded-full border border-white/25 bg-white/10 px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-white/20"
        >
          К примерам у доски (№ 1–3)
        </button>
      </div>
    </div>

    <StaggerGroup className="grid grid-cols-2 gap-4 lg:col-span-5">
      <StaggerItem className="col-span-2">
        <BentoCard variant="highlight" className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">
                Ключевой закон шага
              </div>
              <div className="font-display mt-2 text-3xl font-black tracking-tight text-white md:text-4xl">
                a<sub className="text-xl text-violet-200">n+1</sub> = a
                <sub className="text-xl text-violet-200">n</sub> +{' '}
                <span className="text-fuchsia-300">d</span>
              </div>
              <p className="mt-2 text-sm text-white/80">
                Постоянная разность <strong>d</strong> связывает все члены последовательности в единую систему.
              </p>
            </div>
            <Floating3DEmblem label="aₙ" />
          </div>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="emerald" className="p-5">
          <div className="text-xs font-bold tracking-wider text-emerald-200 uppercase">
            Сумма Гаусса (1…100)
          </div>
          <div className="font-display mt-1.5 text-3xl font-black text-white md:text-4xl">
            <CountUp end={5050} duration={1.4} />
          </div>
          <div className="mt-1 text-xs text-emerald-100/80">50 пар по 101 за секунды</div>
        </BentoCard>
      </StaggerItem>

      <StaggerItem>
        <BentoCard variant="amber" className="p-5">
          <div className="text-xs font-bold tracking-wider text-amber-200 uppercase">
            Основные разделы
          </div>
          <div className="font-display mt-1.5 text-3xl font-black text-white md:text-4xl">
            <CountUp end={5} duration={1.1} suffix=" блоков" />
          </div>
          <div className="mt-1 text-xs text-amber-100/80">Теория, формулы и 3 задачи</div>
        </BentoCard>
      </StaggerItem>
    </StaggerGroup>
  </div>
);

/* ============================================================================
   SLIDE 02: ОПРЕДЕЛЕНИЕ АРИФМЕТИЧЕСКОЙ ПРОГРЕССИИ
   ============================================================================ */
export const Slide02Definition: React.FC = () => {
  const sampleChain = [2, 5, 8, 11, 14];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold tracking-widest text-violet-300 uppercase">
            Раздел 01 • Фундамент темы
          </span>
          <AnimatedText
            as="h2"
            mode="reveal"
            text="1. Определение арифметической прогрессии"
            className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
          />
        </div>
        <Floating3DEmblem label="+d" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BentoCard variant="panel" className="flex flex-col justify-between p-6 md:p-7 lg:col-span-7">
          <div>
            <span className="inline-block rounded-full bg-white/12 px-3.5 py-1 text-xs font-bold tracking-wider text-violet-200 uppercase">
              Строгая формулировка
            </span>
            <p className="mt-4 text-lg leading-relaxed text-white/95 md:text-2xl">
              <strong className="text-violet-200">Арифметическая прогрессия</strong> — это
              последовательность чисел, в которой каждый член, начиная со второго, равен
              предыдущему, сложенному с одним и тем же числом{' '}
              <strong className="rounded-lg bg-fuchsia-500/25 px-2 py-0.5 text-fuchsia-200">
                d
              </strong>
              .
            </p>
          </div>

          {/* Наглядная цепочка переходов +d */}
          <div className="mt-6">
            <div className="mb-2.5 text-xs font-bold tracking-wider text-white/60 uppercase">
              Наглядный ритм последовательности (пример при d = +3):
            </div>
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              {sampleChain.map((num, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 shadow-inner">
                    <span className="text-[11px] font-semibold text-violet-200">
                      a<sub>{idx + 1}</sub>
                    </span>
                    <span className="font-display text-xl font-black text-white md:text-2xl tabular-nums">
                      {num}
                    </span>
                  </div>
                  {idx < sampleChain.length - 1 && (
                    <span className="rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-2.5 py-1 text-xs font-extrabold text-white shadow-[0_0_12px_rgba(217,70,239,0.5)]">
                      +3
                    </span>
                  )}
                </React.Fragment>
              ))}
              <span className="font-display text-xl font-bold text-white/50">…</span>
            </div>
          </div>
        </BentoCard>

        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <BentoCard variant="highlight" className="flex h-full flex-col justify-between p-6 md:p-7">
            <div>
              <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">
                Рекуррентная запись
              </div>
              <div className="font-display my-5 text-4xl font-black tracking-tight text-white md:text-5xl">
                a<sub className="text-2xl text-violet-200">n+1</sub> = a
                <sub className="text-2xl text-violet-200">n</sub> +{' '}
                <span className="text-fuchsia-300">d</span>
              </div>
              <p className="text-sm leading-relaxed text-white/85 md:text-base">
                Зная текущий член <strong>aₙ</strong> и постоянное число <strong>d</strong>, мы всегда можем получить следующий член <strong>aₙ₊₁</strong>.
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-white/15 bg-black/20 px-4 py-3 text-sm text-white/85">
              Постоянство шага <strong className="text-fuchsia-300">d</strong> на каждом переходе — главный признак арифметической прогрессии.
            </div>
          </BentoCard>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 03: РАЗНОСТЬ ПРОГРЕССИИ (d)
   ============================================================================ */
export const Slide03Difference: React.FC = () => {
  const [openCard, setOpenCard] = useState<number>(0);

  const cards = [
    {
      variant: 'highlight' as const,
      badge: 'Базовая формула',
      title: 'd = a₂ − a₁',
      detail:
        'Достаточно вычесть первый член из второго, если заранее известно, что последовательность является арифметической прогрессией.',
    },
    {
      variant: 'emerald' as const,
      badge: 'Общая проверка',
      title: 'd = aₙ₊₁ − aₙ',
      detail:
        'Разность между любым членом и предыдущим должна оставаться строго одинаковой на всём протяжении ряда.',
    },
    {
      variant: 'amber' as const,
      badge: 'Роль знака d',
      title: 'Знак определяет рост',
      detail:
        'Положительное d ведёт ряд вверх, отрицательное d уменьшает члены, а при d = 0 последовательность остаётся постоянной.',
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-sky-300 uppercase">
          Раздел 01 • Постоянный шаг
        </span>
        <AnimatedText
          as="h2"
          mode="words"
          text="Разность арифметической прогрессии"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <BentoCard variant="highlight" className="p-6 md:p-7">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">
              Определение разности
            </div>
            <p className="mt-2 text-lg leading-relaxed text-white md:text-2xl">
              Число <strong className="text-fuchsia-300">d</strong> называется{' '}
              <strong>разностью прогрессии</strong>:
            </p>
          </div>
          <div className="rounded-3xl border border-white/25 bg-black/25 px-7 py-4 font-display text-3xl font-black text-white shadow-lg md:text-5xl">
            <span className="text-sky-300">d</span> = a<sub className="text-2xl">2</sub> &minus; a
            <sub className="text-2xl">1</sub>
          </div>
        </div>
      </BentoCard>

      <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((c, idx) => {
          const active = openCard === idx;
          return (
            <StaggerItem key={idx}>
              <BentoCard
                variant={c.variant}
                onClick={() => setOpenCard(idx)}
                className={`h-full p-6 transition ${active ? 'ring-2 ring-white/60' : 'opacity-90'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    {c.badge}
                  </span>
                  <Compass className="h-4 w-4 text-white/75" />
                </div>
                <div className="font-display mt-4 text-2xl font-black text-white md:text-3xl">
                  {c.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/85">{c.detail}</p>
              </BentoCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </div>
  );
};

/* ============================================================================
   SLIDE 04: ВИДЫ ПРОГРЕССИИ (d > 0, d < 0, d = 0) + ГРАФИК RECHARTS
   ============================================================================ */
const TYPES_CHART_DATA = [
  { n: 'n=1', inc: 2, dec: 20, flat: 7 },
  { n: 'n=2', inc: 5, dec: 15, flat: 7 },
  { n: 'n=3', inc: 8, dec: 10, flat: 7 },
  { n: 'n=4', inc: 11, dec: 5, flat: 7 },
  { n: 'n=5', inc: 14, dec: 0, flat: 7 },
];

export const Slide04TypesChart: React.FC = () => {
  const [focusLine, setFocusLine] = useState<'all' | 'inc' | 'dec' | 'flat'>('all');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            Раздел 01 • Поведение последовательности
          </span>
          <AnimatedText
            as="h2"
            mode="blur"
            text="Три вида прогрессии в зависимости от знака d"
            className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
          />
        </div>
        <button
          type="button"
          onClick={() => setFocusLine('all')}
          className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white/90 hover:bg-white/20"
        >
          Показать все 3 линии
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-3.5 lg:col-span-5">
          <BentoCard
            variant="emerald"
            onClick={() => setFocusLine(focusLine === 'inc' ? 'all' : 'inc')}
            className={`p-5 ${focusLine === 'inc' ? 'ring-2 ring-emerald-300' : ''}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-extrabold text-emerald-200">
                Если d &gt; 0 — возрастает
              </span>
              <TrendingUp className="h-5 w-5 text-emerald-300" />
            </div>
            <div className="font-display mt-2 text-2xl font-black text-white tabular-nums">
              2, 5, 8, 11… <span className="text-base font-bold text-emerald-200">(d = 3)</span>
            </div>
          </BentoCard>

          <BentoCard
            variant="amber"
            onClick={() => setFocusLine(focusLine === 'dec' ? 'all' : 'dec')}
            className={`p-5 ${focusLine === 'dec' ? 'ring-2 ring-amber-300' : ''}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-extrabold text-amber-200">
                Если d &lt; 0 — убывает
              </span>
              <TrendingDown className="h-5 w-5 text-amber-300" />
            </div>
            <div className="font-display mt-2 text-2xl font-black text-white tabular-nums">
              20, 15, 10, 5… <span className="text-base font-bold text-amber-200">(d = &minus;5)</span>
            </div>
          </BentoCard>

          <BentoCard
            variant="panel"
            onClick={() => setFocusLine(focusLine === 'flat' ? 'all' : 'flat')}
            className={`p-5 ${focusLine === 'flat' ? 'ring-2 ring-sky-300' : ''}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-extrabold text-sky-200">
                Если d = 0 — все члены равны
              </span>
              <Minus className="h-5 w-5 text-sky-300" />
            </div>
            <div className="font-display mt-2 text-2xl font-black text-white tabular-nums">
              7, 7, 7… <span className="text-base font-bold text-sky-200">(постоянная)</span>
            </div>
          </BentoCard>
        </div>

        <BentoCard variant="panel" noSwipe className="p-5 md:p-6 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-sm font-bold text-white/85">
              Линейный график членов прогрессии (нажмите на карточку слева)
            </span>
            <span className="text-xs text-white/55">Точки лежат на прямой</span>
          </div>
          <div className="h-[240px] w-full" data-no-swipe="true">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TYPES_CHART_DATA} margin={{ top: 10, right: 18, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.12)" />
                <XAxis dataKey="n" stroke="rgba(255,255,255,0.65)" tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.65)" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(20, 14, 48, 0.92)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    borderRadius: '16px',
                    color: '#fff',
                  }}
                />
                {(focusLine === 'all' || focusLine === 'inc') && (
                  <Line
                    type="monotone"
                    dataKey="inc"
                    name="d = 3 (2, 5, 8, 11…)"
                    stroke="#34D399"
                    strokeWidth={3.5}
                    dot={{ r: 5, fill: '#34D399' }}
                  />
                )}
                {(focusLine === 'all' || focusLine === 'dec') && (
                  <Line
                    type="monotone"
                    dataKey="dec"
                    name="d = −5 (20, 15, 10, 5…)"
                    stroke="#FBBF24"
                    strokeWidth={3.5}
                    dot={{ r: 5, fill: '#FBBF24' }}
                  />
                )}
                {(focusLine === 'all' || focusLine === 'flat') && (
                  <Line
                    type="monotone"
                    dataKey="flat"
                    name="d = 0 (7, 7, 7…)"
                    stroke="#38BDF8"
                    strokeWidth={3.5}
                    dot={{ r: 5, fill: '#38BDF8' }}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 05: ФОРМУЛА n-ГО ЧЛЕНА
   ============================================================================ */
export const Slide05NthTerm: React.FC = () => {
  const [targetN, setTargetN] = useState<number>(5);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-violet-300 uppercase">
          Раздел 02 • Прямой расчёт любого элемента
        </span>
        <AnimatedText
          as="h2"
          mode="chars"
          text="2. Формула n-го члена прогрессии"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <BentoCard variant="highlight" className="p-7 md:p-8">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-violet-100 uppercase">
              Главная рабочая формула
            </span>
            <div className="font-display mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl xl:text-6xl">
              a<sub className="text-2xl text-violet-200">n</sub> = a
              <sub className="text-2xl text-violet-200">1</sub> + (
              <span className="text-sky-300">n &minus; 1</span>) &middot;{' '}
              <span className="text-fuchsia-300">d</span>
            </div>
          </div>

          <div className="max-w-md rounded-2xl border border-white/20 bg-black/20 p-5">
            <p className="text-base leading-relaxed text-white/95 md:text-lg">
              От первого члена до <strong>n</strong>-го нужно сделать ровно{' '}
              <strong className="text-sky-300">(n &minus; 1) шагов</strong>, каждый величиной{' '}
              <strong className="text-fuchsia-300">d</strong>.
            </p>
          </div>
        </div>
      </BentoCard>

      {/* Интерактивная лестница шагов (n - 1) */}
      <BentoCard variant="panel" noSwipe className="p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-sm font-bold text-white/90 md:text-base">
            Интерактивная проверка шагов: до{' '}
            <span className="text-sky-300">a₍{targetN}₎</span> нужно сделать{' '}
            <span className="rounded-lg bg-fuchsia-500/30 px-2 py-0.5 text-fuchsia-200">
              {targetN} &minus; 1 = {targetN - 1}
            </span>{' '}
            шага по <strong>+d</strong>
          </div>

          <div className="flex items-center gap-1.5" data-no-swipe="true">
            {[2, 3, 4, 5, 6, 7].map((nVal) => (
              <button
                key={nVal}
                type="button"
                onClick={() => setTargetN(nVal)}
                className={`rounded-xl px-3 py-1.5 font-display text-xs font-extrabold transition ${
                  targetN === nVal
                    ? 'bg-white text-[#241B4D] shadow-[0_0_14px_rgba(255,255,255,0.7)]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                n = {nVal}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {Array.from({ length: targetN }).map((_, i) => (
            <React.Fragment key={i}>
              <div
                className={`flex h-13 min-w-[58px] items-center justify-center rounded-2xl border px-3 font-display text-lg font-black ${
                  i === 0
                    ? 'border-sky-300/50 bg-sky-500/25 text-sky-100'
                    : i === targetN - 1
                    ? 'border-fuchsia-300/60 bg-fuchsia-500/30 text-white shadow-[0_0_18px_rgba(217,70,239,0.45)]'
                    : 'border-white/20 bg-white/10 text-white/90'
                }`}
              >
                a<sub className="text-xs">{i + 1}</sub>
              </div>
              {i < targetN - 1 && (
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold text-fuchsia-300">шаг {i + 1}</span>
                  <span className="rounded-full bg-violet-500/35 px-2.5 py-0.5 text-xs font-extrabold text-violet-100">
                    +d
                  </span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </BentoCard>
    </div>
  );
};

/* ============================================================================
   SLIDE 06: ХАРАКТЕРИСТИЧЕСКОЕ СВОЙСТВО
   ============================================================================ */
export const Slide06Property: React.FC = () => {
  const triads = [
    { prev: 5, mid: 8, next: 11, label: 'd = +3' },
    { prev: 20, mid: 15, next: 10, label: 'd = −5' },
    { prev: 12, mid: 25, next: 38, label: 'd = +13' },
  ];
  const [selected, setSelected] = useState(0);
  const cur = triads[selected];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            Раздел 03 • Связь соседних членов
          </span>
          <AnimatedText
            as="h2"
            mode="reveal"
            text="3. Характеристическое свойство прогрессии"
            className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
          />
        </div>
        <Floating3DEmblem label="÷2" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BentoCard variant="emerald" className="flex flex-col justify-between p-7 lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-200 uppercase">
              <Scale className="h-4 w-4" />
              <span>Среднее арифметическое соседей</span>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-white/95 md:text-xl">
              Каждый член, начиная со второго (кроме последнего в конечной прогрессии), равен{' '}
              <strong className="text-emerald-200">среднему арифметическому соседних</strong>:
            </p>
          </div>

          <div className="my-5 flex items-center justify-center rounded-3xl border border-white/25 bg-black/25 px-6 py-6">
            <div className="font-display flex items-center gap-4 text-3xl font-black text-white sm:text-5xl">
              <span>
                a<sub className="text-2xl text-emerald-200">n</sub>
              </span>
              <span>=</span>
              <span className="inline-flex flex-col items-center leading-tight">
                <span className="border-b-2 border-white px-4 pb-1">
                  a<sub className="text-xl text-sky-200">n&minus;1</sub> + a
                  <sub className="text-xl text-fuchsia-200">n+1</sub>
                </span>
                <span className="pt-1 text-emerald-300">2</span>
              </span>
            </div>
          </div>
        </BentoCard>

        <BentoCard variant="panel" className="flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">
              Живая числовая проверка
            </div>
            <div className="mt-3 flex gap-2">
              {triads.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelected(i)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    selected === i
                      ? 'bg-emerald-400 text-[#132a22] shadow-[0_0_14px_rgba(52,211,153,0.6)]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {t.prev}, {t.mid}, {t.next}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl border border-sky-300/30 bg-sky-500/15 p-3">
                <div className="text-xs text-sky-200">aₙ₋₁ (левый)</div>
                <div className="font-display mt-1 text-2xl font-black text-white">{cur.prev}</div>
              </div>
              <div className="rounded-2xl border-2 border-emerald-300/70 bg-emerald-500/25 p-3 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <div className="text-xs font-bold text-emerald-200">aₙ (центр)</div>
                <div className="font-display mt-1 text-2xl font-black text-white">{cur.mid}</div>
              </div>
              <div className="rounded-2xl border border-fuchsia-300/30 bg-fuchsia-500/15 p-3">
                <div className="text-xs text-fuchsia-200">aₙ₊₁ (правый)</div>
                <div className="font-display mt-1 text-2xl font-black text-white">{cur.next}</div>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/15 bg-white/8 p-4 text-center font-display text-lg font-bold text-white">
            ({cur.prev} + {cur.next}) / 2 = {cur.prev + cur.next} / 2 ={' '}
            <span className="text-emerald-300">{cur.mid}</span>
          </div>
        </BentoCard>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 07: СУММА ПЕРВЫХ n ЧЛЕНОВ (ДВЕ ФОРМУЛЫ)
   ============================================================================ */
export const Slide07SumFormulas: React.FC = () => {
  const [showSubstitution, setShowSubstitution] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="text-xs font-bold tracking-widest text-fuchsia-300 uppercase">
          Раздел 04 • Суммирование прогрессии
        </span>
        <AnimatedText
          as="h2"
          mode="words"
          text="4. Сумма первых n членов арифметической прогрессии"
          className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <BentoCard variant="highlight" className="flex flex-col justify-between p-7">
          <div>
            <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-violet-100 uppercase">
              Формула 1 • Известен последний член aₙ
            </span>
            <div className="font-display my-6 flex items-center justify-center rounded-3xl border border-white/20 bg-black/25 py-6 text-3xl font-black text-white sm:text-4xl">
              <span>
                S<sub className="text-xl text-violet-200">n</sub> ={' '}
              </span>
              <span className="mx-2 inline-flex flex-col items-center leading-tight">
                <span className="border-b-2 border-white px-3 pb-1">
                  (a<sub className="text-lg">1</sub> + a<sub className="text-lg">n</sub>) &middot; n
                </span>
                <span className="pt-1 text-fuchsia-300">2</span>
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/85 md:text-base">
            Полусумма первого и последнего членов, умноженная на количество членов <strong>n</strong>.
          </p>
        </BentoCard>

        <BentoCard variant="emerald" className="flex flex-col justify-between p-7">
          <div>
            <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-100 uppercase">
              Формула 2 • Если aₙ неизвестен
            </span>
            <div className="font-display my-6 flex items-center justify-center rounded-3xl border border-white/20 bg-black/25 py-6 text-2xl font-black text-white sm:text-4xl">
              <span>
                S<sub className="text-xl text-emerald-200">n</sub> ={' '}
              </span>
              <span className="mx-2 inline-flex flex-col items-center leading-tight">
                <span className="border-b-2 border-white px-3 pb-1">
                  (2a<sub className="text-lg">1</sub> + (n &minus; 1)&middot;d) &middot; n
                </span>
                <span className="pt-1 text-emerald-300">2</span>
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/85 md:text-base">
            Позволяет сразу найти сумму, зная только первый член <strong>a₁</strong>, шаг{' '}
            <strong>d</strong> и число членов <strong>n</strong>.
          </p>
        </BentoCard>
      </div>

      <BentoCard
        variant="panel"
        onClick={() => setShowSubstitution((v) => !v)}
        className="p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-violet-300" />
            <span className="font-display text-sm font-bold text-white md:text-base">
              Как вторая формула получается из первой? (Нажмите, чтобы раскрыть связь)
            </span>
          </div>
          <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold text-violet-200">
            {showSubstitution ? 'Скрыть подстановку' : 'Показать подстановку'}
          </span>
        </div>
        {showSubstitution && (
          <div className="mt-3 rounded-2xl border border-violet-300/25 bg-violet-500/15 px-4 py-3 font-display text-sm font-bold text-white md:text-base">
            Подставим <span className="text-sky-300">aₙ = a₁ + (n &minus; 1)&middot;d</span> в сумму{' '}
            <span className="text-violet-200">a₁ + aₙ</span> &rArr; получим{' '}
            <span className="text-emerald-300">a₁ + a₁ + (n &minus; 1)&middot;d = 2a₁ + (n &minus; 1)&middot;d</span>!
          </div>
        )}
      </BentoCard>
    </div>
  );
};

/* ============================================================================
   SLIDE 08: ВЫВОД ФОРМУЛЫ СУММЫ (ДОКАЗАТЕЛЬСТВО)
   ============================================================================ */
export const Slide08Derivation: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(3);

  const steps = [
    {
      num: 'Шаг 1',
      title: 'Запишем сумму в прямом порядке:',
      formula: 'Sₙ = a₁ + a₂ + … + aₙ₋₁ + aₙ',
    },
    {
      num: 'Шаг 2',
      title: 'Запишем эту же сумму в обратном порядке:',
      formula: 'Sₙ = aₙ + aₙ₋₁ + … + a₂ + a₁',
    },
    {
      num: 'Шаг 3',
      title: 'Сложим два равенства почленно:',
      formula: 'Каждая вертикальная пара равна (a₁ + aₙ), а всего таких пар ровно n.',
    },
    {
      num: 'Шаг 4',
      title: 'Разделим обе части на 2:',
      formula: '2Sₙ = (a₁ + aₙ)·n   ⇒   Sₙ = (a₁ + aₙ)·n / 2',
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest text-amber-300 uppercase">
            Раздел 04 • Доказательство формулы
          </span>
          <AnimatedText
            as="h2"
            mode="reveal"
            text="Вывод формулы суммы первых n членов"
            className="font-display mt-1 text-3xl font-black text-white md:text-4xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
          {steps.map((st, idx) => {
            const isSelected = activeStep === idx;
            return (
              <BentoCard
                key={idx}
                variant={idx === 3 ? 'highlight' : 'panel'}
                onClick={() => setActiveStep(idx)}
                className={`p-5 ${isSelected ? 'ring-2 ring-white/70' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-extrabold text-violet-200">
                    {st.num}
                  </span>
                  <CheckCircle2
                    className={`h-4 w-4 ${isSelected ? 'text-emerald-300' : 'text-white/30'}`}
                  />
                </div>
                <div className="mt-2.5 text-sm text-white/80">{st.title}</div>
                <div className="font-display mt-2 text-lg font-black text-white md:text-xl">
                  {st.formula}
                </div>
              </BentoCard>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          <BentoCard variant="amber" className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-200 uppercase">
                <Lightbulb className="h-4 w-4" />
                <span>Почему все пары равны?</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/95 md:text-base">
                Во втором столбце <strong>a₂ = a₁ + d</strong>, а{' '}
                <strong>aₙ₋₁ = aₙ &minus; d</strong>. При сложении <strong>+d</strong> и{' '}
                <strong>&minus;d</strong> взаимно уничтожаются, снова давая{' '}
                <strong className="text-amber-200">a₁ + aₙ</strong>!
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-amber-200/25 bg-black/25 px-4 py-3.5 text-center font-display text-sm font-extrabold text-amber-100">
              a₁ + aₙ = a₂ + aₙ₋₁ = … = const
            </div>
          </BentoCard>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   SLIDE 09: ИНТЕРЕСНЫЙ ФАКТ — МЕТОД МАЛЕНЬКОГО ГАУССА (1...100 = 5050)
   ============================================================================ */
const GAUSS_CUMULATIVE = Array.from({ length: 10 }, (_, idx) => {
  const n = (idx + 1) * 10;
  return {
    n: `${n}`,
    sum: ((1 + n) * n) / 2,
  };
});

export const Slide09Gauss: React.FC = () => (
  <div className="flex flex-col gap-5">
    <div>
      <span className="text-xs font-bold tracking-widest text-amber-300 uppercase">
        Раздел 04 • История математики
      </span>
      <AnimatedText
        as="h2"
        mode="gradient"
        text="Интересный факт: задача маленького Гаусса"
        className="font-display mt-1 text-3xl font-black md:text-4xl"
      />
    </div>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-4 lg:col-span-6">
        <BentoCard variant="amber" className="p-6">
          <p className="text-base leading-relaxed text-white/95 md:text-lg">
            По известной истории, маленький <strong>Карл Фридрих Гаусс</strong> мгновенно сложил все
            числа от <strong>1 до 100</strong>: он заметил, что числа складываются в{' '}
            <strong className="text-amber-200">50 одинаковых пар по 101</strong>.
          </p>

          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            {[
              { top: '1', bot: '+ 100' },
              { top: '2', bot: '+ 99' },
              { top: '3', bot: '+ 98' },
              { top: '50', bot: '+ 51' },
            ].map((pair, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/20 bg-black/25 px-2 py-2.5 tabular-nums"
              >
                <div className="font-display text-base font-bold text-sky-300">{pair.top}</div>
                <div className="font-display text-base font-bold text-fuchsia-300">{pair.bot}</div>
                <div className="mt-1 border-t border-white/20 pt-1 font-display text-sm font-black text-amber-200">
                  = 101
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard variant="highlight" className="flex items-center justify-between p-6">
          <div>
            <div className="text-xs font-bold tracking-wider text-violet-200 uppercase">
              50 пар &times; 101
            </div>
            <div className="font-display mt-1 text-2xl font-bold text-white/90">
              S₁₀₀ = (1 + 100) &middot; 100 / 2
            </div>
          </div>
          <div className="font-display text-4xl font-black text-emerald-300 md:text-5xl">
            <CountUp end={5050} duration={1.4} />
          </div>
        </BentoCard>
      </div>

      <BentoCard variant="panel" noSwipe className="p-6 lg:col-span-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-display text-sm font-bold text-white/90">
            Рост суммы Sₙ от n = 10 до n = 100
          </span>
          <span className="rounded-full bg-violet-500/25 px-3 py-0.5 text-xs font-bold text-violet-200">
            S₁₀₀ = 5050
          </span>
        </div>
        <div className="h-[230px] w-full" data-no-swipe="true">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={GAUSS_CUMULATIVE} margin={{ top: 12, right: 14, left: -6, bottom: 0 }}>
              <defs>
                <linearGradient id="gaussFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A855F7" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#A855F7" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.12)" />
              <XAxis dataKey="n" stroke="rgba(255,255,255,0.65)" tick={{ fontSize: 12 }} />
              <YAxis stroke="rgba(255,255,255,0.65)" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(20, 14, 48, 0.94)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  borderRadius: '16px',
                  color: '#fff',
                }}
              />
              <Area
                type="monotone"
                dataKey="sum"
                name="Сумма Sₙ"
                stroke="#E879F9"
                strokeWidth={3}
                fill="url(#gaussFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>
    </div>
  </div>
);
