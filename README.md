# English Learning Hub

A lightweight, browser-based English learning app built as a personal project to practise English through lessons, sentence examples, vocabulary, grammar notes, and flashcards.

<p align="center">
  <a href="https://edelweissnf.github.io/english-learning-hub/"><strong>▶ Live Demo</strong></a>
  ·
  <a href="https://github.com/edelweissnf/english-learning-hub">Source Code</a>
</p>

![HTML](https://img.shields.io/badge/HTML5-markup-orange?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-styling-blue?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Deployed%20with-GitHub%20Pages-222222?logo=githubpages&logoColor=white)

## Overview

English Learning Hub is a small learning application designed to make English practice more structured and practical. Lessons are stored separately from the interface, so learning content can be updated without rewriting the page layout.

The project is currently a work in progress. The repository includes a starter lesson that demonstrates how lesson content, vocabulary, grammar explanations, and flashcards are connected.

## Features

- **Dashboard** — view the total number of lessons, completed lessons, and overall completion progress.
- **Lesson list** — browse available lessons and check their learning status.
- **Lesson detail** — study example sentences, Indonesian translations, vocabulary, expressions, and grammar notes.
- **Flashcards** — review vocabulary, flip cards to reveal meanings and examples, and move between cards.
- **Learning progress** — mark a lesson as completed and keep progress in the browser with `localStorage`.
- **Responsive layout** — mobile-first styling with layouts that adapt to wider screens.

## How It Works

The app uses plain HTML, CSS, and JavaScript. Lesson content is defined in `data.js`, while `script.js` reads that data and renders the relevant sections.

```mermaid
flowchart TD
    A["data.js<br/>Lesson content"] --> B["script.js<br/>App logic"]
    C["index.html<br/>Page structure"] --> B
    D["style.css<br/>Visual styling"] --> C
    B --> E["Dashboard"]
    B --> F["Lesson details"]
    B --> G["Flashcards"]
    B --> H["Progress in localStorage"]
```

## Project Structure

```text
english-learning-hub/
├── index.html   # App structure and page templates
├── style.css    # Responsive styling
├── script.js    # Navigation, rendering, flashcards, and progress logic
├── data.js      # Lesson content and vocabulary data
└── README.md    # Project documentation
```

## Adding a Lesson

Open `data.js` and add another lesson object inside the `lessons` array. Each lesson should have a unique `id`.

A lesson follows this general structure:

```javascript
{
  id: "daily-routine",
  title: "Daily Routine",
  description: "Talk about everyday activities.",
  notes: "A short learning note.",
  sentences: [
    {
      english: "I usually wake up early.",
      indonesian: "Aku biasanya bangun pagi.",
      vocabulary: [
        {
          term: "usually",
          meaning: "biasanya",
          example: "I usually study in the evening."
        }
      ],
      grammar: "Use the simple present for habits and routines."
    }
  ]
}
```

Vocabulary entries are also used to generate flashcards for that lesson.

<details>
  <summary>Run the project locally</summary>

  1. Clone or download this repository.
  2. Open `index.html` in a modern browser.
  3. Keep `index.html`, `style.css`, `script.js`, and `data.js` in the same directory.

  No framework, package installation, or build step is required.
</details>

## How This Was Built

This is an AI-assisted learning and development project.

- **Project direction:** the project owner defines the learning goals, decides which features belong in the app, and reviews the proposed structure and changes.
- **AI assistance:** AI tools are used as collaborators for brainstorming, planning, explaining code, generating implementation drafts, and troubleshooting.
- **Review and testing:** changes are reviewed and tested in the browser before being published through GitHub Pages.

AI assistance is part of the workflow, but the project decisions, testing, and deployment are handled by the project owner.

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage
- GitHub Pages

## Current Status

The core app structure and starter interactions are in place. Lesson content and the learning experience will continue to improve as the project develops.

## Future Improvements

- Add more structured lessons and vocabulary.
- Expand grammar explanations and sentence practice.
- Improve progress tracking and review features.
- Refine accessibility and the mobile learning experience.

---

Made as a personal project by [EdelweissNF](https://github.com/edelweissnf).
