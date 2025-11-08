// === ДАННЫЕ ДЛЯ ВСЕХ ЗАДАНИЙ ===

// Задание 1 (тест с вариантами)
const task1 = [
  { q: "В каком слове буква, обозначающая ударный гласный, выделена верно?", options: ["индУстрия", "кухОнный", "ходатАйство", "закУпорить"], correct: 3 },
  { q: "В каком слове буква, обозначающая ударный гласный, выделена верно?", options: ["Посадить ирИс", "знамЕние", "балОванный", "звОнит"], correct: 2 },
  { q: "В каком слове буква, обозначающая ударный гласный, выделена верно?", options: ["КвАртал", "катАлог", "газирОванный", "премИровать"], correct: 2 },
  { q: "В каком слове буква, обозначающая ударный гласный, выделена верно?", options: ["ОблЕгчить", "дОсуг", "икОнопись", "кладовАя"], correct: 3 },
  { q: "В каком слове буква, обозначающая ударный гласный, выделена верно?", options: ["ХристианИн", "апОстроф", "генЕзис", "танцовщИк"], correct: 0 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["газИрованный", "анАтом", "дОговор", "зАвидно"], correct: 1 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["Оптовый", "наотмАшь", "мИзерный", "кулинАрия"], correct: 3 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["призывнОй", "призывнЫй", "досытА", "агрономИя"], correct: 0 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["бармЕн", "гастронОмия", "издавнА", "крЕмень"], correct: 1 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["пОутру", "мелькОм", "бородУ", "бомбардировАть"], correct: 3 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["дЕспот", "глАдильный", "дремотА", "бАлуясь"], correct: 0 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["истЕрия", "зубчАтый", "олигархИя", "рАкушка"], correct: 1 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["обеспечЕние", "веровАние", "избрАнник", "индУстрия"], correct: 2 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["пАмятуя", "сАжень", "сАбо", "прОстыня"], correct: 0 },
  { q: "В каком слове ударный гласный выделен верно?", options: ["кладОвая", "забЕленный", "рАдушный", "кружАщий"], correct: 2 },
];

// Задание 2 (викторина)
const task2 = [
  { word: "каталог", options: ["катАлог", "каталОг"], correct: 1, rule: "В словах на -лог ударение падает на последний слог." },
  { word: "свёкла", options: ["свеклА", "свЁкла"], correct: 1, rule: "Слово имеет неподвижное ударение на первом слоге." },
  { word: "тортов", options: ["тОртов", "тортОв"], correct: 0, rule: "В родительном падеже множественного числа ударение сохраняется на основе слова." },
  { word: "заняла", options: ["занялА", "зАняла"], correct: 0, rule: "В женском роде прошедшего времени ударение на окончание." },
  { word: "щавель", options: ["щАвель", "щавЕль"], correct: 1, rule: "Ударение фиксированное — на последний слог." },
  { word: "квартал", options: ["квАртал", "квартАл"], correct: 1, rule: "В словах на -ал ударение обычно на последний слог." },
  { word: "кремень", options: ["крЕмень", "кремЕнь"], correct: 1, rule: "У слов с суффиксом -ень ударение чаще на последнем слоге." },
  { word: "жалюзи", options: ["жАлюзи", "жалюзИ"], correct: 1, rule: "Неизменяемые французские слова — ударение на последний слог." },
  { word: "позвонишь", options: ["позвОнишь", "позвонИшь"], correct: 1, rule: "В глаголах на -ить ударение падает на окончание." },
  { word: "красивее", options: ["крАсивее", "красИвее"], correct: 1, rule: "Сравнительная степень сохраняет ударение как в основе." },
  { word: "начав", options: ["нАчав", "начАв"], correct: 1, rule: "В деепричастиях на -в ударение на окончание." },
  { word: "баловать", options: ["бАловать", "баловАть"], correct: 1, rule: "В глаголах на -овать ударение на окончание." },
  { word: "краны", options: ["крАны", "кранЫ"], correct: 0, rule: "Правильно — крАны. Вариант 'кранЫ' — ошибка." },
  { word: "включим", options: ["вклЮчим", "включИм"], correct: 1, rule: "В формах 1-го лица ударение на окончание." },
  { word: "создала", options: ["сОздала", "создалА"], correct: 1, rule: "Как в глаголах женского рода — ударение на окончание." },
];

