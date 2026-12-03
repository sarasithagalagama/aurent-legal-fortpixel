# AURENT LEGAL — Law & Advisory

> **Clarity in complexity. Confidence in every decision.**

An independent legal services website concept designed and developed by **FortPixel** (`https://fortpixel.com/`), demonstrating contemporary legal branding, editorial design, an attorney directory, and an interactive consultation booking experience.

Production destination: `https://aurent.fortpixel.com/`

---

## Design Philosophy & Colour Palette

- **Onyx**: `#151613`
- **Dark Espresso**: `#29251F`
- **Signature Bronze**: `#B1845D`
- **Champagne**: `#D8C2A4`
- **Warm Ivory**: `#F3EEE5`
- **Primary Text**: `#1C1C19`
- **Secondary Text**: `#625D55`

Typography pairs **Playfair Display** for editorial headlines with **Manrope** for body copy and interface controls.

---

## Technology Stack

- **Next.js 16 (App Router)** with static export (`output: "export"`)
- **TypeScript**
- **Tailwind CSS**
- **Motion**
- **Zustand** (in-memory consultation state)
- **Lucide React**
- **Cloudflare Workers Static Assets** (`wrangler.jsonc` serving `./out`)

---

## Website Routes

- `/` — Homepage (Desktop & Mobile Hero, Firm Introduction, Brand Statement, Practice Areas, Industries, Attorneys, Our Approach, Insights, Consultation Preview, Final CTA)
- `/about` — Brand philosophy & office photography
- `/practice-areas` & `/practice-areas/[slug]` — 8 practice areas with search & category filtering
- `/attorneys` & `/attorneys/[slug]` — 4 illustrative attorney profiles with search & practice filtering
- `/industries` & `/industries/[slug]` — 6 industry overviews
- `/our-approach` — Consultation process overview
- `/insights` & `/insights/[slug]` — 6 educational articles
- `/consultation` & `/consultation-confirmation` — 6-step interactive consultation booking preview with simulated availability calendar
- `/contact`, `/faq`, `/privacy`, `/terms`, `/legal-disclaimer`, and custom 404

---

## Local Development & Build

```bash
npm install
npm run dev
```

To build the static export for Cloudflare:

```bash
npm run build
```

All static assets and HTML routes are exported to `./out`.

---

## Concept-Project Disclosure

Aurent Legal is a self-initiated portfolio concept project by **FortPixel**. It does not represent a licensed law firm, does not provide legal advice, and does not establish a lawyer-client relationship.
