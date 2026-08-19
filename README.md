# Roam — Travel Planner

**Plan the trip. Keep the adventure.**

Roam is a concept travel-planning product built for the Acdyon Technologies frontend hiring challenge (Track 2 — The Premium Home Page). It's a marketing/product homepage that also demonstrates a realistic, interactive itinerary-planning interface.

## Overview

Roam turns a destination and a few preferences into a flexible day-by-day itinerary. Instead of switching between maps, blogs, notes, and spreadsheets, the idea is to bring planning into one focused workspace — one that still leaves room for changing your mind once you're actually there.

This repository is the frontend only. There is no backend, authentication, or real map/booking integration — trip data is local, static, and clearly demo content (Kyoto, Lisbon, New York).

## Design concept

- **Brand feel:** calm, editorial, warm — closer to a travel magazine than an "AI assistant" product. Typography (Fraunces for display, Inter for UI) and a warm cream/terracotta/olive palette carry most of the personality, rather than illustration-heavy decoration.
- **No stock photography:** the hero and destination visuals are original SVG/CSS illustrations (a dusk skyline with a torii silhouette, a bamboo-grove abstraction) instead of external image URLs, so the site never depends on a third-party image host to look finished or to deploy reliably.
- **Product-first:** the "Product Showcase" and "Interactive Itinerary" sections are built as an actual UI — a trip sidebar, tabbed dashboard, timeline, and a stylized SVG map — not decorative marketing cards.
- **Restraint:** animation is used for entrance, scroll reveal, and state transitions only. Nothing loops, floats, or auto-plays.

## Features

- Hero with an original illustrated visual and an overlaid itinerary preview card.
- A realistic product dashboard (trip sidebar, Overview / Itinerary / Map tabs, stylized SVG map with a route line and pins).
- A fully interactive 4-day itinerary switcher (Kyoto) — selecting a day updates the timeline, the map route/pins, the day title, and walking-distance/pace info. Selecting a stop highlights it on the map.
- Editorial destination-experience section with trip metadata and a mini day-by-day preview strip.
- Three feature rows, each with its own small interactive-looking UI mockup instead of an icon + paragraph.
- Complete light/dark theme, toggled from the navbar and persisted to `localStorage`, with an inline pre-hydration script to avoid a flash of the wrong theme.
- Responsive from 390px to 1440px+: mobile hamburger nav with an animated panel, stacked dashboard/map on small screens, horizontally scrollable day tabs.
- Accessibility basics: semantic landmarks/headings, labeled icon-only buttons, visible focus states, `role="tablist"`/`aria-selected` on the day switcher, alt text on illustrative SVGs, and `prefers-reduced-motion` support.

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (CSS-first config via `@theme`, custom `dark` variant driven by a `.dark` class)
- Framer Motion (entrance animations, scroll reveals, tab transitions)
- Lucide React (icons)

No other runtime dependencies.

## Project structure

```
src/
  components/       Reusable UI: Navbar, Button, ThemeToggle, Itinerary, MapPreview, ProductDashboard
  sections/         Page sections: Hero, ProductShowcase, HowItWorks, InteractiveItinerary,
                     DestinationSection, Features, Philosophy, FinalCTA, Footer
  data/             Static demo data: itinerary.ts (4-day Kyoto plan), destinations.ts (trip list)
  context/          ThemeContext (light/dark state + localStorage persistence)
  App.tsx           Composes all sections
  main.tsx          Entry point
  index.css         Tailwind import, design tokens (@theme), base styles
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Starts the Vite dev server (defaults to `http://localhost:5173`).

## Production build

```bash
npm run build
```

Type-checks with `tsc -b` and builds with Vite into `dist/`. Preview the build locally with:

```bash
npm run preview
```

## Deployment

The project is a static Vite build and deploys to Vercel with zero configuration:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

## AI usage

This project was built with Claude Code. See [DECISIONS.md](./DECISIONS.md) for specifics on where AI was used and what was verified.