// Задание 3 (проверка ударения в предложениях)
const task3 = [
  { sentence: "Учитель сделал ему строгие <b>вЫговоры</b> за небрежное отношение к учёбе", correct: true, explanation: "верно" },
  { sentence: "Солнце падало <b>нАискось</b>, освещая пыльную дорогу золотистыми лучами", correct: false, explanation: "неверно (наИскось)" },
  { sentence: "После университета он поступил на факультет <b>агрономИи</b>, чтобы изучать растения", correct: false, explanation: "неверно (агронОмии)" },
  { sentence: "Судьба свела её с настоящим <b>избрАнником</b> сердца", correct: true, explanation: "верно" },
  { sentence: "Этот обычай существует <b>издавнА</b> и передаётся из поколения в поколение", correct: false, explanation: "неверно (Издавна)" },
  { sentence: "<b>АнатОм</b> внимательно рассматривал строение человеческого тела", correct: false, explanation: "неверно (анАтом)" },
  { sentence: "Он ударил <b>наОтмашь</b>, не рассчитав силы", correct: true, explanation: "верно" },
  { sentence: "Ребёнок осторожно <b>черпАет</b> воду из ведра", correct: false, explanation: "неверно (правильно: чЕрпает)" },
  { sentence: "Учитель говорил о <b>обеспечЕнии</b> безопасности в школе", correct: false, explanation: "неверно (правильно: обеспЕчение)" },
  { sentence: "На платье были красивые <b>кружевА</b> ручной работы", correct: true, explanation: "верно" },
  { sentence: "В доме отремонтировали <b>мусоропровОд</b>", correct: true, explanation: "верно" },
  { sentence: "Звук бормашины <b>свЕрлит</b> ухо до боли", correct: false, explanation: "неверно (правильно: сверлИт)" },
  { sentence: "Зуб сильно болел, и врач начал его <b>пломбирОвать</b>", correct: false, explanation: "неверно (правильно: пломбировАть)" },
  { sentence: "В его глазах сверкнула <b>Искра</b> вдохновения", correct: true, explanation: "верно" },
  { sentence: "Учителя решили <b>премИровать</b> лучших учеников за участие в олимпиаде", correct: false, explanation: "неверно (правильно: премировАть)" }
];

// Задание 4 (найти слово с неверным ударением и выбрать правильный вариант)
const task4 = [
  { words: ["жАлюзи", "языково́й (факт)", "позвони́шь", "ку́хонный"], wrongIndex: 0, correct: "жалюзИ", options: ["жАлюзи", "жалюзИ", "жалю́зи"] },
  { words: ["То́рты", "красивЕе", "позвони́шь", "крапи́ва"], wrongIndex: 1, correct: "красИвее", options: ["красивЕе", "красИвее", "краси́вее"] },
  { words: ["Догово́р", "пОняла", "столя́р", "алфави́т"], wrongIndex: 1, correct: "понялА", options: ["пОняла", "понялА", "поня́ла"] },
  { words: ["бАловать", "ве́рба", "позвони́шь", "комба́йнер"], wrongIndex: 0, correct: "баловАть", options: ["бАловать", "баловАть", "балова́ть"] },
  { words: ["завИдно", "жалюзИ", "каталОг", "дремотА"], wrongIndex: 3, correct: "дремОта", options: ["дремотА", "дремОта", "дремо́та"] },
  { words: ["ПриговОр", "разОгнутый", "газопровОд", "рАкушка"], wrongIndex: 3, correct: "ракУшка", options: ["рАкушка", "ракУшка", "раку́шка"] },
  { words: ["бантЫ", "взялА", "экспЕрт", "чЕрпать"], wrongIndex: 0, correct: "бАнты", options: ["бантЫ", "бАнты", "банты́"] },
  { words: ["кружевА", "агрономИя", "зАговор", "столЯр"], wrongIndex: 1, correct: "агронОмия", options: ["агрономИя", "агронОмия", "агроно́мия"] },
  { words: ["хозяевА", "каучУк", "ободрИть", "житиЕ"], wrongIndex: 0, correct: "хозЯева", options: ["хозяевА", "хозЯева", "хозя́ева"] },
  { words: ["ветеринАрия", "фарфОр", "упрочЕние", "взялА"], wrongIndex: 2, correct: "упрОчение", options: ["упрочЕние", "упрОчение", "упроче́ние"] },
  { words: ["шАрфы", "бытиЕ", "подОгнутый", "индУстрия"], wrongIndex: 3, correct: "индустрИя", options: ["индУстрия", "индустрИя", "индустри́я"] },
  { words: ["досУг", "боЯзнь", "кладбИще", "эксперт"], wrongIndex: 2, correct: "клАдбище", options: ["кладбИще", "клАдбище", "кладби́ще"] },
  { words: ["гУсеничный", "трубопрОвод", "врученА", "киломЕтр"], wrongIndex: 1, correct: "трубопровОд", options: ["трубопрОвод", "трубопровОд", "трубопрово́д"] },
  { words: ["сливОвый", "манЯщий", "столЯр", "диалОг"], wrongIndex: 0, correct: "слИвовый", options: ["сливОвый", "слИвовый", "сливо́вый"] },
  { words: ["рАзвитее", "дефИс", "Искра", "тотчАс"], wrongIndex: 3, correct: "тОтчас", options: ["тотчАс", "тОтчас", "тотча́с"] }
];

