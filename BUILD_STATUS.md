# CyberAcademy · tutorial edition

Updated 20 December 2026. Open [Chapter 1](http://localhost:5173/) or [the course outline](http://localhost:5173/course). Restart from this folder with `npm.cmd run dev`. The [local guide](docs/LOCAL_RUN.md) covers reading offline and checking an edited copy.

## Current project

The app opens directly into the reader. It has no accounts, database, saved answers, progress tracking or credential setup. The dashboard, sync code, SQL, unused assessment files, test fixtures and obsolete setup guides have been removed. Original course inputs and personal browser data were preserved.

The entry point is `src/tutorial.tsx`. Chapter navigation and recommendations are in `src/book.ts`. The topic files in `content/notes`, `content/modules` and `content/cases` supply explanations and worked examples. The illustrated figures use local SVG components in `src/Figures.tsx` and topic data in `content/figures.json`. All are included in the offline build. The resource lists are `content/lectures.json`, `content/videos.json` and `content/readings.json`. Run `npm.cmd run validate` to regenerate [the coverage report](content/coverage.json).

## Coverage

The seven modules include 42 chapters, 180 topics, 180 captioned diagrams, 634 term explanations, 30 comparison tables and 366 examples. There are 70 reading links plus statutory references. The 290 video recommendations point to 188 distinct videos. Of the 180 topics, 147 have a direct lecture match and 33 use labelled background lectures.

## Local checks

The production build, TypeScript, lint and 15 tutorial unit tests passed. All nine browser tests passed on both local development and preview servers, including checks for every diagram, offline viewing, zoom and keyboard focus. The suite checks the course at phone and desktop sizes, links, navigation, search, offline reading, storage behaviour, loading errors and all 290 video button destinations. Video requests were intercepted locally. Live playback and regional availability remain unverified.

The local server uses the installed dependencies in `node_modules` and serves the offline copy from `dist`. Rebuild after content changes with `npm.cmd run build`. The offline cache includes 40 static files. External readings and videos need internet access.
