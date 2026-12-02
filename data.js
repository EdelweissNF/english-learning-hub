/* ==========================================================
   data/lessons.js
   Semua isi lesson ada di file ini, terpisah dari tampilan.

   Cara menambah lesson baru: salin satu blok { ... } di dalam
   array "lessons" di bawah, lalu ganti isinya. Pastikan "id"
   unik dan tidak mengandung spasi (contoh: "daily-routine").

   CATATAN: lesson di bawah ini hanya CONTOH (2 kalimat) supaya
   fitur bisa diuji. Starter lesson 10 kalimat dibuat di Phase 4.
   ========================================================== */

const lessons = [
  {
    id: "starter-lesson",
    title: "Starter Lesson (contoh)",
    description: "Contoh lesson untuk menguji dashboard, detail lesson, dan flashcards.",
    notes: "Perhatikan bahwa expressions seperti 'figure out' dan 'make sense' dipelajari dari konteks kalimat, bukan dihafal per kata.",
    sentences: [
      {
        english: "I can't figure out how this app works.",
        indonesian: "Aku tidak bisa memahami cara kerja aplikasi ini.",
        vocabulary: [
          {
            term: "figure out",
            meaning: "mencari tahu / memahami",
            example: "Let's figure out the problem together."
          }
        ],
        grammar: "'Can't' + kata kerja dasar menyatakan ketidakmampuan. Pada 'how this app works', urutan katanya tetap seperti kalimat biasa (this app works), bukan seperti pertanyaan."
      },
      {
        english: "That makes sense to me.",
        indonesian: "Itu masuk akal buatku.",
        vocabulary: [
          {
            term: "make sense",
            meaning: "masuk akal",
            example: "Your explanation makes sense."
          }
        ],
        grammar: "Subjek 'that' adalah orang ketiga tunggal, jadi kata kerja pada simple present memakai -s: makes."
      }
    ]
  }
];