// Задание 5 (выделить ударение в словах без ударения)
const task5 = {
  blocks: [
    {
      name: "Французские заимствования",
      questions: [
        { sentence: "Портмоне лежало на столе рядом с учебником и ручкой.", word: "портмоне", correct: "портмонЕ", options: ["пОртмоне", "портмОне", "портмонЕ"] },
        { sentence: "Платье с тканью гофре красиво переливалось на солнце.", word: "гофре", correct: "гофрЕ", options: ["гОфре", "гофрЕ", "гофрé"] },
        { sentence: "На концерте выступал квартет скрипачей из музыкальной школы.", word: "квартет", correct: "квартЕт", options: ["квАртет", "квартЕт", "квартéт"] },
        { sentence: "Старые поезда стояли в депо, ожидая ремонта.", word: "депо", correct: "депО", options: ["дЕпо", "депО", "депó"] },
        { sentence: "Когда солнце стало слишком ярким, мама опустила жалюзи.", word: "жалюзи", correct: "жалюзИ", options: ["жАлюзи", "жалюзИ", "жалюзí"] }
      ],
      rule: "Правило-подсказка: Слова, заимствованные из французского языка, как правило, имеют ударение на последнем слоге как в языке оригинала."
    },
    {
      name: "Английские заимствования",
      questions: [
        { sentence: "Учитель рассказал, что менеджмент — это наука об управлении.", word: "менеджмент", correct: "мЕнеджмент", options: ["мЕнеджмент", "менеджмЕнт", "менеджмéнт"] },
        { sentence: "Перед выступлением команда прошла короткий тренинг по общению с публикой.", word: "тренинг", correct: "трЕнинг", options: ["трЕнинг", "тренИнг", "тренúнг"] },
        { sentence: "Учитель включил таймер, чтобы засечь время выполнения задания.", word: "таймер", correct: "тАймер", options: ["тАймер", "таймЕр", "таймéр"] },
        { sentence: "Маркетинг помогает компаниям понять, что нужно покупателям.", word: "маркетинг", correct: "мАркетинг", options: ["мАркетинг", "маркетИнг", "маркетúнг"] },
        { sentence: "Школьный сайт временно не работает из-за ошибки на сервере.", word: "сервере", correct: "сЕрвере", options: ["сЕрвере", "сервЕре", "сервéре"] }
      ],
      rule: "Правило-подсказка: В заимствованных словах из английского языка ударение часто падает на первый слог."
    },
    {
      name: "Латинские и греческие заимствования",
      questions: [
        { sentence: "Окна в лаборатории обрамлены алюминиевыми рамами.", word: "алюминиевыми", correct: "алюмИниевыми", options: ["алЮминиевыми", "алюмИниевыми", "алюминИевыми"] },
        { sentence: "В предложении после буквы стоит апостроф, обозначающий пропуск звука.", word: "апостроф", correct: "апострОф", options: ["апОстроф", "апострОф", "апострóф"] },
        { sentence: "Учёный выдвинул новую гипотезу о происхождении планет.", word: "гипотезу", correct: "гипОтезу", options: ["гИпотезу", "гипОтезу", "гипотéзу"] },
        { sentence: "В школьный бюллетень включили статью о достижениях учеников.", word: "бюллетень", correct: "бюллетЕнь", options: ["бЮллетень", "бюллетЕнь", "бюллетéнь"] },
        { sentence: "После осмотра в клинике врач порекомендовал обратиться в стоматологию.", word: "стоматологию", correct: "стоматолОгия", options: ["стомАтологию", "стоматолОгия", "стоматологИю"] }
      ],
      rule: "Правило-подсказка: В латинском и греческом языках ударение обычно падает на один из трёх последних слогов, а также часто оно падает на корень (на ту часть, где смысловая нагрузка)."
    }
  ]
};

