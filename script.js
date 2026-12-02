/* ==========================================================
   English Learning Hub — script.js (Phase 3)
   Isi: navigasi, rendering lesson, flashcards, progress LocalStorage.
   Data lesson ada di data/lessons.js (variabel "lessons").
   ========================================================== */

/* ---------- 1. Konstanta & data ---------- */
const STORAGE_KEY = "englishLearningHub.progress";

const STATUS_LABELS = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  "completed": "Completed"
};

// Kalau data/lessons.js kosong atau gagal dimuat, app tetap jalan dengan array kosong.
const allLessons = (typeof lessons !== "undefined" && Array.isArray(lessons)) ? lessons : [];

/* ---------- 2. Elemen HTML yang dipakai ---------- */
const byId = (id) => document.getElementById(id);

const sections = {
  dashboard: byId("dashboard"),
  lessons: byId("lessons"),
  lesson: byId("lesson-detail"),
  flashcards: byId("flashcards")
};

// Dashboard
const statTotal = byId("stat-total");
const statCompleted = byId("stat-completed");
const overallProgress = byId("overall-progress");
const continueButton = byId("btn-continue");
const dashboardLessonList = byId("dashboard-lesson-list");

// Lessons
const lessonList = byId("lesson-list");
const lessonsEmpty = byId("lessons-empty");
const lessonCardTemplate = byId("tpl-lesson-card");

// Lesson detail
const detailTitle = byId("detail-title");
const detailDescription = byId("detail-description");
const detailStatus = byId("detail-status");
const sentenceList = byId("sentence-list");
const notesContent = byId("notes-content");
const sentenceTemplate = byId("tpl-sentence");
const backButton = byId("btn-back-to-lessons");
const startFlashcardsButton = byId("btn-start-flashcards");
const completeButton = byId("btn-mark-completed");

// Flashcards
const flashcard = byId("flashcard");
const flashcardFront = byId("flashcard-front");
const flashcardBack = byId("flashcard-back");
const flashcardExample = byId("flashcard-example");
const flashcardNav = byId("flashcard-nav");
const cardCounter = byId("card-counter");
const prevCardButton = byId("btn-prev-card");
const nextCardButton = byId("btn-next-card");
const flashcardsEmpty = byId("flashcards-empty");

/* ---------- 3. Progress (LocalStorage) ---------- */
// Bentuk data yang disimpan:
// { statuses: { "starter-lesson": "completed" }, lastLessonId: "starter-lesson" }

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.statuses === "object" && saved.statuses !== null) {
      return saved;
    }
  } catch (error) {
    // Data rusak atau LocalStorage diblokir: mulai dari nol.
  }
  return { statuses: {}, lastLessonId: null };
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn("Progress tidak bisa disimpan:", error);
  }
}

function getStatus(lessonId) {
  const status = progress.statuses[lessonId];
  return STATUS_LABELS[status] ? status : "not-started";
}

function setStatus(lessonId, status) {
  progress.statuses[lessonId] = status;
  saveProgress();
}

/* ---------- 4. Helper umum ---------- */
function findLesson(lessonId) {
  return allLessons.find((lesson) => lesson.id === lessonId);
}

function setStatusBadge(element, status) {
  element.textContent = STATUS_LABELS[status];
  element.dataset.status = status; // dipakai CSS untuk warna
}

function lessonHash(lessonId) {
  return "#lesson/" + encodeURIComponent(lessonId);
}

function safeDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch (error) {
    return text;
  }
}

/* ---------- 5. Navigasi (berbasis URL hash) ---------- */
// Rute: #dashboard, #lessons, #lesson/<id>, #flashcards, #flashcards/<id>

