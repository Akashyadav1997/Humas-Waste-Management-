# Humus Waste & Energy Management

Phase-one homepage built from `Website final.docx` and the supplied `humus_homepage_mockup.png` visual reference. Next.js App Router, TypeScript, Tailwind CSS, Manrope, Inter, and Lucide icons. Only the homepage is implemented; navigation points to actual page sections.

## Run locally

Use Node 22 (the project includes `.nvmrc`). Your machine's default Node 18 is too old for this Next.js version.

```sh
nvm use
npm ci
npm run dev
```

Open http://127.0.0.1:3000. For a production preview, run `npm run build` followed by `npm run start`. Google Fonts are downloaded at build time by `next/font/google` and served locally at runtime.

```sh
npm run typecheck
npm run lint
npm run build
```

## Edit the website

| File | Purpose |
| --- | --- |
| `content/site.ts` | Main copy, navigation labels, project facts, metadata, image path, disclaimers, and contact note. |
| `app/globals.css` | Tailwind theme colors, typography, spacing, and responsive layouts. |
| `app/page.tsx` | Homepage section order. |
| `app/layout.tsx` | Google Fonts, document language, metadata, skip link, and preview indexing policy. |
| `components/` | SiteHeader, Hero, ProjectFacts, MissionPillars, ProcessFlow, ProjectHighlight, PartnerCTA, SiteFooter, and shared Brand. |
| `public/images/biomethane-concept.png` | Generated conceptual facility illustration used in Hero and ProjectHighlight. |
| `public/images/biomethane-concept.prompt.txt` | Exact generation prompt and asset provenance. |
| `app/icon.svg` | Temporary favicon using the same Lucide arrow as the placeholder identity. |
| `qa/` | Desktop, tablet, mobile, and menu screenshots; browser checks and comparison evidence. |
| `design-qa.md` | Visual comparison findings and verification status. |

Interactive components include the navigation, homepage lens switcher, contact flow, and Living Cycle experience. Raster artwork uses `next/image`, responsive image sizes, reserved layout space, and hero preloading. The diagram branches at digestion into two separately labeled recovery paths. Reduced-motion preferences are respected.

## The Living Cycle

`/waste-cycle` preserves the shared header, footer, brand tokens and font families. The six-stage content lives in `components/waste-cycle/stages.ts`; page-specific styles are isolated in `app/waste-cycle/waste-cycle.css`.

- Desktop viewports wider than 768px and at least 650px high use a CSS sticky viewport with GSAP ScrollTrigger. Each chapter receives 120vh of native scrolling. Mask reveals, image zoom, parallax and overlapping transitions reverse when scrolling upward. The viewport releases into the circular closure.
- Smaller screens, short desktop windows, reduced-motion preferences and the initial server render use natural vertical chapters. ScrollTrigger contexts, listeners and observers are cleaned up on unmount or media-query changes.
- Ecosystem hotspots and the progress rail link to real chapter anchors, including direct URLs such as `/waste-cycle#organic-compost`.
- Segregation is a clearly labelled preset demonstration, not a live AI service. Green/blue/red are proposed categories subject to local requirements. No segregation game was present to link to.
- Reports are no longer a cycle stage or dashboard. Stage two contains the line “AI / Segregation Education / App reports”. Each of the six stages has a three-image visual explanation with a keyboard-accessible enlarged view; the detailed digestion and digestate-treatment illustrations are explicitly conceptual.
- Local WebP images, licensing, replacement briefs and the exact built-in Image Gen prompt are in `public/images/waste-cycle/asset-manifest.json` and `ecosystem-overview.prompt.txt`. Licensed stock is illustrative; the kitchen and sorting images are documented placeholders for future Indian/company-specific photography. The farmer photograph is from Amaravati, India; the credited reference biogas facility is in Germany.

Run `node scripts/verify-waste-cycle.mjs` with Node 22+, isolated Chrome on debugging port 9227, and the app running on port 3000. Override the app origin with `CYCLE_QA_URL`. This checks responsive widths, image loading, all six chapter links, reverse navigation, keyboard classification, enlarged image navigation, Escape/focus restoration, mobile navigation, reduced motion and a direct chapter URL. Evidence is saved as `qa/waste-cycle-*`.

If Turbopack cannot create a worker port in a restricted environment, `npm run build -- --webpack` verifies the same production application using Next.js’s supported alternative builder. Build-time access to the existing Google Fonts endpoints is still needed.

## Content and image decisions

- The facility remains explicitly **proposed**, with feasibility and approvals outstanding.
- 3 TPD, 4 acres, and a 15 km collection radius are proposal figures, not operational results.
- No IGL logo, confirmed partnership, pipeline connection, carbon saving, testimonial, or certification is claimed.
- The facility artwork was made with built-in Image Gen and is visibly labeled as a concept, not a site photograph. It is not engineering documentation or an accurate site layout.
- The user's three photographs were visible in chat, but source image files were not available in the attachment directory or among matching local Downloads images. They are not recreated or represented as generated substitutes. The seedling-in-hands photograph would be a strong candidate for a later soil/farming section once its original file is available.
- Official email and phone are pending. The partnership CTA leads to that clearly labeled contact area. There is no form or fabricated submission confirmation.

## Before public launch

Confirm the official company name/logo, email/phone, project status, approval of each numeric claim, and the illustration/photo choices. Replace the temporary identity when brand assets are supplied. Review and remove the preview `noindex` metadata in `app/layout.tsx` when ready for search indexing. No site has been published, no messages have been sent, and no backend has been configured.

About, Project, Process, Partners, and Contact routes are intentionally deferred until homepage approval.

## Browser verification

`scripts/verify-browser.mjs` uses Chrome's DevTools protocol without a browser automation dependency. Run a separate headless Chrome profile exposing debugging port 9227, start the production preview on port 3000, and execute it with Node 22+. It captures the 1440, 768, 390, and 320 px layouts and checks horizontal overflow, image loading, anchor targets, heading count, reduced motion, menu keyboard activation/Escape/focus, CTA destinations, and browser errors. It does not modify your normal Chrome profile.

Reference setup documentation: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation) and [Tailwind with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs).
