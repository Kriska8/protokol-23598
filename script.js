(() => {
  const cfg = window.QUEST_CONFIG || {};
  const $ = (s) => document.querySelector(s);
  const screens = [...document.querySelectorAll('.screen')];

  // Каждая глава — отдельный комплект материалов. Ответы проверяются локально.
  const missions = [
 {
  "tag": "ГЛАВА 01 / ОСМОТР МЕСТА",
  "title": "Пустая ячейка",
  "text": "Коробка пропала вчера вечером. На одной из полок остался чистый прямоугольник в пыли.",
  "evidence": [
   [
    "ЭКСПОНАТ 01 — КОРОБКА",
    "Длина 48 см, ширина 33 см, высота 25 см. Вес 12 кг. Стояла на дне; поворачивать её по горизонтали можно, класть набок нельзя."
   ],
   [
    "ЭКСПОНАТ 02 — РЕГЛАМЕНТ",
    "С каждой боковой стороны и сверху должен оставаться зазор не меньше 1 см. Превышать нагрузку полки нельзя. Регламент при хранении K-17 соблюдался."
   ],
   [
    "ЭКСПОНАТ 03 — ПОЛКИ (ширина × глубина × высота, нагрузка)",
    "A-1: 50×34×30, 20 кг. A-2: 52×36×26, 10 кг. B-1: 60×40×25, 30 кг. B-2: 36×52×30, 15 кг. C-1: 55×38×30, 25 кг."
   ],
   [
    "ЭКСПОНАТ 04 — ЖУРНАЛ УБОРКИ",
    "Полку C-1 начисто протёрли сегодня утром, уже после пропажи. Остальные не протирали."
   ]
  ],
  "task": "На какой полке стояла коробка?",
  "question": "ОБОЗНАЧЕНИЕ ПОЛКИ",
  "answer": [
   "b2",
   "б2",
   "в2"
  ],
  "placeholder": "Буква и цифра",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 02 / ТРАСОЛОГИЯ",
  "title": "Шесть слоёв скотча",
  "text": "Коробку вскрыли и заклеили снова. На ней шесть лент: красная (К), жёлтая (Ж), синяя (С), прозрачная (П), чёрная (Ч) и белая (Б). Все наклеены по одной.",
  "evidence": [
   [
    "ЭКСПОНАТ 05 — РАЗРЕЗ",
    "Вскрывали один раз. Красная и жёлтая разрезаны: их наклеили до вскрытия. Чёрная и прозрачная лежат на линии разреза, но целы: их наклеили после. Белая и синяя линию разреза не задевают."
   ],
   [
    "ЭКСПОНАТ 06 — МИКРОСКОП",
    "Белая лежит выше жёлтой. Красная лежит выше белой. Прозрачная лежит выше чёрной."
   ],
   [
    "ЭКСПОНАТ 07 — ЗАПИСЬ УПАКОВЩИКА",
    "«Первой я наклеил жёлтую. По порядку наклеивания между красной и синей было ровно две другие ленты»."
   ]
  ],
  "task": "Восстанови порядок наклеивания всех шести лент, от первой к последней.",
  "question": "ПОРЯДОК ЛЕНТ",
  "answer": [
   "жбкчпс"
  ],
  "placeholder": "Шесть букв без пробелов",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 03 / ВИДЕОНАБЛЮДЕНИЕ",
  "title": "Неверные часы",
  "text": "Неизвестный с коробкой прошёл по коридору от камеры A к камере B. Часы камер настроены по-разному.",
  "evidence": [
   [
    "ЭКСПОНАТ 08 — КАДРЫ",
    "Камера A сняла его в 21:18 по своим часам. Камера B — в 21:13 по своим."
   ],
   [
    "ЭКСПОНАТ 09 — ПРОВЕРКА",
    "Часы камеры A спешат на 4 минуты. Путь от A до B занял ровно 2 минуты. Отклонение камеры B неизвестно, но постоянно."
   ]
  ],
  "task": "Что покажут часы камеры A в тот момент, когда на камере B будет 21:30?",
  "question": "ВРЕМЯ НА КАМЕРЕ A",
  "answer": [
   "2137"
  ],
  "placeholder": "ЧЧ:ММ",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 04 / ЛАБОРАТОРИЯ",
  "title": "Две комнаты",
  "text": "На коробке найдены гипс, сажа и синий пигмент. Больше ничего.",
  "evidence": [
   [
    "ЭКСПОНАТ 10 — МАРШРУТ",
    "После пропажи коробка побывала ровно в двух комнатах. В каждой на неё осели ВСЕ виды частиц этой комнаты, и ничего не стёрлось."
   ],
   [
    "ЭКСПОНАТ 11 — ПРОБЫ КОМНАТ",
    "A: гипс, опилки. B: сажа, синий пигмент. C: гипс, сажа. D: синий пигмент, ржавчина. E: гипс, ржавчина. До пропажи коробка была без этих частиц."
   ]
  ],
  "task": "В каких двух комнатах побывала коробка?",
  "question": "ДВЕ КОМНАТЫ",
  "answer": [
   "bc",
   "cb",
   "вс",
   "св"
  ],
  "placeholder": "Две буквы",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 05 / ДОПРОС",
  "title": "Кто унёс коробку",
  "text": "Коробку унёс ровно один из четверых: А, Б, В или Г.",
  "evidence": [
   [
    "ЭКСПОНАТ 12 — ПОКАЗАНИЯ",
    "А: «Коробку унёс Б». Б: «Коробку унёс Г». В: «Это не я». Г: «Б говорит неправду»."
   ],
   [
    "ЭКСПОНАТ 13 — ДЕТЕКТОР ЛЖИ",
    "Из четырёх утверждений истинно ровно одно."
   ]
  ],
  "task": "Кто унёс коробку?",
  "question": "БУКВА СОТРУДНИКА",
  "answer": [
   "в",
   "v"
  ],
  "placeholder": "Одна буква",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 06 / РЕКОНСТРУКЦИЯ",
  "title": "Отстающий терминал",
  "text": "Терминал архива принял коробку, но его часы отстают всё сильнее.",
  "evidence": [
   [
    "ЭКСПОНАТ 14 — ПРОВЕРКА",
    "Ровно в 20:00 терминал показывал 20:00. Когда по эталону было 23:00, он показывал 22:51. Отставание накапливалось равномерно."
   ],
   [
    "ЭКСПОНАТ 15 — ЗАПИСЬ",
    "Приём коробки: 21:16 по часам терминала."
   ]
  ],
  "task": "Во сколько на самом деле приняли коробку?",
  "question": "НАСТОЯЩЕЕ ВРЕМЯ",
  "answer": [
   "2120"
  ],
  "placeholder": "ЧЧ:ММ",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 07 / ПОИСК",
  "title": "Шесть дверец",
  "text": "Перед тобой ряд ячеек 401–406, слева направо по возрастанию номеров. Коробка, пломба, сломанный замок и открытая дверца находятся в четырёх РАЗНЫХ ячейках.",
  "evidence": [
   [
    "ЭКСПОНАТ 16 — ОТЧЁТ ОХРАННИКА",
    "Пломба висит на одной из крайних ячеек. Между пломбой и сломанным замком ровно одна ячейка. Открытая дверца левее сломанного замка."
   ],
   [
    "ЭКСПОНАТ 17 — ПОМЕТКИ АРХИВАРИУСА",
    "Ячейка с коробкой соседствует со сломанным замком и находится левее него. Открытая дверца не соседняя с коробкой. Все записи в обоих экспонатах правдивы."
   ]
  ],
  "task": "В какой ячейке коробка?",
  "question": "НОМЕР ЯЧЕЙКИ",
  "answer": [
   "403"
  ],
  "placeholder": "Три цифры",
  "success": "Вывод подтверждён и внесён в дело."
 },
 {
  "tag": "ГЛАВА 08 / ЗАКРЫТИЕ ДЕЛА",
  "title": "Последний замок",
  "text": "На замке четыре цифры. Пригодятся твои прошлые выводы.",
  "evidence": [
   [
    "ЭКСПОНАТ 18 — СХЕМА КОДА",
    "Слева направо без пробелов: сумма цифр найденной ячейки (глава 07); минуты настоящего времени приёма (глава 06, две цифры); номер найденной полки без буквы (глава 01)."
   ]
  ],
  "task": "Открой замок.",
  "question": "КОД ЗАМКА",
  "answer": [
   "7202"
  ],
  "placeholder": "Четыре цифры",
  "success": "Вывод подтверждён и внесён в дело."
 }
];

  let current = 0;
  let soundOn = false;
  let audioCtx = null;
  let hintOpened = false;

  const norm = s => (s || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, '');
  function beep(freq = 520, duration = .06, type = 'sine') {
    if (!soundOn) return;
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = freq; g.gain.value = .035;
      o.connect(g); g.connect(audioCtx.destination); o.start();
      g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + duration); o.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }
  function show(id) {
    screens.forEach(s => s.classList.toggle('active', s.id === `screen-${id}`));
    window.scrollTo({ top: 0, behavior: 'smooth' }); beep(440, .05);
  }
  function renderMission() {
    const m = missions[current];
    $('#stepNumber').textContent = String(current + 1).padStart(2, '0');
    $('#progressText').textContent = `${current} / ${missions.length}`;
    $('#progressBar').style.width = `${current / missions.length * 100}%`;
    $('#missionHint').textContent = 'МАТЕРИАЛЫ ДЕЛА ДОСТУПНЫ ДЛЯ АНАЛИЗА';
    $('#nextMission').disabled = true;
    const visualSets = [
      [['assets/scene-01-archive.jpg','ФОТО 01 — АРХИВНЫЙ БЛОК']],
      [['assets/scene-02-package.jpg','ФОТО 02 — УПАКОВКА']],
      [['assets/scene-04-cctv.jpg','ФОТО 03 — КАДР СИСТЕМЫ ВИДЕОНАБЛЮДЕНИЯ']],
      [['assets/scene-03-footprints.jpg','ФОТО 04 — СЛЕДЫ В ПОМЕЩЕНИИ']],
      [['assets/scene-05-fingerprint.jpg','ФОТО 05 — ОТПЕЧАТОК ОДНОГО ИЗ СОТРУДНИКОВ']],
      [['assets/scene-06-reconstruction.jpg','ФОТО 06 — ДОСКА РЕКОНСТРУКЦИИ СОБЫТИЙ']],
      [['assets/scene-07-locker.jpg','ФОТО 07 — АРХИВНЫЙ ШКАФ / СЕКЦИЯ ХРАНЕНИЯ']],
      [['assets/scene-08-box.jpg','ФОТО 08 — ОБЪЕКТ K-17 ПЕРЕД ВСКРЫТИЕМ']]
    ];
    const visuals = (visualSets[current] || []).map(([src, caption]) => `<figure class="evidence-photo"><img src="${src}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('');
    const exhibits = m.evidence.map(([title, body]) => `<section class="evidence-item"><div class="evidence-label">${title}</div><p>${body}</p></section>`).join('');
    $('#missionContent').innerHTML = `<article class="mission-card"><div class="mission-index">${m.tag}</div><h3>${m.title}</h3><p>${m.text}</p><div class="evidence-photos">${visuals}</div><div class="evidence-grid">${exhibits}</div><div class="clue">ЗАДАЧА СЛЕДОВАТЕЛЮ<br>${m.task}</div><div class="answer-area"><label for="missionAnswer">${m.question}</label><input id="missionAnswer" autocomplete="off" placeholder="${m.placeholder}"><button id="checkAnswer" class="btn btn-primary" type="button">ЗАФИКСИРОВАТЬ ВЫВОД ↗</button><div id="answerFeedback" class="feedback" aria-live="polite"></div></div></article>`;
    $('#checkAnswer').addEventListener('click', checkAnswer);
    $('#missionAnswer').addEventListener('keydown', e => { if (e.key === 'Enter') checkAnswer(); });
  }
  function checkAnswer() {
    const m = missions[current], v = norm($('#missionAnswer').value);
    if (m.answer.map(norm).includes(v)) {
      $('#answerFeedback').style.color = '';
      $('#answerFeedback').textContent = m.success;
      $('#missionHint').textContent = 'ВЫВОД ЗАФИКСИРОВАН';
      $('#nextMission').disabled = false;
      $('#progressText').textContent = `${current + 1} / ${missions.length}`;
      $('#progressBar').style.width = `${(current + 1) / missions.length * 100}%`;
      beep(780, .12);
    } else {
      $('#answerFeedback').style.color = 'var(--red)';
      $('#answerFeedback').textContent = 'Вывод не подтверждён материалами. Сверь документы и проверь последовательность фактов.';
      beep(150, .12, 'square');
    }
  }

  $('#hintBtn').addEventListener('click', () => {
    if (!hintOpened) {
      $('#extraHint').classList.remove('hidden');
      $('#hintBtn').textContent = 'ПЕРЕЙТИ К ВВОДУ КЛЮЧА ↗'; hintOpened = true;
    } else { show('code'); $('#accessCode').focus(); }
    beep(350, .08);
  });
  $('#soundToggle').addEventListener('click', () => {
    soundOn = !soundOn; $('#soundToggle').textContent = `ЗВУК: ${soundOn ? 'ВКЛ' : 'ВЫКЛ'}`;
    $('#soundToggle').setAttribute('aria-pressed', String(soundOn)); beep(620, .08);
  });
  $('#codeForm').addEventListener('submit', e => {
    e.preventDefault();
    if (norm($('#accessCode').value) === norm(cfg.accessCode || '297164829462')) { $('#codeError').classList.add('hidden'); show('briefing'); }
    else { $('#codeError').classList.remove('hidden'); beep(140, .14, 'square'); }
  });
  $('#startMission').addEventListener('click', () => { current = 0; renderMission(); show('mission'); });
  $('#nextMission').addEventListener('click', () => {
    current++;
    if (current >= missions.length) { show('fakeout'); return; }
    renderMission(); beep(560, .07);
  });
  $('#lastThing').addEventListener('click', () => show('reveal'));
  $('#openBox').addEventListener('click', () => {
    const box = $('#digitalBox');
    if (box.classList.contains('opened')) return;
    box.classList.add('opened');
    $('#openBox').disabled = true;
    $('#openBox').textContent = 'ОБЪЕКТ ВСКРЫТ';
    $('#boxContents').classList.remove('hidden');
    beep(720, .2);
    window.setTimeout(() => {
      const name = cfg.friendName ? `, ${cfg.friendName}` : '';
      $('#personalNote').textContent = (cfg.finalMessage || 'С днём рождения!').replaceAll('{name}', name.trim());
      $('#signature').textContent = cfg.signature || 'Твоя Вша 🖤';
      show('final');
    }, 1700);
  });
  $('#restart').addEventListener('click', () => {
    current = 0; $('#accessCode').value = ''; hintOpened = false;
    $('#extraHint').classList.add('hidden'); $('#hintBtn').textContent = 'ПОКАЗАТЬ ЕЩЁ ПОДСКАЗКУ';
    $('#digitalBox').classList.remove('opened'); $('#boxContents').classList.add('hidden');
    $('#openBox').disabled = false; $('#openBox').textContent = 'ВСКРЫТЬ ОБЪЕКТ';
    show('intro');
  });
  function tick() { $('#clock').textContent = new Date().toLocaleTimeString('ru-RU', { hour12: false }); }
  tick(); setInterval(tick, 1000);
})();
