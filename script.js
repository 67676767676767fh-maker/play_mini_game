const TOTAL_QUESTIONS = 20;
const TIME_LIMIT = 15;
const AUTO_ADVANCE_DELAY = 1500;

const POINTS_PER_DIFFICULTY = {
  easy: 50,
  medium: 75,
  hard: 100
};

const DIFFICULTY_LABELS = {
  easy: "EASY",
  medium: "MEDIUM",
  hard: "HARD"
};

const LETTERS = ["A", "B", "C", "D"];

const questionBank = {
  easy: [
    { category: "Гейминг", question: "В какой игре нужно строить базу и выживать ночью от монстров?", answers: ["Fortnite", "Minecraft", "Among Us", "Roblox"], correct: 1 },
    { category: "Музыка", question: "Какой стриминговый сервис самый популярный среди подростков?", answers: ["Apple Music", "Spotify", "SoundCloud", "Deezer"], correct: 1 },
    { category: "Кино", question: "В какой вселенной снимаются фильмы про Человека-паука и Железного человека?", answers: ["DC", "Marvel", "Star Wars", "Harry Potter"], correct: 1 },
    { category: "Соцсети", question: "На какой платформе популярны короткие вертикальные видео?", answers: ["YouTube", "TikTok", "Twitter/X", "Reddit"], correct: 1 },
    { category: "Спорт", question: "Сколько игроков одной команды на поле в футболе?", answers: ["9", "10", "11", "12"], correct: 2 },
    { category: "Гейминг", question: "Какой жанр у игры Fortnite?", answers: ["Гонки", "Battle Royale", "Стратегия", "Симулятор"], correct: 1 },
    { category: "Интернет", question: "Что такое мем?", answers: ["Вирус для компьютера", "Смешная картинка или видео в интернете", "Тип файла", "Название соцсети"], correct: 1 },
    { category: "География", question: "Какая страна является родиной аниме?", answers: ["Китай", "Корея", "Япония", "Таиланд"], correct: 2 },
    { category: "Животные", question: "Какое животное самое быстрое на суше?", answers: ["Лев", "Гепард", "Лошадь", "Антилопа"], correct: 1 },
    { category: "Еда", question: "Из чего делают шоколад?", answers: ["Какао-бобов", "Кофейных зёрен", "Орехов", "Сахарного тростника"], correct: 0 },
    { category: "Космос", question: "Как называется наша галактика?", answers: ["Андромеда", "Млечный Путь", "Сомбреро", "Водоворот"], correct: 1 },
    { category: "Технологии", question: "Какая компания создала iPhone?", answers: ["Samsung", "Google", "Apple", "Microsoft"], correct: 2 },
    { category: "Музыка", question: "Сколько струн у стандартной гитары?", answers: ["4", "5", "6", "7"], correct: 2 },
    { category: "Спорт", question: "В каком виде спорта используется клюшка и шайба?", answers: ["Футбол", "Хоккей", "Баскетбол", "Теннис"], correct: 1 },
    { category: "Наука", question: "Сколько планет в Солнечной системе?", answers: ["7", "8", "9", "10"], correct: 1 },
    { category: "Кино", question: "Кто главный герой фильмов про Гарри Поттера?", answers: ["Рон Уизли", "Гарри Поттер", "Драко Малфой", "Северус Снегг"], correct: 1 },
    { category: "Гейминг", question: "В какой игре нужно угадывать предателя среди команды?", answers: ["Minecraft", "Among Us", "Roblox", "GTA"], correct: 1 },
    { category: "География", question: "Столица России?", answers: ["Санкт-Петербург", "Москва", "Казань", "Новосибирск"], correct: 1 },
    { category: "Животные", question: "Какое животное — символ мудрости?", answers: ["Лиса", "Сова", "Волк", "Медведь"], correct: 1 },
    { category: "Интернет", question: "Что означает «лайк»?", answers: ["Удалить пост", "Поставить отметку «нравится»", "Подписаться", "Пожаловаться"], correct: 1 }
  ],
  medium: [
    { category: "Технологии", question: "Что означает аббревиатура AI?", answers: ["Automatic Internet", "Artificial Intelligence", "Advanced Interface", "Audio Input"], correct: 1 },
    { category: "Наука", question: "Какая планета Солнечной системы самая большая?", answers: ["Сатурн", "Юпитер", "Нептун", "Уран"], correct: 1 },
    { category: "История", question: "В каком году человек впервые высадился на Луну?", answers: ["1965", "1969", "1972", "1980"], correct: 1 },
    { category: "Химия", question: "Какой химический элемент обозначается символом «O»?", answers: ["Олово", "Кислород", "Осмий", "Озон"], correct: 1 },
    { category: "Литература", question: "Кто написал «Преступление и наказание»?", answers: ["Толстой", "Достоевский", "Чехов", "Пушкин"], correct: 1 },
    { category: "География", question: "Какая река самая длинная в мире?", answers: ["Амазонка", "Нил", "Янцзы", "Миссисипи"], correct: 1 },
    { category: "Музыка", question: "Какой инструмент имеет 88 клавиш?", answers: ["Гитара", "Скрипка", "Фортепиано", "Флейта"], correct: 2 },
    { category: "Биология", question: "Сколько хромосом у человека?", answers: ["23", "44", "46", "48"], correct: 2 },
    { category: "Физика", question: "С какой скоростью распространяется свет в вакууме (приблизительно)?", answers: ["300 000 км/с", "150 000 км/с", "1 000 000 км/с", "30 000 км/с"], correct: 0 },
    { category: "Кино", question: "Кто режиссёр фильма «Начало» (Inception)?", answers: ["Стивен Спилберг", "Кристофер Нолан", "Джеймс Кэмерон", "Квентин Тарантино"], correct: 1 },
    { category: "Гейминг", question: "Какая компания создала игру The Legend of Zelda?", answers: ["Sony", "Microsoft", "Nintendo", "Sega"], correct: 2 },
    { category: "История", question: "Кто был первым президентом США?", answers: ["Линкольн", "Вашингтон", "Джефферсон", "Рузвельт"], correct: 1 },
    { category: "Математика", question: "Чему равно число π (пи) приблизительно?", answers: ["2.14", "3.14", "4.14", "1.14"], correct: 1 },
    { category: "География", question: "На каком континенте находится Египет?", answers: ["Азия", "Африка", "Европа", "Австралия"], correct: 1 },
    { category: "Наука", question: "Какой газ преобладает в атмосфере Земли?", answers: ["Кислород", "Азот", "Углекислый газ", "Водород"], correct: 1 },
    { category: "Спорт", question: "Сколько сетов нужно выиграть для победы в мужском теннисном матче на Уимблдоне?", answers: ["2", "3", "4", "5"], correct: 1 },
    { category: "Искусство", question: "Кто написал картину «Звёздная ночь»?", answers: ["Пикассо", "Ван Гог", "Моне", "Дали"], correct: 1 },
    { category: "Технологии", question: "Что такое HTML?", answers: ["Язык программирования", "Язык разметки веб-страниц", "Операционная система", "База данных"], correct: 1 },
    { category: "Космос", question: "Какая планета известна как «Красная планета»?", answers: ["Венера", "Марс", "Юпитер", "Меркурий"], correct: 1 },
    { category: "История", question: "В каком веке началась Вторая мировая война?", answers: ["XVIII", "XIX", "XX", "XXI"], correct: 2 }
  ],
  hard: [
    { category: "Космос", question: "Какой объект находится ближе всего к центру Солнечной системы?", answers: ["Земля", "Марс", "Меркурий", "Юпитер"], correct: 2 },
    { category: "Физика", question: "Как называется единица измерения силы тока?", answers: ["Вольт", "Ампер", "Ом", "Ватт"], correct: 1 },
    { category: "Химия", question: "Какой элемент имеет атомный номер 1?", answers: ["Гелий", "Водород", "Литий", "Углерод"], correct: 1 },
    { category: "Математика", question: "Чему равен квадратный корень из 144?", answers: ["10", "11", "12", "13"], correct: 2 },
    { category: "История", question: "В каком году пал Берлинская стена?", answers: ["1987", "1989", "1991", "1993"], correct: 1 },
    { category: "Биология", question: "Какой орган отвечает за фильтрацию крови в организме человека?", answers: ["Печень", "Почки", "Селезёнка", "Желудок"], correct: 1 },
    { category: "География", question: "Какая страна имеет наибольшую площадь в мире?", answers: ["Канада", "Китай", "США", "Россия"], correct: 3 },
    { category: "Литература", question: "Кто написал «1984»?", answers: ["Олдос Хаксли", "Джордж Оруэлл", "Рэй Брэдбери", "Эрнест Хемингуэй"], correct: 1 },
    { category: "Физика", question: "Какой закон описывает связь силы, массы и ускорения?", answers: ["Закон Ома", "Второй закон Ньютона", "Закон Архимеда", "Закон Бойля"], correct: 1 },
    { category: "Химия", question: "Какова формула воды?", answers: ["CO₂", "H₂O", "NaCl", "O₂"], correct: 1 },
    { category: "История", question: "Кто был последним императором России?", answers: ["Пётр I", "Александр II", "Николай II", "Павел I"], correct: 2 },
    { category: "Астрономия", question: "Как называется ближайшая к Солнцу звезда после Солнца?", answers: ["Сириус", "Проксима Центавра", "Вега", "Полярная"], correct: 1 },
    { category: "Математика", question: "Сколько градусов в сумме углов треугольника?", answers: ["90°", "180°", "270°", "360°"], correct: 1 },
    { category: "Биология", question: "Какой процесс происходит в митохондриях?", answers: ["Фотосинтез", "Клеточное дыхание", "Деление клетки", "Синтез белка"], correct: 1 },
    { category: "География", question: "Какая пустыня — самая большая в мире?", answers: ["Гоби", "Сахара", "Антарктическая", "Аравийская"], correct: 2 },
    { category: "Философия", question: "Кто сказал «Я мыслю, следовательно, существую»?", answers: ["Платон", "Декарт", "Кант", "Сократ"], correct: 1 },
    { category: "Химия", question: "Какой металл жидкий при комнатной температуре?", answers: ["Железо", "Ртуть", "Алюминий", "Медь"], correct: 1 },
    { category: "История", question: "В каком году была основана ООН?", answers: ["1919", "1945", "1955", "1960"], correct: 1 },
    { category: "Физика", question: "Какова скорость звука в воздухе при 20°C (приблизительно)?", answers: ["243 м/с", "343 м/с", "443 м/с", "543 м/с"], correct: 1 },
    { category: "Математика", question: "Какое число является простым?", answers: ["15", "21", "29", "33"], correct: 2 }
  ]
};

