# Webinar Funnel Demo

A fully-built, clickable demo of a done-for-you webinar funnel. Built with Next.js 14, TypeScript, and Tailwind CSS. Deploys as a static export to Netlify.

## Pages

| Route | Purpose |
|---|---|
| `/` | Homepage / funnel overview — interactive diagram, page-by-page breakdown |
| `/register/` | Registration page — opt-in form, VIP upsell, countdown timer |
| `/thank-you/` | Thank you (free) — add-to-calendar, prep videos, next-step guide |
| `/thank-you-vip/` | Thank you (VIP) — bonus delivery, workbook download, prep videos |
| `/vip-upgrade/` | VIP upgrade — payment form (Stripe visual placeholder), testimonials |
| `/book-call/` | Book closer call — calendar embed, trust blocks, FAQ |
| `/speak-to-team/` | Setter call — fit-check framing, 15-min calendar embed |

---

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Netlify

### Option A — Netlify Drop (fastest)

```bash
npm run build          # generates /out
```

Drag the `out/` folder to [app.netlify.com/drop](https://app.netlify.com/drop).

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=out
```

### Option C — GitHub → Netlify (recommended)

1. Push this repo to GitHub.
2. In Netlify: **Add new site → Import from Git**.
3. Build command: `npm run build`
4. Publish directory: `out`
5. Click **Deploy site**.

The `netlify.toml` at the root handles everything else automatically.

---

## Rebrand for a new client in < 10 minutes

Open **`src/lib/theme.ts`** — it's the single source of truth. Change these values:

```ts
export const theme = {
  brand: {
    name: 'CLIENT NAME HERE',
    tagline: 'Their one-line value prop',
    logoMark: 'C',           // Single letter shown in the logo
  },

  webinar: {
    title: 'Their webinar title',
    subtitle: 'Subheadline shown on the registration hero',
    host: 'Host Full Name',
    hostRole: 'Their title / company',
    daysFromNow: 3,          // Countdown target
    startHourLocal: 19,      // 7 pm local. 24h format.
    vipPrice: 27,            // Change to match their offer
  },

  colors: {
    accent: {
      primary:   '#7C3AED',  // Main CTA / gradient start color
      secondary: '#EC4899',  // Gradient end color
      tertiary:  '#6366F1',  // Used for underlines etc.
    },
    // dark/light tokens below — only touch if you need a different base palette
  },

  embeds: {
    calendarBookingUrl: 'https://cal.com/THEIR-HANDLE/strategy-call',
    calendarSetterUrl:  'https://cal.com/THEIR-HANDLE/fit-call',
  },
}
```

### Per-client copy changes

Each page has its own `metadata` export (title + description). Search for `export const metadata` in `src/app/*/page.tsx` to update SEO copy per client.

Placeholder copy (headlines, bullets, FAQ answers) lives directly in each page file — use `Cmd+F` on the webinar title or host name to find all instances.

---

## Checklist to go live with a real client

- [ ] Update `src/lib/theme.ts` (brand name, colors, webinar details)
- [ ] Replace placeholder copy in each `page.tsx`
- [ ] Wire `/vip-upgrade/VipUpgradeForm.tsx` to Stripe Elements
- [ ] Replace `<CalendarEmbed>` with a real Calendly or Cal.com iframe
- [ ] Swap `<OptInForm>` POST target to your email provider (ConvertKit, ActiveCampaign, etc.)
- [ ] Add OG image (`public/og.png` — 1200×630)
- [ ] Add the privacy policy and terms pages (linked in the footer)
- [ ] Update `netlify.toml` redirect rules if you add any new routes

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              Root layout — font, ThemeProvider, Header, Footer
│   ├── globals.css             CSS variables (light/dark), reveal animation, utilities
│   ├── page.tsx                Homepage
│   ├── register/page.tsx
│   ├── thank-you/page.tsx
│   ├── thank-you-vip/page.tsx
│   ├── vip-upgrade/
│   │   ├── page.tsx
│   │   └── VipUpgradeForm.tsx  Client component — form + fake Stripe field
│   ├── book-call/page.tsx
│   └── speak-to-team/page.tsx
├── components/
│   ├── Header.tsx              Sticky nav with active-page indicator
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx       Dark/light toggle — persisted to localStorage
│   ├── ThemeToggle.tsx
│   ├── Button.tsx              Button + ButtonLink with variants (primary/secondary/ghost/outline)
│   ├── Logo.tsx
│   ├── Section.tsx             Max-width wrapper + eyebrow label
│   ├── ScrollReveal.tsx        Intersection Observer — adds `is-visible` to `.reveal` elements
│   ├── CountdownTimer.tsx      Live countdown to next webinar
│   ├── OptInForm.tsx           Registration form with free/VIP plan selector
│   ├── FAQAccordion.tsx        Animated accordion
│   ├── Modal.tsx               Accessible modal (Esc to close, body scroll lock)
│   ├── VideoCard.tsx           Video grid + modal player placeholder
│   ├── CalendarEmbed.tsx       Visual-only calendar widget (7-day grid, slot selection)
│   ├── AddToCalendar.tsx       Google / Apple / Outlook calendar buttons
│   ├── VipBanner.tsx           Sticky VIP upsell reminder banner
│   ├── FunnelDiagram.tsx       SVG funnel diagram with clickable nodes
│   ├── PageMockup.tsx          Browser-frame mockup thumbnails (used on homepage)
│   └── SocialProof.tsx         Logo strip + testimonial card
└── lib/
    ├── theme.ts                Brand tokens — rebrand by editing this file only
    └── cn.ts                   Class name utility
```
