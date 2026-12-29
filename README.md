# Zubair Ahmad — AI Full Stack Developer

A portfolio built with Next.js App Router, TypeScript, Tailwind CSS and a small GSAP hero intro. The page positions Zubair Ahmad as an AI full stack developer (React, Next.js, Node.js, TypeScript, LLM integrations), matching the CV.

## Development

```sh
pnpm install
pnpm dev
```

## Validation and production

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

Webpack is selected because this environment blocks Turbopack's internal worker port. Routes are prerendered and screenshots use `next/image`. Set `NEXT_PUBLIC_SITE_URL` (or `VERCEL_PROJECT_PRODUCTION_URL`) to the final public origin so canonical and social preview URLs use the right domain.

## Structure

- `src/app`: homepage, metadata, Person structured data, Open Graph image, sitemap and robots.
- `src/data/projects.ts`: projects, skills groups, working approach, experience entries and metrics.
- `src/lib/site.ts`: positioning copy plus email, phone, LinkedIn, GitHub and CV paths.
- `src/components/hero`: headline, primary CTAs, profile links and the Stache Cups customizer capture.
- `src/components/projects/SelectedWork.tsx`: the five selected projects.
- `src/components/sections`: metrics rail, skills, approach, experience, about and contact.
- `public/projects`: real project screenshots; `public/Zubair-Ahmad-Full-Stack-AI-Engineer-CV.pdf` is the owner-supplied CV.

## Content accuracy

Project claims are limited to what the CV and existing site content support:

- **Engrave Me Now** — Next.js, Supabase/PostgreSQL with row-level security, Stripe and PayPal, and a customer-facing AI chatbot.
- **ZUBZEN Store** — Node.js/Express/MongoDB implementation. The only public link is the deployed React storefront; the API code is not public.
- **Well Mode** — Firebase Authentication and Firestore, RevenueCat for subscriptions, 224+ automated tests.
- **LineSkip** — labelled as a frontend dashboard consuming REST APIs, because the backend is not part of this repository.
- **Stache Cups customizer** — real-time 2D/3D customizer built at IKONIC. `stachecups.com/customizer` returned 404 when checked on 23 October 2026, so it is not linked.

No Redis, Kafka, Kubernetes, AWS or microservices work is claimed. AI work is limited to LLM API integration (the Engrave Me Now chatbot).

## Assets

`public/projects/ASSETS.md` lists the real captures and the Well Mode screens still missing (sleep and progress). No placeholder is presented as a real screenshot.

## Browser QA

Both scripts expect a server on port 3000 and resolve Chrome from `CHROME_PATH`, `/usr/bin/google-chrome`, `/usr/bin/google-chrome-stable` or `/usr/bin/chromium`:

```sh
pnpm qa
pnpm qa:interactions
```

`scripts/verify.mjs` checks six widths for overflow, broken images, missing alt text, section anchors, contact/CV links, the resume response and reduced-motion rendering. `scripts/inspect-interactions.mjs` checks header anchor navigation, the skip link, hero CTAs and reduced-motion visibility. Screenshots are written to `/tmp`.
