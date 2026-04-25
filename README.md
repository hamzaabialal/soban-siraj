# Abdullah Shafiq — Portfolio

Editorial, premium-feel portfolio for an AI Automation Engineer — Next.js 16, React 19, Tailwind v4, Framer Motion, Lucide.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 (or 3001 if 3000 is busy).

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

The project ships with a `vercel.json` and is plain Next.js — Vercel auto-detects everything.

### Option A — one-shot CLI deploy (no Git required)

```bash
npm install -g vercel
cd portfolio
vercel            # first time: pick scope, link to a new project, accept defaults
vercel --prod     # promote to production and get the public URL
```

The first command gives you a *preview* URL; `--prod` gives you the permanent
`https://<project>.vercel.app` URL — that's the one to paste into Upwork
proposals.

### Option B — GitHub + Vercel dashboard

1. Push this `portfolio/` folder to a new GitHub repo.
2. Go to https://vercel.com/new, import the repo.
3. Framework preset: **Next.js** (auto-detected). Build & install commands left as default.
4. Click **Deploy**. Done.

### Custom domain (optional)

Vercel dashboard → Project → Settings → Domains → Add. Point your DNS as Vercel instructs.

## Where to edit

All copy lives in **one** place: [`src/data/profile.ts`](src/data/profile.ts).
Update the projects, services, insights, education, etc. there and every section reflows automatically.

To swap the displayed name back, change `displayName`, `firstName`, `lastName` at the top of that file.

## Project layout

```
src/
  app/
    layout.tsx       # fonts (Fraunces + Inter + JetBrains Mono), nav, custom cursor
    page.tsx         # composes all sections in order
    globals.css      # editorial palette, paper texture, marker / scratch helpers
  components/
    CustomCursor.tsx # mix-blend dot + magnetic ring
    Nav.tsx          # fixed nav with scroll-aware backdrop
    Reveal.tsx       # in-view fade/slide + word-by-word RevealText
    Counter.tsx      # spring-driven animated number
    Magnetic.tsx     # cursor-magnet wrapper for buttons
    Marquee.tsx      # infinite horizontal marquee with edge fade
    ScrollProgress.tsx
  sections/
    Hero.tsx
    ToolsMarquee.tsx
    About.tsx
    Stats.tsx
    Services.tsx
    Skills.tsx
    Projects.tsx     # accordion of all 11 completed jobs with reviews
    InProgress.tsx   # 3 active contracts
    Testimonials.tsx # client review carousel
    Education.tsx
    Contact.tsx
    Footer.tsx
  data/profile.ts    # all content
```

## Design notes

- **Palette**: warm ivory paper (`#F5EFE6`), deep aubergine ink, terracotta clay, sage, ochre.
- **Type**: Fraunces (variable serif, expressive italics) for display, Inter for body, JetBrains Mono for labels and tabular numbers.
- **Texture**: subtle SVG noise + soft radial color washes so the page never reads as flat / templated.
- **Motion**: easing tuned to `[0.22, 1, 0.36, 1]` throughout, springs on cursor + counters, masked word reveals, magnetic CTAs.
- **Accessibility**: respects `prefers-reduced-motion`, semantic landmarks, proper heading hierarchy, hover-only effects degrade on touch.
