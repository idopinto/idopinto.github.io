# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Ido Pinto's personal site (idopinto.com), built with Astro and Tailwind CSS v4. The look is minimal: one narrow column, one sans-serif font, a cream light theme and a near-black dark theme.

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

No linting or testing framework is configured. Pushing to `master` deploys to GitHub Pages.

## Architecture

- **`src/config.ts`**: all text and links. Edit this to add a project or a paper.
- **`src/pages/`**: `index` (about and selected work), `research/` (list plus one page per item), `portfolio`, `cv/`.
- **`src/layouts/Layout.astro`**: head, menu, footer and the theme script.
- **`src/components/`**: shared pieces.
- **`src/utils/cv.ts`**: draws the CV page from the PDF at build time.

## Common changes

- **Add a portfolio project**: add an entry to `portfolio`. `status` and `links` are optional. While the list is empty, the page says "Coming soon".
- **Add research**: add an entry to `research`. With `publication` it is listed as a paper, without it as a technical report. With `tagline` it also shows on the home page. Its page is created from `slug`.
- **Update the CV**: replace `public/ido_pinto_cv.pdf`. The CV page follows on the next build.
- **Links to files in `public/`** start with `/`.

## Conventions

- Use Tailwind utilities with the color tokens `bg`, `ink`, `muted` and `line` from `src/styles/global.css`, so dark mode works.
- Use Tabler Icons for new icons.
- Wrap internal paths in `withBase()`.
