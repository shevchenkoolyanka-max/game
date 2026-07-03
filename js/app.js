// ======================================
// Grab the Mic
// app.js
// ======================================

// ---------- Local Storage ----------

const SETTINGS_KEY = "grabTheMicSettings";

// ---------- Default Settings ----------

let settings = {
    language: "mixed",
    timer: 10,
    category: "all"
};

// ---------- Game Variables ----------

let words = [];
let currentIndex = 0;
let timerInterval = null;

// ======================================
// WORDS
// ======================================

const ALL_WORDS = [

/* =========================
   EMOTIONS (song core)
========================= */

{ word: "love", language: "en", category: "emotions" },
{ word: "кохання", language: "ua", category: "emotions" },
{ word: "heart", language: "en", category: "emotions" },
{ word: "серце", language: "ua", category: "emotions" },
{ word: "pain", language: "en", category: "emotions" },
{ word: "біль", language: "ua", category: "emotions" },
{ word: "cry", language: "en", category: "emotions" },
{ word: "плакати", language: "ua", category: "emotions" },
{ word: "joy", language: "en", category: "emotions" },
{ word: "радість", language: "ua", category: "emotions" },
{ word: "fear", language: "en", category: "emotions" },
{ word: "страх", language: "ua", category: "emotions" },
{ word: "hope", language: "en", category: "emotions" },
{ word: "надія", language: "ua", category: "emotions" },
{ word: "dream", language: "en", category: "emotions" },
{ word: "мрія", language: "ua", category: "emotions" },
{ word: "lonely", language: "en", category: "emotions" },
{ word: "самотній", language: "ua", category: "emotions" },

/* =========================
   VERBS (very common in songs)
========================= */

{ word: "love", language: "en", category: "actions" },
{ word: "кохати", language: "ua", category: "actions" },
{ word: "run", language: "en", category: "actions" },
{ word: "бігти", language: "ua", category: "actions" },
{ word: "dance", language: "en", category: "actions" },
{ word: "танцювати", language: "ua", category: "actions" },
{ word: "sing", language: "en", category: "actions" },
{ word: "співати", language: "ua", category: "actions" },
{ word: "stay", language: "en", category: "actions" },
{ word: "залишатися", language: "ua", category: "actions" },
{ word: "leave", language: "en", category: "actions" },
{ word: "йти", language: "ua", category: "actions" },
{ word: "fall", language: "en", category: "actions" },
{ word: "падати", language: "ua", category: "actions" },
{ word: "fly", language: "en", category: "actions" },
{ word: "летіти", language: "ua", category: "actions" },
{ word: "hold", language: "en", category: "actions" },
{ word: "тримати", language: "ua", category: "actions" },

/* =========================
   ADJECTIVES (song mood words)
========================= */

{ word: "beautiful", language: "en", category: "descriptions" },
{ word: "красивий", language: "ua", category: "descriptions" },
{ word: "dark", language: "en", category: "descriptions" },
{ word: "темний", language: "ua", category: "descriptions" },
{ word: "bright", language: "en", category: "descriptions" },
{ word: "яскравий", language: "ua", category: "descriptions" },
{ word: "cold", language: "en", category: "descriptions" },
{ word: "холодний", language: "ua", category: "descriptions" },
{ word: "warm", language: "en", category: "descriptions" },
{ word: "теплий", language: "ua", category: "descriptions" },
{ word: "free", language: "en", category: "descriptions" },
{ word: "вільний", language: "ua", category: "descriptions" },

/* =========================
   TIME / MOMENTS
========================= */

{ word: "night", language: "en", category: "time" },
{ word: "ніч", language: "ua", category: "time" },
{ word: "day", language: "en", category: "time" },
{ word: "день", language: "ua", category: "time" },
{ word: "forever", language: "en", category: "time" },
{ word: "назавжди", language: "ua", category: "time" },
{ word: "always", language: "en", category: "time" },
{ word: "завжди", language: "ua", category: "time" },

// =========================
// NATURE / SKY (song imagery)
// =========================

{ word: "sky", language: "en", category: "nature" },
{ word: "небо", language: "ua", category: "nature" },
{ word: "stars", language: "en", category: "nature" },
{ word: "зірки", language: "ua", category: "nature" },
{ word: "moon", language: "en", category: "nature" },
{ word: "місяць", language: "ua", category: "nature" },
{ word: "sun", language: "en", category: "nature" },
{ word: "сонце", language: "ua", category: "nature" },
{ word: "light", language: "en", category: "nature" },
{ word: "світло", language: "ua", category: "nature" },
{ word: "shadow", language: "en", category: "nature" },
{ word: "тінь", language: "ua", category: "nature" },

// =========================
// WATER / EMOTIONAL WATER IMAGERY
// =========================

{ word: "rain", language: "en", category: "weather" },
{ word: "дощ", language: "ua", category: "weather" },
{ word: "storm", language: "en", category: "weather" },
{ word: "буря", language: "ua", category: "weather" },
{ word: "ocean", language: "en", category: "nature" },
{ word: "океан", language: "ua", category: "nature" },
{ word: "wave", language: "en", category: "nature" },
{ word: "хвиля", language: "ua", category: "nature" },
{ word: "river", language: "en", category: "nature" },
{ word: "річка", language: "ua", category: "nature" },
{ word: "tears", language: "en", category: "emotions" },
{ word: "сльози", language: "ua", category: "emotions" },

// =========================
// TRAVEL / MOTION (very common in songs)
// =========================

{ word: "road", language: "en", category: "actions" },
{ word: "дорога", language: "ua", category: "actions" },
{ word: "journey", language: "en", category: "actions" },
{ word: "подорож", language: "ua", category: "actions" },
{ word: "go", language: "en", category: "actions" },
{ word: "йти", language: "ua", category: "actions" },
{ word: "run", language: "en", category: "actions" },
{ word: "бігти", language: "ua", category: "actions" },
{ word: "fly", language: "en", category: "actions" },
{ word: "летіти", language: "ua", category: "actions" },
{ word: "drive", language: "en", category: "actions" },
{ word: "їхати", language: "ua", category: "actions" },

// =========================
// CITY / WORLD / MODERN SONG WORDS
// =========================

{ word: "city", language: "en", category: "nature" },
{ word: "місто", language: "ua", category: "nature" },
{ word: "world", language: "en", category: "nature" },
{ word: "світ", language: "ua", category: "nature" },
{ word: "life", language: "en", category: "emotions" },
{ word: "життя", language: "ua", category: "emotions" },
{ word: "time", language: "en", category: "time" },
{ word: "час", language: "ua", category: "time" },
{ word: "moment", language: "en", category: "time" },
{ word: "момент", language: "ua", category: "time" },

// =========================
// EXTRA SONG MOOD WORDS
// =========================

{ word: "silence", language: "en", category: "emotions" },
{ word: "тиша", language: "ua", category: "emotions" },
{ word: "noise", language: "en", category: "emotions" },
{ word: "шум", language: "ua", category: "emotions" },
{ word: "broken", language: "en", category: "emotions" },
{ word: "зламаний", language: "ua", category: "emotions" },
{ word: "lost", language: "en", category: "emotions" },
{ word: "загублений", language: "ua", category: "emotions" },

// =========================
// LOVE ACTIONS (very common in songs)
// =========================

{ word: "miss", language: "en", category: "actions" },
{ word: "сумувати", language: "ua", category: "actions" },
{ word: "need", language: "en", category: "actions" },
{ word: "потребувати", language: "ua", category: "actions" },
{ word: "want", language: "en", category: "actions" },
{ word: "хотіти", language: "ua", category: "actions" },
{ word: "believe", language: "en", category: "actions" },
{ word: "вірити", language: "ua", category: "actions" },
{ word: "remember", language: "en", category: "actions" },
{ word: "пам’ятати", language: "ua", category: "actions" },
{ word: "forget", language: "en", category: "actions" },
{ word: "забути", language: "ua", category: "actions" },
{ word: "feel", language: "en", category: "actions" },
{ word: "відчувати", language: "ua", category: "actions" },

// =========================
// POP / MODERN SONG WORDS
// =========================

{ word: "baby", language: "en", category: "emotions" },
{ word: "дорогий", language: "ua", category: "emotions" },
{ word: "yeah", language: "en", category: "emotions" },
{ word: "так", language: "ua", category: "emotions" },
{ word: "no", language: "en", category: "emotions" },
{ word: "ні", language: "ua", category: "emotions" },
{ word: "crazy", language: "en", category: "emotions" },
{ word: "божевільний", language: "ua", category: "emotions" },
{ word: "tonight", language: "en", category: "time" },
{ word: "сьогодні", language: "ua", category: "time" },

// =========================
// UNIVERSAL SONG WORDS
// =========================

{ word: "light", language: "en", category: "nature" },
{ word: "світло", language: "ua", category: "nature" },
{ word: "darkness", language: "en", category: "nature" },
{ word: "темрява", language: "ua", category: "nature" },
{ word: "fire", language: "en", category: "nature" },
{ word: "вогонь", language: "ua", category: "nature" },
{ word: "burn", language: "en", category: "actions" },
{ word: "горіти", language: "ua", category: "actions" },
{ word: "shine", language: "en", category: "actions" },
{ word: "сяяти", language: "ua", category: "actions" },

// =========================
// EMOTIONAL UNIVERSAL WORDS
// =========================

{ word: "free", language: "en", category: "descriptions" },
{ word: "вільний", language: "ua", category: "descriptions" },
{ word: "alive", language: "en", category: "emotions" },
{ word: "живий", language: "ua", category: "emotions" },
{ word: "truth", language: "en", category: "emotions" },
{ word: "правда", language: "ua", category: "emotions" },
{ word: "lie", language: "en", category: "emotions" },
{ word: "брехня", language: "ua", category: "emotions" },

// =========================
// END
// =========================
];

