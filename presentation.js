(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const railTabs = Array.from(document.querySelectorAll('.rail-tab'));
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const slideCounter = document.getElementById('slide-counter');
  const progressFill = document.getElementById('progress-fill');

  // Готовый текст устного выступления на 5–7 минут для каждого слайда
  const SPEAKER_SCRIPTS = [
    {
      tag: 'Речь к слайду 1 • Вступление (0:00–0:35)',
      html: '«Здравствуйте, уважаемые преподаватели! Тема моего сегодняшнего выступления — <strong>„Арифметическая прогрессия и сумма её первых энных членов“</strong> по курсу алгебры девятого класса. В своём докладе я кратко сформулирую цель, представлю определение и все основные формулы, покажу идею их вывода, а затем разберу четыре наглядных примера из учебника.»'
    },
    {
      tag: 'Речь к слайду 2 • Цель и определение (0:35–1:30)',
      html: '«<strong>Цель моей работы</strong> — раскрыть понятие арифметической прогрессии, систематизировать её ключевые формулы и показать, как они применяются на практике. Само слово „прогрессия“ происходит от латинского <em>progressio</em> — „движение вперёд“. <br/><strong>Определение:</strong> числовая последовательность, каждый член которой, начиная со второго, равен предыдущему, сложенному с одним и тем же постоянным числом <strong>дэ</strong>, называется арифметической прогрессией. Число <strong>дэ</strong> называют <strong>разностью прогрессии</strong>. Если дэ больше нуля — прогрессия возрастающая; если дэ меньше нуля — убывающая; если дэ равно нулю — постоянная.»'
    },
    {
      tag: 'Речь к слайду 3 • Все формулы вкратце (1:30–2:50)',
      html: '«На третьем слайде собраны все пять главных формул темы. <br/><strong>Первая:</strong> разность прогрессии <em>дэ равно а эн плюс первое минус а энное</em>. <br/><strong>Вторая:</strong> формула энного члена — <em>а энное равно а первое плюс произведение эн минус один на дэ</em>. Она позволяет сразу найти любой член по его номеру. <br/><strong>Третья:</strong> характеристическое свойство — каждый член, начиная со второго, равен среднему арифметическому двух соседних с ним членов. <br/><strong>Четвёртая и пятая формулы</strong> служат для вычисления суммы первых эн членов <em>эс энное</em>: первая — через полусумму первого и энного членов, умноженную на эн; вторая — через первый член и разность дэ.»'
    },
    {
      tag: 'Речь к слайду 4 • Метод Гаусса и график (2:50–3:45)',
      html: '«Откуда берётся формула суммы? Рассмотрим пример из учебника: сумму натуральных чисел от одного до пятидесяти. Если записать сумму по возрастанию и под ней — по убыванию, то каждая вертикальная пара чисел в сумме даёт <strong>пятьдесят один</strong>. Таких пар пятьдесят, значит удвоенная сумма равна пятьдесят один умножить на пятьдесят, а сама сумма равна <strong>одной тысяче двумстам семидесяти пяти</strong>. <br/>Справа показан геометрический смысл: формула энного члена задаёт линейную функцию на множестве натуральных чисел, поэтому все точки графика прогрессии лежат на одной прямой.»'
    },
    {
      tag: 'Речь к слайду 5 • Примеры из § 13 (3:45–4:45)',
      html: '«Перейдём к примерам из тринадцатого параграфа учебника. <br/><strong>Первый пример:</strong> найдём двадцать седьмой член убывающей прогрессии 216; 200; 184 и так далее. Разность дэ равна 200 минус 216, то есть <strong>минус шестнадцать</strong>. Подставляем в формулу энного члена: 216 плюс 26 умножить на минус 16 — получаем <strong>минус двести</strong>. <br/><strong>Второй пример:</strong> найдём номер члена, равного восьмистам восьмидесяти семи, в прогрессии 7; 15; 23... Здесь а первое равно семи, разность дэ равна восьми. Составляем уравнение: 887 равно 7 плюс эн минус один, умноженное на восемь. Отсюда эн минус один равно ста десяти, значит номер члена <strong>эн равен ста одиннадцати</strong>.»'
    },
    {
      tag: 'Речь к слайду 6 • Примеры суммы из § 14 (4:45–5:45)',
      html: '«Теперь рассмотрим задачи на сумму из четырнадцатого параграфа. <br/><strong>Третий пример:</strong> найдём сумму первых двадцати членов прогрессии 1; 3,5 и так далее. Первый член равен единице, разность равна двум целым пяти десятым. Сначала находим двадцатый член: 1 плюс 2,5 умножить на 19 — получаем 48,5. Затем по формуле суммы: 1 плюс 48,5 делим на два и умножаем на 20 — получаем <strong>четыреста девяносто пять</strong>. <br/><strong>Четвёртый пример — практическая задача:</strong> брёвна уложены в кладку так, что в нижнем ряду 12 брёвен, а в каждом следующем — на одно меньше, вплоть до одного бревна наверху. По формуле суммы складываем 12 и 1, делим на 2 и умножаем на 12 рядов — получаем ровно <strong>семьдесят восемь брёвен</strong>.»'
    },
    {
      tag: 'Речь к слайду 7 • Интерактивная проверка (5:45–6:15)',
      html: '«Для наглядности в презентацию встроен интерактивный тренажёр: выбирая любой пример из учебника или меняя первый член, разность и количество членов, мы сразу видим поведение последовательности, её график и точный расчёт по обеим формулам.»'
    },
    {
      tag: 'Речь к слайду 8 • Заключение (6:15–6:45)',
      html: '«Подводя итог, отмечу: арифметическая прогрессия описывает все процессы с равномерным изменением величины на постоянный шаг. Зная лишь первый член и разность, мы можем легко находить как отдельные элементы последовательности, так и их сумму. Спасибо за внимание! Я готов ответить на ваши вопросы.»'
    }
  ];

  let currentSlide = 0;

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentSlide = index;

    slides.forEach((s, idx) => {
      s.classList.toggle('is-active', idx === currentSlide);
    });
    railTabs.forEach((t, idx) => {
      t.classList.toggle('is-active', idx === currentSlide);
    });

    slideCounter.textContent = `Слайд ${currentSlide + 1} из ${slides.length}`;
    const pct = ((currentSlide + 1) / slides.length) * 100;
    progressFill.style.width = `${pct}%`;

    btnPrev.disabled = currentSlide === 0;
    btnPrev.style.opacity = currentSlide === 0 ? '0.45' : '1';
    btnNext.innerHTML = currentSlide === slides.length - 1
      ? '<span>В начало &#8634;</span>'
      : '<span>Далее &rarr;</span>';

    updateSpeakerDrawer();
  }

  railTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      goToSlide(Number(tab.dataset.slide));
    });
  });

  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToSlide(Number(btn.dataset.goto));
    });
  });

  btnPrev.addEventListener('click', () => {
    if (currentSlide > 0) goToSlide(currentSlide - 1);
  });

  btnNext.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
      goToSlide(currentSlide + 1);
    } else {
      goToSlide(0);
    }
  });

  // Клавиатурная навигация
  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      if (currentSlide > 0) goToSlide(currentSlide - 1);
    } else if (e.key === 's' || e.key === 'S' || e.key === 'ы' || e.key === 'Ы') {
      toggleSpeechDrawer();
    } else if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
      toggleFullscreen();
    }
  });

  // Панель подсказки речи
  const speakerDrawer = document.getElementById('speaker-drawer');
  const speakerSlideTag = document.getElementById('speaker-slide-tag');
  const speakerScriptBody = document.getElementById('speaker-script-body');
  const btnToggleSpeech = document.getElementById('btn-toggle-speech');
  const btnCloseSpeech = document.getElementById('btn-close-speech');

  function updateSpeakerDrawer() {
    const item = SPEAKER_SCRIPTS[currentSlide];
    if (!item) return;
    speakerSlideTag.textContent = item.tag;
    speakerScriptBody.innerHTML = item.html;
  }

  function toggleSpeechDrawer() {
    const visible = speakerDrawer.classList.toggle('is-visible');
    btnToggleSpeech.classList.toggle('is-active', visible);
  }

  btnToggleSpeech.addEventListener('click', toggleSpeechDrawer);
  btnCloseSpeech.addEventListener('click', toggleSpeechDrawer);

  // Полноэкранный режим
  const btnFullscreen = document.getElementById('btn-fullscreen');
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
  btnFullscreen.addEventListener('click', toggleFullscreen);

  // Таймер регламента 5–7 минут
  const timerWidget = document.getElementById('timer-widget');
  const timerDisplay = document.getElementById('timer-display');
  const btnTimerToggle = document.getElementById('btn-timer-toggle');
  const btnTimerReset = document.getElementById('btn-timer-reset');
  let timerSeconds = 0;
  let timerInterval = null;

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  btnTimerToggle.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerWidget.classList.remove('is-running');
      btnTimerToggle.textContent = 'Старт';
    } else {
      timerWidget.classList.add('is-running');
      btnTimerToggle.textContent = 'Пауза';
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        timerDisplay.textContent = formatTime(timerSeconds);
      }, 1000);
    }
  });

  btnTimerReset.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSeconds = 0;
    timerWidget.classList.remove('is-running');
    timerDisplay.textContent = '00:00';
    btnTimerToggle.textContent = 'Старт';
  });

  // Интерактивное произношение формул на Слайде 3
  const formulaCards = Array.from(document.querySelectorAll('.formula-card-interactive'));
  const pronounceText = document.getElementById('formula-pronounce-text');
  formulaCards.forEach((card) => {
    card.addEventListener('click', () => {
      formulaCards.forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
      pronounceText.textContent = card.dataset.pronounce;
    });
  });

  // Пошаговый показ решений на Слайдах 5 и 6
  function setupStepReveal(buttonId, groupName) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    const steps = Array.from(document.querySelectorAll(`[data-group="${groupName}"] .solve-step`));
    let stepCursor = -1; // -1 означает «показаны все шаги»

    btn.addEventListener('click', () => {
      if (stepCursor === -1) {
        stepCursor = 0;
      } else if (stepCursor < steps.length - 1) {
        stepCursor += 1;
      } else {
        stepCursor = -1;
      }

      if (stepCursor === -1) {
        btn.textContent = 'По шагам';
        btn.classList.remove('is-active');
        steps.forEach((st) => {
          st.classList.remove('is-dimmed', 'is-highlighted');
        });
      } else {
        btn.textContent = `Шаг ${stepCursor + 1} из ${steps.length}`;
        btn.classList.add('is-active');
        steps.forEach((st, idx) => {
          st.classList.toggle('is-dimmed', idx > stepCursor);
          st.classList.toggle('is-highlighted', idx === stepCursor);
        });
      }
    });
  }

  setupStepReveal('btn-step-s5', 's5');
  setupStepReveal('btn-step-s6', 's6');

  // Рисование SVG-пирамиды из брёвен (Слайд 6, Рис. 29 из учебника)
  function renderLogsPyramid() {
    const svg = document.getElementById('logs-pyramid-svg');
    if (!svg) return;
    const rows = [12, 10, 8, 6, 4, 2, 1]; // Компактный срез кладки
    let circles = '';
    rows.forEach((count, rIdx) => {
      const y = 63 - rIdx * 8.6;
      const startX = 180 - ((count - 1) * 11) / 2;
      for (let i = 0; i < count; i++) {
        const cx = startX + i * 11;
        const fill = rIdx % 2 === 0 ? '#2563eb' : '#7c3aed';
        circles += `<circle cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${fill}" opacity="0.88" />`;
      }
    });
    circles += `<text x="14" y="65" font-size="11" font-weight="700" fill="#334155">Нижний ряд: 12</text>`;
    circles += `<text x="245" y="18" font-size="11" font-weight="700" fill="#6d28d9">Верхний: 1 (всего 78)</text>`;
    svg.innerHTML = circles;
  }
  renderLogsPyramid();

  // Слайд 7: Интерактивный тренажёр
  const inputA1 = document.getElementById('input-a1');
  const inputD = document.getElementById('input-d');
  const inputN = document.getElementById('input-n');
  const valA1 = document.getElementById('val-a1');
  const valD = document.getElementById('val-d');
  const valN = document.getElementById('val-n');
  const labSeqChips = document.getElementById('lab-sequence-chips');
  const labAnResult = document.getElementById('lab-an-result');
  const labAnFormula = document.getElementById('lab-an-formula');
  const labSnResult = document.getElementById('lab-sn-result');
  const labSnFormula = document.getElementById('lab-sn-formula');
  const labTypeBadge = document.getElementById('lab-type-badge');
  const labChartSvg = document.getElementById('lab-chart-svg');

  function fmtNum(x) {
    const rounded = Math.round(x * 1000) / 1000;
    return String(rounded).replace('.', ',').replace('-', '−');
  }

  function fmtParen(x) {
    return x < 0 ? `(${fmtNum(x)})` : fmtNum(x);
  }

  function updateLab() {
    const a1 = parseFloat(inputA1.value);
    const d = parseFloat(inputD.value);
    const n = parseInt(inputN.value, 10);

    valA1.textContent = fmtNum(a1);
    valD.textContent = (d > 0 ? '+' : '') + fmtNum(d);
    valN.textContent = String(n);

    const an = a1 + (n - 1) * d;
    const sn = ((a1 + an) / 2) * n;

    labAnResult.innerHTML = `<span class="math-var">a</span><sub>${n}</sub> = ${fmtNum(an)}`;
    labAnFormula.textContent = `${fmtNum(a1)} + (${n} − 1) · ${fmtParen(d)} = ${fmtNum(an)}`;

    labSnResult.innerHTML = `<span class="math-var">S</span><sub>${n}</sub> = ${fmtNum(sn)}`;
    labSnFormula.textContent = `(${fmtNum(a1)} + ${fmtParen(an)}) / 2 · ${n} = ${fmtNum(sn)}`;

    if (d > 0) {
      labTypeBadge.textContent = 'Возрастающая (d > 0)';
    } else if (d < 0) {
      labTypeBadge.textContent = 'Убывающая (d < 0)';
    } else {
      labTypeBadge.textContent = 'Постоянная (d = 0)';
    }

    // Чипы первых членов
    const previewCount = Math.min(n, 7);
    let chipsHtml = '';
    for (let i = 0; i < previewCount; i++) {
      const term = a1 + i * d;
      chipsHtml += `<span class="term-chip">a<sub>${i + 1}</sub> = ${fmtNum(term)}</span>`;
    }
    if (n > previewCount) {
      chipsHtml += `<span class="term-chip">&hellip;</span><span class="term-chip">a<sub>${n}</sub> = ${fmtNum(an)}</span>`;
    }
    labSeqChips.innerHTML = chipsHtml;

    // SVG столбиковая диаграмма
    const countPlot = Math.min(n, 16);
    const terms = [];
    for (let i = 0; i < countPlot; i++) {
      terms.push(a1 + i * d);
    }
    const maxAbs = Math.max(1, ...terms.map((v) => Math.abs(v)));
    const zeroY = 76;
    const maxBarH = 52;
    const padX = 24;
    const slotW = (480 - padX * 2) / countPlot;

    let svgMarkup = `<rect x="0" y="0" width="480" height="140" rx="14" fill="rgba(255,255,255,0.74)" />`;
    svgMarkup += `<line x1="16" y1="${zeroY}" x2="464" y2="${zeroY}" stroke="#94a3b8" stroke-width="1.4" />`;

    terms.forEach((v, idx) => {
      const h = (Math.abs(v) / maxAbs) * maxBarH;
      const barW = Math.max(8, Math.min(20, slotW * 0.62));
      const x = padX + idx * slotW + (slotW - barW) / 2;
      const y = v >= 0 ? zeroY - Math.max(3, h) : zeroY;
      const height = Math.max(3, h);
      const color = v >= 0 ? '#2563eb' : '#7c3aed';
      svgMarkup += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${height.toFixed(1)}" rx="4" fill="${color}" opacity="0.88" />`;
      if (countPlot <= 12 || idx % 2 === 0) {
        svgMarkup += `<text x="${(x + barW / 2).toFixed(1)}" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">${idx + 1}</text>`;
      }
    });

    labChartSvg.innerHTML = svgMarkup;
  }

  [inputA1, inputD, inputN].forEach((el) => {
    el.addEventListener('input', updateLab);
  });

  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      inputA1.value = chip.dataset.a1;
      inputD.value = chip.dataset.d;
      inputN.value = chip.dataset.n;
      updateLab();
    });
  });

  updateLab();

  // Слайд 8: Раскрытие карточек вопросов комиссии
  document.querySelectorAll('.qa-card').forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-open');
    });
  });

  goToSlide(0);
})();
