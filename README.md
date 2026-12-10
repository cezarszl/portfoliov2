# Cezary Szal Portfolio

A bilingual (English and German) portfolio built with Next.js 16.5.1, React 19.3.1, TypeScript, Tailwind CSS 3, Framer Motion, Swiper, and tsParticles. The site uses the App Router and Turbopack. It keeps English at unprefixed URLs and German under `/de`.

## Requirements and commands

- Node.js 20.9 or newer (verified with Node 22.14.0) and npm.
- `npm ci` installs the locked dependency tree.
- `npm run dev` starts the development server at `http://localhost:3000`.
- `npm run lint` runs ESLint.
- `npm run type-check` generates Next.js route types, then checks TypeScript.
- `npm run build` makes the production build; `npm run start -- -p 3107` serves it locally.
- `npm audit` checks registry advisories.

## Search metadata and deployment origin

The verified production origin is `https://portfolio-six-rosy-28.vercel.app`. `SITE_URL` may override it for a future confirmed domain; it must be an HTTPS origin without a path, query, or fragment. The configured origin supplies absolute canonical links, hreflang links, social image URLs, JSON-LD URLs, and sitemap entries. Verify `/sitemap.xml` and `/robots.txt` after deployment before submitting the sitemap to search engines.

English canonical URLs are unprefixed; German canonical URLs begin with `/de`. The unchanged English `/impressum` route serves German legal text, so its metadata points to `/de/impressum` as canonical and only the German legal route appears in the sitemap. Translating the legal text requires separate content and legal review.

Run lint, type-check, and build separately: Next.js 16 does not run ESLint during `next build`.

## Project structure

- `app/[locale]/layout.tsx` validates the locale, initializes translations, and sets the HTML language.
- `app/[locale]/page.tsx`, `about/`, `contact/`, `projects/`, and `skills/` are route-level Server Components. Project detail and case-study pages validate their route parameters on the server.
- `app/[locale]/components/ProjectsSection.tsx` and `SkillsSection.tsx` render reusable section content for their routes and the home page.
- `app/[locale]/components/PageShell.tsx` is the small client boundary that preserves mobile-menu spacing. Interactive cards, carousels, particles, text animation, image zoom, language controls, and navigation remain client components or client library boundaries.
- `app/[locale]/lib/projects-data.ts` holds typed project content and locale-specific description selection. `locales/` holds the existing translation JSON files.
- FitJournal AI is the first displayed project with stable ID 8; existing IDs 1–7 and URLs are unchanged. Edit its bilingual summary, metadata, detail sections, and links in `projects-data.ts`. Empty demo or source links are intentionally hidden. Its SVG is an explicitly illustrative graphic; see `docs/PORTFOLIO_CONTENT_TODO.md` for owner decisions and unavailable links.
- `proxy.ts` uses `next-i18n-router` to preserve the existing English and German URL scheme.
- `public/` contains the images and skill icons. Fonts are bundled locally under `app/[locale]/lib/font-files/`.

The translation provider supplies client widgets; Server Components use `initTranslations` to render their own text. Server-rendered children can pass through the client provider and navigation-state boundary without entering the client module graph.

## Browser regression checks

Install Google Chrome or Chromium and set `CHROME_PATH` if it is not at `/usr/bin/google-chrome`. Build and start the production server in one terminal, then run `npm run test:browser` in another. Set `PORTFOLIO_BASE_URL` when the server is not at `http://127.0.0.1:3107`.

The suite checks 30 routes at 320, 375, 400, 768, 1024, and 1440 pixels (180 combinations), plus navigation, locale switching, project-card keyboard behavior, image zoom, animations, reduced motion, missing demo links, invalid-route 404s, contact-form rendering, console errors, and failed local requests. It does **not** submit the contact form.

With `SITE_URL` set to the same origin used at build time, `npm run test:seo` checks route titles and descriptions, canonicals, language alternates, social tags, primary headings, JSON-LD, the sitemap, robots, and invalid-route indexing behavior against the running production server.

For visual snapshots and initial JavaScript transfer measurements, run `npm run capture:screenshots -- /tmp/portfolio-capture` while the production server is running. It uses fixed viewports, device scale factor 1, loaded fonts, and reduced motion. The output directory contains eight screenshots, including FitJournal mobile and desktop details, and `metrics.json`. The transfer figures count Chrome's encoded bytes for initial local `/_next/static/` script responses; they are route-specific measurements, not total application bundle size.

For Lighthouse lab audits, use **Node.js 22.19+** and run `npm run audit:performance -- /tmp/portfolio-performance` against the same production server. The script runs three mobile or desktop samples for each configured English/German Home and Projects case, saves each Lighthouse JSON report, and writes median metrics to `summary.json`. `LIGHTHOUSE_RUNS` changes the sample count; `PERF_CASES=projects-en-mobile` selects a configured case for a focused check. Keep Chrome, network conditions, and server image-cache state comparable when comparing results. Lighthouse's simulated lab scores and TBT are not real-user Core Web Vitals data; this project has no field INP dataset.

## Architectural decisions and limitations

- The mobile menu remains shared state because opening it shifts page content. Static page content is passed as server-rendered children through a small client `PageShell`.
- The contact service's client script loads only on the contact route. Google Analytics and Web3Forms remain external services; browser checks do not verify delivery.
- `experimental.optimisticRouting` remains disabled in `next.config.mjs`. With it enabled, Next.js 16.5.1 produced RSC prefetch 404s for the default-locale rewrite. Remove the workaround only after an upstream fix and a clean browser regression run.
- ESLint 9 remains pinned. The `eslint-plugin-react` version included with `eslint-config-next` does not declare ESLint 10 peer compatibility.
- Tailwind CSS remains on version 3. Typography, colors, layout, images, content, and animation behavior are intentionally preserved.
- Project-card images use responsive `next/image` variants. The first card is preloaded only on the dedicated Projects page, where it is the observed LCP element; cards farther down the page load lazily. The locally bundled variable fonts are served as WOFF2 with their original licenses retained.
