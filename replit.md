# Abhishek Salunke Architects & Designers

Ultra-premium cinematic architecture & interior design website for ASA — a luxury studio based in Aurangabad, Maharashtra.

## Run & Operate

- `pnpm --filter @workspace/asa-architects run dev` — run the web app (port 23346)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000, if needed)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Framework: React 19 + Vite + Tailwind CSS v4
- Animation: Framer Motion, GSAP, Lenis (smooth scroll)
- 3D: Three.js via @react-three/fiber + @react-three/drei (with CSS fallback for no-WebGL environments)
- Routing: Wouter

## Where things live

- `artifacts/asa-architects/` — main website artifact
- `artifacts/asa-architects/src/components/` — all section components
- `artifacts/asa-architects/src/components/three/` — Three.js 3D scene (ArchScene + ThreeScene)
- `artifacts/asa-architects/src/pages/Home.tsx` — page composition
- `artifacts/asa-architects/src/index.css` — full dark luxury theme (gold #c8a96e, near-black bg)
- `attached_assets/` — client project photos (all 15 screenshots used)
- `@assets` alias → resolves to `../../attached_assets` in vite.config.ts

## Architecture decisions

- Three.js canvas is lazy-loaded with WebGL detection; CSS animated fallback used when WebGL unavailable (e.g. Replit preview)
- All images imported via `@assets/` alias with `fs.strict: false` to allow cross-directory serving
- Lenis smooth scroll initialized in App.tsx with RAF loop
- LoadingScreen gates the main content for 2.5s cinematic intro
- Pure frontend — no backend needed for this presentation site

## Product

A cinematic one-page website featuring:
- **Loading screen** — animated gold ASA monogram with architectural line SVG
- **Hero** — fullscreen 3D particle + wireframe scene with parallax cursor tracking
- **About** — animated stat counters (100+ projects, 98+ clients, 4.8★, 15+ years)
- **Projects** — filterable masonry grid with 3D tilt hover effect, using real client photos
- **Interiors** — infinite marquee scroll strip of interior design photos
- **Services** — 7 service cards with SVG icons and 3D tilt hover
- **Why Us** — feature list with accordion-style reveal
- **Testimonials** — quote carousel with dot navigation
- **Contact** — dual-column form + map + WhatsApp link
- **WhatsApp FAB** — floating action button (+91 95115 54444)

## User preferences

- Dark luxury aesthetic: background `220 10% 6%`, gold primary `40 60% 55%` (#c8a96e)
- Fonts: Cormorant Garamond (serif headings) + Jost (sans body)
- WhatsApp: +91 95115 54444
- Studio location: Aurangabad, Maharashtra, India

## Gotchas

- Always run `restart_workflow "artifacts/asa-architects: web"` after code changes
- Loading screen is 2.5s — screenshots during that window only show the loader
- WebGL is unavailable in Replit preview iframe; the CSS fallback renders instead
- `fs.strict: false` is intentional to allow @assets alias to reach attached_assets/
