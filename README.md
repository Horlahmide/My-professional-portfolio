# Ayoola Samuel — Developer Portfolio

Personal software developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion for React (`LazyMotion`)**, **Zod**, and **Resend**.

Designed around a zero-scroll desktop viewport, unified Light/Dark glassmorphism, snappy desktop stair-wipe route transitions, and a floating bottom navigation dock.

## Highlights

- **Zero-Scroll Editorial Layout:** Edge-to-edge canvas with statically prerendered routes (`/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`, and custom `404`).
- **Floating Bottom Navigation Dock:** Glassmorphic pill with GPU-composited desktop hover magnification, keyboard-accessible tooltips, active-route indicators (including nested `/projects/[slug]` routes), and Light/Dark theme switching with zero hydration flash.
- **Scalable Projects Carousel & Static Case Studies:** Showcases **PharmaCore**, **UniSpend**, **LumenVault** (with individual contributions clearly scoped), and **By Design Studio** with keyboard arrow navigation, hover-pausing auto-advance, and statically generated case study pages (`generateStaticParams`).
- **Hardened Contact Endpoint (`POST /api/contact`):** Shared client/server Zod schema (Unicode-safe name rules, CRLF header-injection blocking, raw HTML/script tag rejection), `16 KB` payload cap (`413`), rate limiting (`429`), silent honeypot + fill-time bot trap, and single-hop server-only **Resend** delivery with `replyTo`.
- **Accessibility, SEO & Observability:** Semantic landmarks, WAI-ARIA `tablist`/`tabpanel` keyboard support, `:focus-visible` outlines, `prefers-reduced-motion` support, CSP & security headers, dynamic `opengraph-image`, `sitemap.xml`, `robots.txt`, and `@vercel/speed-insights`.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (`strict: true`)
- **Styling & Motion:** Tailwind CSS v4, Motion (`LazyMotion` + `domAnimation`), `next-themes`, `lucide-react`
- **Validation, Delivery & Testing:** Zod, Resend, Vitest, Vercel Speed Insights

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

### Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (e.g. `https://yourdomain.vercel.app`)
- `NEXT_PUBLIC_CONTACT_EMAIL` — Public contact email displayed on `/contact` (also default recipient)
- `RESEND_API_KEY` — Server-only Resend API key (never prefix with `NEXT_PUBLIC_`)
- `CONTACT_TO_EMAIL` *(optional)* — Override inbox recipient address
- `RESEND_FROM_EMAIL` *(optional)* — Verified domain sender (defaults to `onboarding@resend.dev`)

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```