// State
let selectedDifficulty = null;
let currentQuestions = [];
let currentIndex = 0;
let totalPoints = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let skippedAnswers = 0;
let answered = false;
let timerInterval = null;
let timeLeft = TIME_LIMIT;
let advanceTimeout = null;

// DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const difficultyBtns = document.querySelectorAll(".difficulty-btn");

const difficultyBadge = document.getElementById("difficulty-badge");
const currentQuestionEl = document.getElementById("current-question");
const totalQuestionsEl = document.getElementById("total-questions");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const timerValueEl = document.getElementById("timer-value");
const progressFill = document.getElementById("progress-fill");

const categoryTag = document.getElementById("category-tag");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");

const statusToast = document.getElementById("status-toast");
const statusIcon = document.getElementById("status-icon");
const statusText = document.getElementById("status-text");

const resultEmoji = document.getElementById("result-emoji");
const resultDifficulty = document.getElementById("result-difficulty");
const finalScore = document.getElementById("final-score");
const correctCount = document.getElementById("correct-count");
const wrongCount = document.getElementById("wrong-count");
const skippedCount = document.getElementById("skipped-count");

function showScreen(screen) {
  [startScreen, quizScreen, resultsScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function clearAdvanceTimeout() {
  if (advanceTimeout) {
    clearTimeout(advanceTimeout);
    advanceTimeout = null;
  }
}

function resetGameState() {
  clearTimer();
  clearAdvanceTimeout();
  currentIndex = 0;
  totalPoints = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  skippedAnswers = 0;
  answered = false;
  timeLeft = TIME_LIMIT;
}

function selectDifficulty(difficulty) {
  selectedDifficulty = difficulty;
  difficultyBtns.forEach(btn => {
    btn.classList.toggle("selected", btn.dataset.difficulty === difficulty);
  });
  startBtn.disabled = false;
}

function startQuiz() {
  if (!selectedDifficulty) return;

  resetGameState();
  currentQuestions = questionBank[selectedDifficulty].slice(0, TOTAL_QUESTIONS);

  scoreEl.textContent = "0";
  totalQuestionsEl.textContent = TOTAL_QUESTIONS;
  difficultyBadge.textContent = DIFFICULTY_LABELS[selectedDifficulty];
  difficultyBadge.className = `difficulty-badge ${selectedDifficulty}`;

  showScreen(quizScreen);
  renderQuestion();
}

function updateTimerDisplay() {
  timerValueEl.textContent = timeLeft;
  timerEl.classList.remove("warning", "danger");

  if (timeLeft <= 3) {
    timerEl.classList.add("danger");
  } else if (timeLeft <= 5) {
    timerEl.classList.add("warning");
  }
}

function startTimer() {
  clearTimer();
  timeLeft = TIME_LIMIT;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearTimer();
      handleTimeout();
    }
  }, 1000);
}