// ======================================
// DOM ELEMENTS
// ======================================

const menuScreen = document.getElementById("menu-screen");
const gameScreen = document.getElementById("game-screen");
const settingsModal = document.getElementById("settings-modal");

const startButton = document.getElementById("start-btn");
const backButton = document.getElementById("back-btn");
const settingsButton = document.getElementById("settings-btn");
const saveSettingsButton = document.getElementById("save-settings-btn");

const languageSelect = document.getElementById("language-select");
const timerSelect = document.getElementById("timer-select");
const categorySelect = document.getElementById("category-select");

const wordElement = document.getElementById("word");

const timerText = document.getElementById("timer-text");
const timerProgress = document.getElementById("timer-progress");

// Довжина кола таймера (r = 34)
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 34;

// Початковий стан кругового таймера
timerProgress.style.strokeDasharray = TIMER_CIRCUMFERENCE;
timerProgress.style.strokeDashoffset = 0;

// ======================================
// SETTINGS
// ======================================

function loadSettings() {

    const savedSettings = localStorage.getItem(SETTINGS_KEY);

    if (savedSettings) {
        settings = JSON.parse(savedSettings);

        // FIX: convert timer to number
        settings.timer = Number(settings.timer);
    }

    languageSelect.value = settings.language;
    timerSelect.value = settings.timer;
    categorySelect.value = settings.category;

}

