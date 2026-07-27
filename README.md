# Jägare Ridge Golf Club Website

Static marketing site for Jägare Ridge Golf Club, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Design concepts

The site currently uses the **Valley Editorial** concept — asymmetric layouts, floating pill navigation, bento-grid highlights, and Fraunces/Instrument Sans typography.

The first design (card-based, similar to Edmonton Springs) is preserved in [`concepts/classic/`](concepts/classic/). See [`concepts/README.md`](concepts/README.md) to compare or restore either direction.

## Local Development

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm

### Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The dev server runs at `http://localhost:4321`.

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server with hot reload |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the production build locally |

## Deployment

Deploy to **Cloudflare Pages** (or any static host):

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 18+

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `PUBLIC_BOOKING_URL` | Tee time booking link (defaults to [Tee-On](https://www.tee-on.com/PubGolf/servlet/com.teeon.teesheet.servlets.golfersection.ComboLanding?RestrictToType=false&CourseCode=JAGA&LoginType=1&&CourseCode=JAGA&CourseGroupID=10137)) |

## Content Updates

Most content lives in TypeScript data modules under `src/data/`:

- `site.ts` — contact info, booking URL, staff, social links
- `rates.ts` — green fees and tournament pricing
- `highlights.ts` — homepage feature cards
- `gallery.ts` — photo gallery list
- `courseHoles.ts` — scorecard yardages and virtual tour YouTube IDs

Static images are stored in `public/images/`.

## Site Structure

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About the course |
| `/rates` | 2026 rates |
| `/course` | Map & scorecard |
| `/course/tour` | Virtual hole-by-hole tour |
| `/gallery` | Photo gallery |
| `/clubhouse` | Clubhouse & dining |
| `/tournaments` | Tournament & group booking |
| `/lessons` | Lessons & junior programs |
| `/contact` | Contact & directions |
