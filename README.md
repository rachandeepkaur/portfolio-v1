<div align="center">
  <img src="public/logo.svg" alt="Logo" width="100" />
  <h1>Rachandeep's Portfolio</h1>
    <p>A personal portfolio built with React — fast, interactive, and designed with care.</p>
    
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages" />
</div>

## Screens

<div align="center">
  <img src="public/screenshot-mobile.png" alt="Projects section, mobile viewport" height="300" />
  &nbsp;&nbsp;
   <img src="public/screenshot-desktop.png" alt="Experience section, desktop viewport" height="400" />
    &nbsp;&nbsp;
    <br></br>
  <img src="public/screenshot-tablet.png" alt="Articles section, tablet viewport" height="300" />
 
 
</div>



## What This Is

This repository contains the full source code for a personal portfolio site. It's a React application built to be fast, polished, and interactive — showcasing work experience, projects, writing, and achievements. The portfolio includes several custom-built interactive features rather than relying on templates or component libraries for layout.

## Sections


| Section          | Description                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| **Home**          | Intro with physics-based 3D lanyard card and scrolling tech stack ticker |
| **Experience**    | Accordion-style work history across companies                           |
| **Projects**      | Text-forward project showcase with load-more                            |
| **Articles**      | 3D book-flip page-turn animation for browsing writing                    |
| **Achievements**  | Education and leadership timelines plus an awards accordion              |


## Notable Features

**AI Portfolio Concierge** — a chatbot widget built with a local knowledge base (`src/utils/rachandeepBrain.js`). All answers are computed in-browser via pattern matching against `src/data/rachandeepKnowledgeBase.js` — no external API calls. The widget is draggable and snaps to any corner of the viewport on release.

**3D Lanyard** — a physics-simulated hanging ID card on the home page, built with Three.js and React Three Fiber. The card swings and responds to cursor movement.

**Book-flip Articles** — the articles section uses raw CSS 3D transforms (`rotateY`) with pointer-event-based drag tracking to simulate realistic page-turning, pivoting from the correct edge depending on direction.

**Light / Dark Mode** — system-aware with a manual toggle in the navbar. All sections and components adapt fully.

## Tech Stack


| Layer      | Tech                                        |
| ---------- | ------------------------------------------- |
| Framework  | React 18 + Vite                             |
| Styling    | Tailwind CSS                                |
| Animation  | Framer Motion, GSAP                         |
| 3D         | Three.js, React Three Fiber, Rapier physics |
| Deployment | GitHub Pages                                |


## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

## Repo Structure

```
src/
├── components/        # Reusable UI — Navbar, Lanyard, ChatbotWidget, ScrollFloat, etc.
├── pages/             # Section-level components — Home, Experience, Projects, Articles, Leadership
├── data/
│   ├── rachandeepProfile.js       # Profile info, hero copy, tech stack, education
│   ├── rachandeepExperience.js    # Work history entries
│   ├── rachandeepProjects.js      # Project entries
│   ├── rachandeepAchievements.js  # Leadership roles and awards/events
│   ├── rachandeepArticles.js      # Article entries for the flipbook
│   └── rachandeepKnowledgeBase.js # All Q&A entries the chatbot can answer
├── utils/
│   └── rachandeepBrain.js         # Pattern matching logic for the chatbot
├── assets/            # Project frame images, icons
public/
├── logo.svg
├── screenshot-mobile.png
├── screenshot-desktop.png
└── screenshot-tablet.png
```

## Updating the Chatbot

The chatbot's knowledge lives entirely in `src/data/rachandeepKnowledgeBase.js`. Each entry has a category, tags, question patterns, and a structured answer. To add or update what the bot knows, edit or add entries in that file — no backend or API changes needed.