function saveSettings() {

    settings.language = languageSelect.value;
    settings.timer = Number(timerSelect.value);
    settings.category = categorySelect.value;

    localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify(settings)
    );

}

function openSettings() {

    settingsModal.classList.remove("hidden");

}

function closeSettings() {

    settingsModal.classList.add("hidden");

}

// ======================================
// WORD LIST
// ======================================

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

}

function prepareWords() {

    words = ALL_WORDS.filter(word => {

        const languageMatch =
            settings.language === "mixed" ||
            word.language === settings.language;

        const categoryMatch =
            settings.category === "all" ||
            word.category === settings.category;

        return languageMatch && categoryMatch;

    });

    shuffle(words);

    currentIndex = 0;

}

function getNextWord() {

    if (words.length === 0) {

        return null;

    }

    if (currentIndex >= words.length) {

        shuffle(words);

        currentIndex = 0;

    }

    const nextWord = words[currentIndex];

    currentIndex++;

    return nextWord;

}

// ======================================
// TIMER
// ======================================

function resetTimerCircle() {

    timerProgress.style.strokeDashoffset = 0;

}

function updateTimerCircle(secondsLeft) {

    if (settings.timer === 0) {

        return;

    }

    const progress =
        (settings.timer - secondsLeft) / settings.timer;

    timerProgress.style.strokeDashoffset =
        TIMER_CIRCUMFERENCE * progress;

}

