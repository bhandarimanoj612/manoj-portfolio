# Manoj Bhandari — Papercraft Portfolio

An interactive, scroll-driven portfolio built with React, Three.js and React Three Fiber. The experience combines a hand-built paper-cut forest, a travelling Nepali character, animated story chapters and a project gallery.

## Features

- Interactive 3D forest, winding trail, clouds and paper-cut scenery.
- Nepali traveller wearing traditional Daura Suruwal and topi, with a sheathed khukuri.
- Scroll-linked scene movement, pointer parallax and draggable world interaction.
- Animated introduction, about, skills, projects and contact chapters.
- Horizontal project gallery with navigation controls.
- Responsive layouts for desktop, tablet and mobile.
- Loading curtain that waits for fonts and the first 3D frames, then lifts to reveal the hero.
- Masked headline reveals, magnetic buttons and pointer-tilting project cards with a light glare.
- Chapter dot navigation synced to the scroll, with click-to-jump.
- Ambient 3D life: swaying trees, drifting clouds, falling paper leaves, fireflies and depth fog.
- Reduced-motion support in both CSS and the 3D scene.

## Stack

- React 18 + Vite
- Three.js + React Three Fiber + Drei
- Framer Motion
- CSS

## Run locally

```bash
yarn install
yarn dev
```

Create a production build:

```bash
yarn build
```

## Project structure

- `src/App.jsx` — application shell, 3D canvas and navigation.
- `src/components/PaperWorld.jsx` — interactive 3D landscape and traveller.
- `src/components/PaperStory.jsx` — scroll-driven story and project gallery.
- `src/components/Loader.jsx`, `ChapterNav.jsx`, `Magnetic.jsx` — loading curtain, chapter dots, magnetic hover.
- `src/lib/` — scroll bridge store, motion helpers.
- `src/data/portfolio.js` — skills and featured project content.
- `src/index.css` — portfolio styling and responsive layouts.
- `public/images/` — project cover artwork.
# manoj-portfolio