// === ОТРИСОВКА ЗАДАНИЙ ===
function clearActive() {
  for (let i = 1; i <= 5; i++) document.getElementById("btn" + i).classList.remove("active");
}

function loadTask(num) {
  clearActive();
  document.getElementById("btn" + num).classList.add("active");
  const container = document.getElementById("main-container");
  container.innerHTML = "";

  if (num === 1) renderTest(container, task1);
  else if (num === 2) renderQuiz(container, task2);
  else if (num === 3) renderTask3(container, task3);
  else if (num === 4) renderTask4(container, task4);
  else if (num === 5) renderTask5(container, task5);
  else container.innerHTML = `<h2>Задание ${num}</h2><p>Вопросы пока не добавлены.</p>`;
}

// === Рендер обычного теста (Задание 1) ===
function renderTest(container, data) {
  container.innerHTML = "<h2>Задание 1</h2>";
  data.forEach((q, i) => {
    const block = document.createElement("div");
    block.className = "question-block";
    block.id = `question-${i}`;
    block.innerHTML =
      `<p><b>${i + 1}.</b> ${q.q}</p>` +
      q.options
        .map(
          (opt, idx) =>
            `<label><input type="radio" name="q${i}" value="${idx}"> ${opt}</label>`
        )
        .join("");
    container.appendChild(block);
  });

  const btn = document.createElement("button");
  btn.id = "submit";
  btn.textContent = "Проверить ответы";
  btn.onclick = () => checkTest(data);
  container.appendChild(btn);
  container.appendChild(document.createElement("div")).id = "result";
}

function checkTest(data) {
  const result = document.getElementById("result");
  let correct = 0;
  let firstUnanswered = null;

  // Сначала убираем все выделения неотвеченных вопросов
  for (let i = 0; i < data.length; i++) {
    const block = document.getElementById(`question-${i}`);
    block.classList.remove("unanswered");
  }

  // Сначала проверяем, все ли вопросы отвечены
  for (let i = 0; i < data.length; i++) {
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    if (!chosen && firstUnanswered === null) {
      firstUnanswered = i;
    }
  }

  // Если есть неотвеченные вопросы - показываем предупреждение и выходим
  if (firstUnanswered !== null) {
    const target = document.getElementById(`question-${firstUnanswered}`);
    // Добавляем визуальное выделение неотвеченного вопроса
    target.classList.add("unanswered");
    // Прокручиваем к неотвеченному вопросу
    setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
    result.innerHTML = `<p style="color:red; font-weight:bold; text-align:center;">Пожалуйста, ответьте на все вопросы! Найдите неотвеченный вопрос выше.</p>`;
    return;
  }

  // Если все вопросы отвечены - показываем правильные/неправильные ответы
  for (let i = 0; i < data.length; i++) {
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    const block = document.getElementById(`question-${i}`);
    block.querySelectorAll("label").forEach((label, idx) => {
      label.style.background = "none";
    });

    if (chosen) {
      const selected = Number(chosen.value);
      if (selected === data[i].correct) {
        correct++;
        block.querySelectorAll("label")[selected].style.background = "#c6f6d5";
      } else {
        block.querySelectorAll("label")[selected].style.background = "#feb2b2";
        block.querySelectorAll("label")[data[i].correct].style.background =
          "#c6f6d5";
      }
    }
  }

  result.innerHTML = `<p style="text-align:center;">Правильных ответов: <b>${correct}</b> из ${data.length}</p>`;
  const restartBtn = document.createElement("button");
  restartBtn.id = "restart";
  restartBtn.textContent = "Пройти заново";
  restartBtn.onclick = () => {
    loadTask(1);
    // Прокручиваем к первому вопросу после перезагрузки
    setTimeout(() => {
      const firstQuestion = document.getElementById("question-0");
      if (firstQuestion) {
        firstQuestion.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        // Если вопрос еще не загрузился, прокручиваем к началу контейнера
        const container = document.getElementById("main-container");
        if (container) {
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }, 100);
  };
  result.appendChild(restartBtn);
}

// === Рендер викторины (Задание 2) ===
function renderQuiz(container, data) {
  let index = 0;
  container.innerHTML = `
    <h2>Задание 2 — Викторина</h2>
    <h3 id="word"></h3>
    <div id="options"></div>
    <p id="rule" class="rule"></p>
    <button id="next2" class="next-btn" style="display:none;">Следующий</button>
  `;

  const wordEl = container.querySelector("#word");
  const optionsEl = container.querySelector("#options");
  const ruleEl = container.querySelector("#rule");
  const nextBtn = container.querySelector("#next2");

  function loadQuestion() {
    const q = data[index];
    wordEl.textContent = q.word;
    ruleEl.textContent = "";
    nextBtn.style.display = "none";
    optionsEl.innerHTML = "";
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.className = "option-btn";
      btn.onclick = () => selectAnswer(i);
      optionsEl.appendChild(btn);
    });
  }

  function selectAnswer(i) {
    const q = data[index];
    const buttons = optionsEl.querySelectorAll("button");
    buttons.forEach((b) => (b.disabled = true));
    if (i === q.correct) {
      buttons[i].classList.add("correct");
    } else {
      buttons[i].classList.add("wrong");
      buttons[q.correct].classList.add("correct");
    }
    ruleEl.textContent = q.rule;
    nextBtn.style.display = "block";
  }

  nextBtn.onclick = () => {
    index++;
    if (index < data.length) loadQuestion();
    else
      container.innerHTML = `<h2>Викторина завершена!</h2>
      <button id="restart" onclick="loadTask(2)">Пройти заново</button>`;
  };

  loadQuestion();
}