function renderQuestion() {
  answered = false;
  clearAdvanceTimeout();
  hideStatusToast();

  const q = currentQuestions[currentIndex];

  currentQuestionEl.textContent = currentIndex + 1;
  progressFill.style.width = `${(currentIndex / TOTAL_QUESTIONS) * 100}%`;

  categoryTag.textContent = q.category;
  questionText.textContent = q.question;

  answersContainer.innerHTML = "";
  q.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerHTML = `
      <span class="answer-letter">${LETTERS[i]}</span>
      <span class="answer-text">${answer}</span>
    `;
    btn.addEventListener("click", () => selectAnswer(i));
    answersContainer.appendChild(btn);
  });

  const card = document.getElementById("question-card");
  card.style.animation = "none";
  card.offsetHeight;
  card.style.animation = "slideUp 0.4s ease";

  startTimer();
}

function highlightAnswers(selectedIndex, isCorrect) {
  const q = currentQuestions[currentIndex];
  const buttons = answersContainer.querySelectorAll(".answer-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) {
      btn.classList.add("correct");
    } else if (i === selectedIndex && !isCorrect) {
      btn.classList.add("wrong");
    } else {
      btn.classList.add("dimmed");
    }
  });
}

function showStatusToast(type, icon, text) {
  statusToast.classList.remove("hidden", "correct-toast", "wrong-toast", "timeout-toast");
  statusToast.classList.add(`${type}-toast`);
  statusIcon.textContent = icon;
  statusText.textContent = text;
}

