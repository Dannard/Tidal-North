# Tidal North

Tidal North is a modern surf lifestyle website built to present a complete brand experience across product discovery, event promotion, and editorial storytelling.

## What This Project Includes

- Brand-led homepage with full-bleed hero, featured products, events, gallery, and newsletter CTA
- Product browsing and filtering experience
- Product detail pages with cart interactions
- Events listing and event detail pages with registration links
- Journal index and MDX-powered article pages
- Consistent metadata and social sharing tags across routes

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (targeted UI motion)
- MDX content rendering

## Project Structure

- `src/app`: route handlers, pages, layout, and API endpoints
- `src/components`: UI sections and interactive components
- `src/data`: typed content models for products/events/gallery
- `content/journal`: MDX journal content
- `docs/performance.md`: performance budgets and validation workflow

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Performance Workflow

Use the runbook at [`docs/performance.md`](docs/performance.md) for:

- budget targets (LCP/INP/CLS)
- baseline and regression checks
- asset and image delivery standards