// === Рендер задания 3 (проверка ударения в предложениях) ===
function renderTask3(container, data) {
  let index = 0;
  let correct = 0;
  let userAnswers = [];

  container.innerHTML = `
    <h2>Задание 3</h2>
    <p style="text-align:center; color:#666; margin-bottom:20px;">Укажите, верно ли поставлено ударение в выделенном слове</p>
    <div id="task3-question" class="task3-question"></div>
    <div id="task3-buttons" style="text-align:center; margin:20px 0;"></div>
    <div id="task3-result" style="text-align:center; margin-top:20px;"></div>
    <button id="task3-next" class="next-btn" style="display:none; margin:20px auto;">Следующий вопрос</button>
  `;

  const questionEl = container.querySelector("#task3-question");
  const buttonsEl = container.querySelector("#task3-buttons");
  const resultEl = container.querySelector("#task3-result");
  const nextBtn = container.querySelector("#task3-next");

  function loadQuestion() {
    if (index >= data.length) {
      showFinalResults();
      return;
    }

    const q = data[index];
    resultEl.innerHTML = "";
    nextBtn.style.display = "none";

    // Извлекаем текст предложения без HTML тегов для озвучивания
    const textForSpeech = q.sentence.replace(/<b>|<\/b>/g, "");

    questionEl.innerHTML = `
      <div style="font-size:18px; line-height:1.6; margin:20px 0; padding:20px; background:#f7fafc; border-radius:10px;">
        <p style="margin:0;"><b>Вопрос ${index + 1} из ${data.length}:</b></p>
        <p style="margin:15px 0 10px 0;">${q.sentence}</p>
        <button id="play-audio" class="audio-btn" style="margin-top:10px;">
          🔊 Озвучить предложение
        </button>
      </div>
    `;

    buttonsEl.innerHTML = `
      <button class="answer-btn correct-btn" data-answer="true">✓ Верно</button>
      <button class="answer-btn wrong-btn" data-answer="false">✗ Неверно</button>
    `;

    // Обработчики кнопок ответов
    const answerButtons = buttonsEl.querySelectorAll(".answer-btn");
    answerButtons.forEach(btn => {
      btn.onclick = () => {
        const answer = btn.dataset.answer === "true";
        selectAnswer(answer);
      };
    });

    // Обработчик кнопки озвучивания
    const playBtn = questionEl.querySelector("#play-audio");
    playBtn.onclick = () => {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(textForSpeech);
        utterance.lang = 'ru-RU';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        speechSynthesis.cancel(); // Отменяем предыдущее озвучивание
        speechSynthesis.speak(utterance);
      } else {
        alert("Ваш браузер не поддерживает озвучивание текста");
      }
    };
  }

  function selectAnswer(answer) {
    const q = data[index];
    const answerButtons = buttonsEl.querySelectorAll(".answer-btn");
    answerButtons.forEach((b) => (b.disabled = true));

    userAnswers[index] = answer;
    const isCorrect = answer === q.correct;

    if (isCorrect) {
      correct++;
      answerButtons[answer ? 0 : 1].style.background = "#48bb78";
      answerButtons[answer ? 0 : 1].style.color = "white";
      resultEl.innerHTML = `<p style="color:#48bb78; font-weight:bold;">✓ Правильно! ${q.explanation}</p>`;
    } else {
      answerButtons[answer ? 0 : 1].style.background = "#e53e3e";
      answerButtons[answer ? 0 : 1].style.color = "white";
      resultEl.innerHTML = `<p style="color:#e53e3e; font-weight:bold;">✗ Неправильно. ${q.explanation}</p>`;
    }

    nextBtn.style.display = "block";
  }

  nextBtn.onclick = () => {
    index++;
    loadQuestion();
  };

  function showFinalResults() {
    container.innerHTML = `
      <h2>Задание 3 завершено!</h2>
      <p style="text-align:center; font-size:20px; margin:30px 0;">
        Правильных ответов: <b>${correct}</b> из ${data.length}
      </p>
      <button id="restart" onclick="loadTask(3)" style="display:block; margin:20px auto;">Пройти заново</button>
    `;
  }

  loadQuestion();
}