function hideStatusToast() {
  statusToast.classList.add("hidden");
  statusToast.classList.remove("correct-toast", "wrong-toast", "timeout-toast");
}

function scheduleNextQuestion() {
  clearAdvanceTimeout();
  advanceTimeout = setTimeout(() => {
    currentIndex++;
    if (currentIndex >= TOTAL_QUESTIONS) {
      showResults();
    } else {
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, AUTO_ADVANCE_DELAY);
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  clearTimer();

  const q = currentQuestions[currentIndex];
  const isCorrect = index === q.correct;
  const pointsPerAnswer = POINTS_PER_DIFFICULTY[selectedDifficulty];

  highlightAnswers(index, isCorrect);

  if (isCorrect) {
    correctAnswers++;
    totalPoints += pointsPerAnswer;
    scoreEl.textContent = totalPoints;
    showStatusToast("correct", "🎉", `Правильно! +${pointsPerAnswer} очков`);
  } else {
    wrongAnswers++;
    showStatusToast("wrong", "😅", "Неправильно! 0 очков");
  }

  scheduleNextQuestion();
}

function handleTimeout() {
  if (answered) return;
  answered = true;
  skippedAnswers++;

  const q = currentQuestions[currentIndex];
  highlightAnswers(-1, false);
  showStatusToast("timeout", "⏱", "Время вышло! 0 очков");

  scheduleNextQuestion();
}

function showResults() {
  clearTimer();
  clearAdvanceTimeout();
  showScreen(resultsScreen);

  finalScore.textContent = totalPoints;
  correctCount.textContent = correctAnswers;
  wrongCount.textContent = wrongAnswers;
  skippedCount.textContent = skippedAnswers;
  resultDifficulty.textContent = `Уровень: ${DIFFICULTY_LABELS[selectedDifficulty]}`;

  const percent = Math.round((correctAnswers / TOTAL_QUESTIONS) * 100);

  if (percent === 100) {
    resultEmoji.textContent = "🏆";
  } else if (percent >= 70) {
    resultEmoji.textContent = "🔥";
  } else if (percent >= 40) {
    resultEmoji.textContent = "💪";
  } else {
    resultEmoji.textContent = "📚";
  }
}

function returnToStart() {
  clearTimer();
  clearAdvanceTimeout();
  resetGameState();
  selectedDifficulty = null;
  difficultyBtns.forEach(btn => btn.classList.remove("selected"));
  startBtn.disabled = true;
  showScreen(startScreen);
}

// Events
difficultyBtns.forEach(btn => {
  btn.addEventListener("click", () => selectDifficulty(btn.dataset.difficulty));
});

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", returnToStart);
