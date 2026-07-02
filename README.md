# SmileCraft Dental

A premium, luxury dental-clinic website — built as a portfolio concept.
Modern dentistry presented with an Apple-smooth, navy-and-gold aesthetic.

> **Status:** Concept / portfolio piece. All copy, pricing, dentist profiles
> and testimonials are illustrative.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (brand tokens) + hand-authored component CSS
- **Framer Motion** — scroll reveals, counters, modal transitions
- **React Hook Form + Zod** — validated appointment form
- **lucide-react** — icon set
- **next/font** — Playfair Display (display) + Inter (body)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Deploy

Optimised for **Vercel** — push to GitHub and import the repo, or:

```bash
npx vercel
```

## Project structure

```
app/                 App Router pages (home, about, services/*, dentists,
                     testimonials, pricing, contact, legal) + sitemap/robots/manifest
components/
  layout/            Navbar, Footer, TopBar, MobileMenu, ThemeSwitcher, PageHero, Loader…
  home/              Hero, TrustBar, Services, WhyChooseUs, BeforeAfter, Team,
                     Testimonials, Insurance, FAQ, CTA, Contact, ServiceDetail
  ui/                Button, Container, SectionTitle, Modal, Accordion, Icons…
  forms/             AppointmentForm, BookingProvider
  animations/        FadeIn, Reveal, Counter, MotionWrapper
data/                services, dentists, testimonials, faq, pricing
lib/                 constants, utils, seo, metadata, zod schema
hooks/               useScroll, useTheme, useMediaQuery
styles/              variables.css, animations.css, scrollbar.css
types/               TypeScript models
public/images/       hero, clinic, dentists, before-after, logos, favicon
```

## Brand

| Token        | Value     |
|--------------|-----------|
| Deep Navy    | `#0F172A` |
| Gold Accent  | `#D4AF37` |
| Soft Blue    | `#2563EB` |
| Light Gray   | `#F8FAFC` |

Headings: **Playfair Display** · Body: **Inter**

## Configuration

Site-wide details (phone, email, address, hours, social) live in
`lib/constants.ts` and can be overridden with environment variables in
`.env.local` (`NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_EMAIL`, …).

## Notes

- Dark mode persists via `localStorage` and respects system preference.
- The appointment form is a front-end demo — wire `onSubmit` in
  `components/forms/AppointmentForm.tsx` to your CRM or an API route.
- Images are optimised WebP; replace the files in `public/images/` to rebrand.