// === Рендер задания 4 (найти слово с неверным ударением) ===
function renderTask4(container, data) {
  let index = 0;
  let correct = 0;
  let selectedWordIndex = null;

  container.innerHTML = `
    <h2>Задание 4</h2>
    <p style="text-align:center; color:#666; margin-bottom:20px;">Перед вами ряд слов, в каждом ряду есть одно слово с неверно указанным ударением. Выберите его и укажите правильный вариант.</p>
    <div id="task4-question" class="task4-question"></div>
    <div id="task4-options" style="text-align:center; margin:20px 0;"></div>
    <div id="task4-result" style="text-align:center; margin-top:20px;"></div>
    <button id="task4-next" class="next-btn" style="display:none; margin:20px auto;">Следующий вопрос</button>
  `;

  const questionEl = container.querySelector("#task4-question");
  const optionsEl = container.querySelector("#task4-options");
  const resultEl = container.querySelector("#task4-result");
  const nextBtn = container.querySelector("#task4-next");

  function loadQuestion() {
    if (index >= data.length) {
      showFinalResults();
      return;
    }

    const q = data[index];
    selectedWordIndex = null;
    resultEl.innerHTML = "";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";

    questionEl.innerHTML = `
      <div style="font-size:18px; line-height:1.6; margin:20px 0; padding:20px; background:#f7fafc; border-radius:10px;">
        <p style="margin:0;"><b>Вопрос ${index + 1} из ${data.length}:</b></p>
        <p style="margin:15px 0 10px 0;">Выберите слово с неверным ударением:</p>
        <div id="words-row" style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:15px;"></div>
      </div>
    `;

    const wordsRow = questionEl.querySelector("#words-row");
    q.words.forEach((word, i) => {
      const wordBtn = document.createElement("button");
      wordBtn.className = "word-choice-btn";
      wordBtn.textContent = word;
      wordBtn.dataset.index = i;
      wordBtn.onclick = () => selectWord(i);
      wordsRow.appendChild(wordBtn);
    });
  }

  function selectWord(wordIndex) {
    const q = data[index];
    selectedWordIndex = wordIndex;

    // Выделяем выбранное слово
    const wordButtons = questionEl.querySelectorAll(".word-choice-btn");
    wordButtons.forEach((btn, i) => {
      btn.classList.remove("selected");
      if (i === wordIndex) {
        btn.classList.add("selected");
      }
    });

    // Очищаем предыдущие результаты
    resultEl.innerHTML = "";
    optionsEl.innerHTML = "";

    // Проверяем, является ли выбранное слово словом с неправильным ударением
    if (wordIndex === q.wrongIndex) {
      // Если выбрано слово с неправильным ударением - показываем варианты
      optionsEl.innerHTML = `
        <p style="margin-bottom:15px; font-weight:bold;">Выберите правильный вариант ударения:</p>
        <div id="stress-options" style="display:flex; flex-wrap:wrap; gap:10px; justify-content:center;"></div>
      `;

      const stressOptions = optionsEl.querySelector("#stress-options");
      q.options.forEach((option, i) => {
        const optionBtn = document.createElement("button");
        optionBtn.className = "stress-option-btn";
        optionBtn.textContent = option;
        optionBtn.onclick = () => checkAnswer(option);
        stressOptions.appendChild(optionBtn);
      });
    } else {
      // Если выбрано слово с правильным ударением - показываем сообщение, но позволяем выбрать другое
      wordButtons[wordIndex].style.background = "#48bb78";
      wordButtons[wordIndex].style.color = "white";
      resultEl.innerHTML = `<p style="color:#48bb78; font-weight:bold;">✓ Это правильное ударение! Поищи другое слово с неправильным ударением.</p>`;
      
      // НЕ блокируем кнопки - позволяем выбрать другое слово
      // Сбрасываем выделение через небольшую задержку, чтобы пользователь видел выбор
      setTimeout(() => {
        wordButtons[wordIndex].style.background = "";
        wordButtons[wordIndex].style.color = "";
        wordButtons.forEach((btn, i) => {
          btn.classList.remove("selected");
        });
        resultEl.innerHTML = "";
      }, 2000);
    }
  }

  function checkAnswer(selectedOption) {
    const q = data[index];
    const isCorrect = selectedWordIndex === q.wrongIndex && selectedOption === q.correct;

    // Блокируем все кнопки
    const wordButtons = questionEl.querySelectorAll(".word-choice-btn");
    wordButtons.forEach(btn => btn.disabled = true);
    const stressButtons = optionsEl.querySelectorAll(".stress-option-btn");
    stressButtons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
      correct++;
      // Выделяем правильное слово зеленым
      wordButtons[q.wrongIndex].style.background = "#48bb78";
      wordButtons[q.wrongIndex].style.color = "white";
      // Выделяем правильный вариант ударения зеленым
      stressButtons.forEach(btn => {
        if (btn.textContent === q.correct) {
          btn.style.background = "#48bb78";
          btn.style.color = "white";
        }
      });
      resultEl.innerHTML = `<p style="color:#48bb78; font-weight:bold;">✓ Правильно! Слово "${q.words[q.wrongIndex]}" с неверным ударением. Правильно: "${q.correct}"</p>`;
    } else {
      // Выделяем правильное слово зеленым
      wordButtons[q.wrongIndex].style.background = "#48bb78";
      wordButtons[q.wrongIndex].style.color = "white";
      // Выделяем выбранное неправильное слово красным
      if (selectedWordIndex !== q.wrongIndex) {
        wordButtons[selectedWordIndex].style.background = "#e53e3e";
        wordButtons[selectedWordIndex].style.color = "white";
      }
      // Выделяем правильный вариант ударения зеленым
      stressButtons.forEach(btn => {
        if (btn.textContent === q.correct) {
          btn.style.background = "#48bb78";
          btn.style.color = "white";
        } else if (btn.textContent === selectedOption) {
          btn.style.background = "#e53e3e";
          btn.style.color = "white";
        }
      });
      resultEl.innerHTML = `<p style="color:#e53e3e; font-weight:bold;">✗ Неправильно. Правильный ответ: слово "${q.words[q.wrongIndex]}" с неверным ударением. Правильно: "${q.correct}"</p>`;
    }

    nextBtn.style.display = "block";
  }

  nextBtn.onclick = () => {
    index++;
    loadQuestion();
  };

  function showFinalResults() {
    container.innerHTML = `
      <h2>Задание 4 завершено!</h2>
      <p style="text-align:center; font-size:20px; margin:30px 0;">
        Правильных ответов: <b>${correct}</b> из ${data.length}
      </p>
      <button id="restart" onclick="loadTask(4)" style="display:block; margin:20px auto;">Пройти заново</button>
    `;
  }

  loadQuestion();
}