function parseRoute() {
  const parts = location.hash.replace(/^#/, "").split("/");
  return {
    page: parts[0] || "dashboard",
    id: parts[1] ? safeDecode(parts[1]) : null
  };
}

function showSection(name) {
  Object.keys(sections).forEach((key) => {
    sections[key].hidden = key !== name;
  });
  window.scrollTo(0, 0);
}

function handleRoute() {
  const route = parseRoute();

  if (route.page === "lessons") {
    renderLessonList();
    showSection("lessons");
  } else if (route.page === "lesson") {
    if (!renderLessonDetail(route.id)) {
      location.hash = "#lessons"; // lesson tidak ditemukan
      return;
    }
    showSection("lesson");
  } else if (route.page === "flashcards") {
    renderFlashcards(route.id);
    showSection("flashcards");
  } else {
    renderDashboard();
    showSection("dashboard");
  }
}

/* ---------- 6. Dashboard ---------- */
function getContinueLesson() {
  if (allLessons.length === 0) return null;

  const lastLesson = findLesson(progress.lastLessonId);
  if (lastLesson && getStatus(lastLesson.id) !== "completed") return lastLesson;

  const nextLesson = allLessons.find((lesson) => getStatus(lesson.id) !== "completed");
  return nextLesson || allLessons[0];
}

function renderDashboard() {
  const total = allLessons.length;
  const completed = allLessons.filter((lesson) => getStatus(lesson.id) === "completed").length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  statTotal.textContent = total;
  statCompleted.textContent = completed;
  overallProgress.value = percent;
  overallProgress.textContent = percent + "%";

  continueButton.hidden = total === 0;

  dashboardLessonList.replaceChildren();
  if (total === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No lessons available yet.";
    dashboardLessonList.appendChild(emptyItem);
    return;
  }

  allLessons.forEach((lesson) => {
    const item = document.createElement("li");

    const link = document.createElement("a");
    link.href = lessonHash(lesson.id);
    link.textContent = lesson.title;

    const badge = document.createElement("span");
    badge.className = "lesson-status";
    setStatusBadge(badge, getStatus(lesson.id));

    item.append(link, " ", badge);
    dashboardLessonList.appendChild(item);
  });
}

/* ---------- 7. Daftar lesson ---------- */
function renderLessonList() {
  lessonList.replaceChildren();
  lessonsEmpty.hidden = allLessons.length > 0;

  allLessons.forEach((lesson) => {
    const card = lessonCardTemplate.content.cloneNode(true);

    card.querySelector(".lesson-title").textContent = lesson.title;
    card.querySelector(".lesson-description").textContent = lesson.description || "";
    card.querySelector(".lesson-sentence-count").textContent = (lesson.sentences || []).length;
    setStatusBadge(card.querySelector(".lesson-status"), getStatus(lesson.id));
    card.querySelector(".btn-open-lesson").addEventListener("click", () => {
      location.hash = lessonHash(lesson.id);
    });

    lessonList.appendChild(card);
  });
}

/* ---------- 8. Detail lesson ---------- */
let currentLessonId = null;

// Mengembalikan true kalau lesson ditemukan, false kalau tidak.
function renderLessonDetail(lessonId) {
  const lesson = findLesson(lessonId);
  if (!lesson) return false;

  currentLessonId = lesson.id;

  // Membuka lesson = mulai belajar (kecuali sudah selesai).
  if (getStatus(lesson.id) === "not-started") {
    progress.statuses[lesson.id] = "in-progress";
  }
  progress.lastLessonId = lesson.id;
  saveProgress();

  detailTitle.textContent = lesson.title;
  detailDescription.textContent = lesson.description || "";
  notesContent.textContent = lesson.notes || "Belum ada catatan untuk lesson ini.";
  updateStatusUI();

  sentenceList.replaceChildren();
  (lesson.sentences || []).forEach((sentence) => {
    const item = sentenceTemplate.content.cloneNode(true);

    item.querySelector(".sentence-english").textContent = sentence.english;
    item.querySelector(".sentence-indonesian").textContent = sentence.indonesian;
    item.querySelector(".sentence-grammar").textContent = sentence.grammar || "";

    const vocabList = item.querySelector(".sentence-vocabulary");
    (sentence.vocabulary || []).forEach((vocab) => {
      const li = document.createElement("li");
      li.textContent = vocab.term + " — " + vocab.meaning;
      vocabList.appendChild(li);
    });

    sentenceList.appendChild(item);
  });

  return true;
}

// Memperbarui badge status dan teks tombol selesai.
function updateStatusUI() {
  const status = getStatus(currentLessonId);
  setStatusBadge(detailStatus, status);
  completeButton.textContent = status === "completed" ? "Undo Completed" : "Mark as Completed";
}

/* ---------- 9. Flashcards ---------- */
let cards = [];
let cardIndex = 0;

// Semua vocabulary dalam satu lesson dijadikan kartu (tanpa duplikat).
function buildCards(lesson) {
  const seen = new Set();
  const result = [];

  (lesson.sentences || []).forEach((sentence) => {
    (sentence.vocabulary || []).forEach((vocab) => {
      if (!vocab.term) return;
      const key = vocab.term.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);

      result.push({
        front: vocab.term,
        back: vocab.meaning,
        example: vocab.example || sentence.english // kalau tidak ada contoh, pakai kalimat lesson
      });
    });
  });

  return result;
}

function renderFlashcards(lessonId) {
  const lesson = findLesson(lessonId) || findLesson(progress.lastLessonId) || allLessons[0];
  cards = lesson ? buildCards(lesson) : [];
  cardIndex = 0;
  showCard();
}

function showCard() {
  const hasCards = cards.length > 0;
  flashcardsEmpty.hidden = hasCards;
  flashcard.hidden = !hasCards;
  flashcardNav.hidden = !hasCards;
  if (!hasCards) return;

  const card = cards[cardIndex];
  flashcardFront.textContent = card.front;
  flashcardBack.textContent = card.back;
  flashcardExample.textContent = card.example;
  flashcard.classList.remove("is-flipped"); // setiap kartu baru mulai dari sisi depan
  cardCounter.textContent = (cardIndex + 1) + " / " + cards.length;
}

/* ---------- 10. Event listener ---------- */
window.addEventListener("hashchange", handleRoute);

continueButton.addEventListener("click", () => {
  const lesson = getContinueLesson();
  if (lesson) location.hash = lessonHash(lesson.id);
});

backButton.addEventListener("click", () => {
  location.hash = "#lessons";
});

startFlashcardsButton.addEventListener("click", () => {
  location.hash = "#flashcards/" + encodeURIComponent(currentLessonId);
});

completeButton.addEventListener("click", () => {
  const isCompleted = getStatus(currentLessonId) === "completed";
  setStatus(currentLessonId, isCompleted ? "in-progress" : "completed");
  updateStatusUI();
});

flashcard.addEventListener("click", () => {
  flashcard.classList.toggle("is-flipped");
});

// Previous/Next berputar: dari kartu terakhir lanjut ke kartu pertama.
prevCardButton.addEventListener("click", () => {
  cardIndex = (cardIndex - 1 + cards.length) % cards.length;
  showCard();
});

nextCardButton.addEventListener("click", () => {
  cardIndex = (cardIndex + 1) % cards.length;
  showCard();
});

/* ---------- 11. Mulai ---------- */
handleRoute();
