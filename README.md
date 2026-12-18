# Learning Roadmap Tracker

A lightweight, single-user learning tracker. React + Vite + TypeScript, Lucide icons, Recharts (lazy-loaded).
No backend, no login: everything is saved automatically to your browser's LocalStorage.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## What's inside

- A 365-day, 12-phase roadmap with 52 weeks, scheduled across Data Analytics, Excel/Power BI, mathematics,
  machine learning, deep learning, computer vision, NLP, generative AI, agentic AI, development, projects,
  revision and the final assessment. DSA and English are spread across the year as daily side-tracks.
- Dashboard, My Subjects (+ subject detail with reorder/search/filter), Learning Roadmap (day/week view, your own daily tasks),
  Daily Tracker (schedule + study logs), Tools & Technologies (linked to topics), Progress Analytics, Settings.
- Settings: roadmap start date (Day 1), dark mode, JSON export / import, reset to sample data, delete all data.

## Structure

```
src/
  components/  reusable UI, forms, charts (charts/ are lazy-loaded)
  pages/       one file per sidebar page
  services/    storage.ts: all LocalStorage logic, validation, JSON backup
  hooks/       store (state + CRUD + autosave), router, topic editor
  types/       TypeScript interfaces
  data/        seedBank.ts (topics from PDF), toolCatalog.ts, schedule.ts, seed.ts
  utils/       dates, stats/progress calculations, text helpers
```

## Notes

- Progress = completed topics / total topics (per subject and overall). Subject status is derived from it.
- Data is saved ~250 ms after a change, and flushed when the tab is hidden or closed.
- Corrupt or invalid stored data never crashes the app: bad records are dropped, and unreadable data is kept as a backup key.
- LocalStorage is per browser and per origin: use Export JSON regularly, and to move data between browsers or machines.