// === Рендер задания 5 (выделить ударение в словах) ===
function renderTask5(container, data) {
  let blockIndex = 0;
  let questionIndex = 0;
  let totalCorrect = 0;
  let blockCorrect = 0;
  let answered = false;

  container.innerHTML = `
    <h2>Задание 5</h2>
    <div id="task5-block-name" style="text-align:center; font-size:20px; font-weight:bold; margin:20px 0; color:#3182ce;"></div>
    <div id="task5-question" class="task5-question"></div>
    <div id="task5-options" style="text-align:center; margin:20px 0;"></div>
    <div id="task5-result" style="text-align:center; margin-top:20px;"></div>
    <button id="task5-audio" class="audio-btn" style="display:none; margin:10px auto;">🔊 Озвучить правильное произношение</button>
    <button id="task5-next" class="next-btn" style="display:none; margin:20px auto;">Следующий вопрос</button>
    <div id="task5-rule" style="display:none; margin-top:30px; padding:20px; background:#e6fffa; border-radius:10px; border-left:4px solid #38b2ac;"></div>
  `;

  const blockNameEl = container.querySelector("#task5-block-name");
  const questionEl = container.querySelector("#task5-question");
  const optionsEl = container.querySelector("#task5-options");
  const resultEl = container.querySelector("#task5-result");
  const audioBtn = container.querySelector("#task5-audio");
  const nextBtn = container.querySelector("#task5-next");
  const ruleEl = container.querySelector("#task5-rule");

  function loadQuestion() {
    if (blockIndex >= data.blocks.length) {
      showFinalResults();
      return;
    }

    const block = data.blocks[blockIndex];
    
    if (questionIndex >= block.questions.length) {
      // Показываем правило-подсказку после блока
      showBlockRule();
      return;
    }

    const q = block.questions[questionIndex];
    answered = false;
    resultEl.innerHTML = "";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";
    audioBtn.style.display = "none";
    ruleEl.style.display = "none";

    blockNameEl.textContent = `${block.name} (вопрос ${questionIndex + 1} из ${block.questions.length})`;

    // Выделяем слово в предложении
    const sentenceWithHighlight = q.sentence.replace(
      new RegExp(`(${q.word})`, 'gi'),
      `<b style="color:#3182ce; font-size:1.1em;">$1</b>`
    );

    questionEl.innerHTML = `
      <div style="font-size:18px; line-height:1.6; margin:20px 0; padding:20px; background:#f7fafc; border-radius:10px;">
        <p style="margin:0 0 15px 0;">${sentenceWithHighlight}</p>
        <p style="margin:0; font-weight:bold;">Выберите правильный вариант ударения для выделенного слова:</p>
      </div>
    `;

    // Показываем варианты ударения
    q.options.forEach((option, i) => {
      const optionBtn = document.createElement("button");
      optionBtn.className = "stress-option-btn";
      optionBtn.textContent = option;
      optionBtn.onclick = () => checkAnswer(option);
      optionsEl.appendChild(optionBtn);
    });
  }

  function checkAnswer(selectedOption) {
    if (answered) return;
    answered = true;

    const block = data.blocks[blockIndex];
    const q = block.questions[questionIndex];
    const isCorrect = selectedOption === q.correct;

    // Блокируем все кнопки
    const stressButtons = optionsEl.querySelectorAll(".stress-option-btn");
    stressButtons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
      totalCorrect++;
      blockCorrect++;
      stressButtons.forEach(btn => {
        if (btn.textContent === q.correct) {
          btn.style.background = "#48bb78";
          btn.style.color = "white";
        }
      });
      resultEl.innerHTML = `<p style="color:#48bb78; font-weight:bold;">✓ Правильно! Правильный вариант: "${q.correct}"</p>`;
    } else {
      stressButtons.forEach(btn => {
        if (btn.textContent === q.correct) {
          btn.style.background = "#48bb78";
          btn.style.color = "white";
        } else if (btn.textContent === selectedOption) {
          btn.style.background = "#e53e3e";
          btn.style.color = "white";
        }
      });
      resultEl.innerHTML = `<p style="color:#e53e3e; font-weight:bold;">✗ Неправильно. Правильный вариант: "${q.correct}"</p>`;
    }

    // Показываем кнопку озвучивания
    audioBtn.style.display = "block";
    audioBtn.onclick = () => {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(q.correct);
        utterance.lang = 'ru-RU';
        utterance.rate = 0.8;
        utterance.pitch = 1;
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
      } else {
        alert("Ваш браузер не поддерживает озвучивание текста");
      }
    };

    nextBtn.style.display = "block";
  }

  function showBlockRule() {
    const block = data.blocks[blockIndex];
    ruleEl.style.display = "block";
    ruleEl.innerHTML = `<p style="font-size:16px; margin:0; font-weight:bold; color:#2c7a7b;">${block.rule}</p>`;
    
    nextBtn.style.display = "block";
    nextBtn.textContent = "Перейти к следующему блоку";
  }

  function handleNext() {
    const block = data.blocks[blockIndex];
    
    if (questionIndex >= block.questions.length) {
      // Переход к следующему блоку
      blockIndex++;
      questionIndex = 0;
      blockCorrect = 0;
      nextBtn.textContent = "Следующий вопрос";
      loadQuestion();
    } else {
      // Переход к следующему вопросу
      questionIndex++;
      nextBtn.textContent = "Следующий вопрос";
      loadQuestion();
    }
  }

  nextBtn.onclick = handleNext;

  function showFinalResults() {
    const totalQuestions = data.blocks.reduce((sum, block) => sum + block.questions.length, 0);
    container.innerHTML = `
      <h2>Задание 5 завершено!</h2>
      <p style="text-align:center; font-size:20px; margin:30px 0;">
        Правильных ответов: <b>${totalCorrect}</b> из ${totalQuestions}
      </p>
      <button id="restart" onclick="loadTask(5)" style="display:block; margin:20px auto;">Пройти заново</button>
    `;
  }

  loadQuestion();
}