function stopTimer() {

    clearInterval(timerInterval);

}

function startTimer() {

    stopTimer();

    if (settings.timer === 0) {

        timerText.textContent = "";

        resetTimerCircle();

        return;

    }

    let secondsLeft = settings.timer;

    timerText.textContent = secondsLeft;

    resetTimerCircle();

    timerInterval = setInterval(() => {

        secondsLeft--;

        timerText.textContent = secondsLeft;

        updateTimerCircle(secondsLeft);

        if (secondsLeft <= 0) {

            stopTimer();

            showNextWord();

        }

    }, 1000);

}

// ======================================
// GAME
// ======================================

function showNextWord() {

    const nextWord = getNextWord();

    if (nextWord === null) {

        wordElement.textContent = "NO WORDS";

        wordElement.style.color = "white";

        stopTimer();

        return;

    }

    // Зупиняємо попередній таймер
    stopTimer();

    // Показуємо слово
    wordElement.textContent = nextWord.word;

    // Колір слова залежно від мови
    if (nextWord.language === "ua") {

        wordElement.style.color = "#FFD54A";

    } else {

        wordElement.style.color = "#6EC6FF";

    }

    // Запускаємо таймер, якщо потрібно
    if (settings.timer > 0) {

        startTimer();

    } else {

        timerText.textContent = "";

        resetTimerCircle();

    }

}

function startGame() {

    prepareWords();

    menuScreen.classList.remove("active");
    gameScreen.classList.add("active");

    showNextWord();
    currentIndex = 0;

}

function backToMenu() {

    stopTimer();

    gameScreen.classList.remove("active");
    menuScreen.classList.add("active");

}

// ======================================
// EVENTS
// ======================================

// START
startButton.addEventListener("click", () => {

    startGame();

});

// BACK TO MENU
backButton.addEventListener("click", () => {

    backToMenu();

});

// OPEN SETTINGS
settingsButton.addEventListener("click", () => {

    openSettings();

});

// SAVE SETTINGS
saveSettingsButton.addEventListener("click", () => {

    saveSettings();

    closeSettings();

});

// CLOSE SETTINGS WHEN CLICKING OUTSIDE
settingsModal.addEventListener("click", (event) => {

    if (event.target === settingsModal) {

        closeSettings();

    }

});

// NEXT WORD (тільки якщо таймер вимкнений)
wordElement.addEventListener("click", () => {

    if (settings.timer === 0) {

        showNextWord();

    }

});

// ESC закриває налаштування
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeSettings();

    }

});

// ======================================
// INITIALIZATION
// ======================================

function initialize() {

    // Завантажуємо налаштування
    loadSettings();

    // Початковий стан таймера
    if (settings.timer === 0) {

        timerText.textContent = "";
        resetTimerCircle();

    } else {

        timerText.textContent = settings.timer;
        resetTimerCircle();

    }

    // Початковий екран
    menuScreen.classList.add("active");
    gameScreen.classList.remove("active");

}

// Запуск застосунку
initialize();

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js");
}