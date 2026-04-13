# Performance Runbook

This project targets perceived speed first while preserving brand presentation.

## Budgets (Mobile, 4G, Mid-tier Device)

- LCP: <= 2.5s
- INP: <= 200ms
- CLS: <= 0.10
- Home page JS transferred: keep as low as practical and avoid regressions release-to-release

## Baseline and Regression Workflow

1. Run production mode only:
   - `npm run build`
   - `npm run start`
2. Test pages:
   - `/`
   - `/shop`
   - `/shop/[slug]`
   - `/events`
3. Measure with Lighthouse (mobile + desktop), then compare:
   - LCP, INP, CLS
   - Total bytes and image weight

## Current Delivery Rules

- Use deterministic image URLs (`images.unsplash.com/photo-...`) only.
- Never use query-randomized `source.unsplash.com` image URLs in production content.
- Use explicit `sizes` on all `next/image` instances.
- Keep only one above-the-fold `priority` image per page.
- Use motion sparingly and respect reduced motion settings.

## Approved Image Aspect Targets

- Hero: 2200x1400
- Product cards: 1200x1400
- Product detail media: 1400x1400
- Event and journal cards: 1800x1200
- Community gallery: 1400x1800

## Real-World Validation Checklist

- Verify first meaningful content appears quickly on throttled mobile.
- Verify no major layout shift while images load.
- Verify slow image host responses still leave usable UI and readable text.
- Verify navigation and primary CTA are interactive quickly on home and shop pages.

## Monitoring Loop

For each release:

1. Record Lighthouse numbers for the four key pages.
2. Compare against previous release.
3. If LCP/INP/CLS regress materially, block release and identify culprit (image payload, JS payload, or animation work).
