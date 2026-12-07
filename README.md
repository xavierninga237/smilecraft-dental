# SmileCraft Dental

**A dental clinic website built to get appointments booked.**

**[Live demo](https://smilecraft.ninga.dev)** · **[Case study](https://www.xavierninga.com/work/smilecraft-dental.html)**

![SmileCraft Dental homepage](https://www.xavierninga.com/assets/img/work/smilecraft-dental/cover.webp)

A premium clinic website in Next.js and Tailwind CSS, with before and after sliders, dentist profiles,
upfront prices, a live opening status and a validated booking form. Navy and gold, built mobile first.

> **Status:** Concept / portfolio piece. All copy, pricing, dentist profiles
> and testimonials are illustrative.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (brand tokens) + hand-authored component CSS
- **Framer Motion**: scroll reveals, counters, modal transitions
- **React Hook Form + Zod**: validated appointment form
- **lucide-react**: icon set
- **next/font**: Playfair Display (display) + Inter (body)

## Highlights

- **Fully responsive**, tuned for 360px phones up to wide desktops. The nav collapses
  into a hamburger below 1100px and opens a slide-in drawer with a services submenu,
  quick actions (call, email, directions, theme) and a booking button.
- **Before / after sliders** built from real image pairs. Drag with mouse or touch,
  use the arrow keys, or tap Before / Split / After. A short hint animation plays
  the first time the slider scrolls into view.
- **Live opening status** ("Open now, closes 7 PM") computed from the clinic hours.
- **Phone action bar** pinned to the bottom of the screen: Call, Book, Directions.
- **Booking modal** that turns into a bottom sheet on phones, with validated fields.
- **Swipeable testimonials** that pause on hover, plus keyboard support.
- Back-to-top button with scroll progress, active nav links, swipeable team row on
  phones, dark mode, skip link and reduced-motion support.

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

Optimised for **Vercel**. Push to GitHub and import the repo, or:

```bash
npx vercel
```

## Project structure

```
app/                 App Router pages (home, about, services/*, dentists,
                     testimonials, pricing, contact, legal) + sitemap/robots/manifest
components/
  layout/            SiteShell, Navbar, MobileMenu (drawer), TopBar, OpenStatus,
                     MobileActionBar, BackToTop, Footer, PageHero, Loader...
  home/              Hero, TrustBar, Services, WhyChooseUs, BeforeAfter, Team,
                     Testimonials, Insurance, FAQ, CTA, Contact, ServiceDetail
  ui/                Button, Container, SectionTitle, Modal, Accordion, Icons...
  forms/             AppointmentForm, BookingProvider
  animations/        FadeIn, Reveal, Counter, MotionWrapper
data/                services, dentists, testimonials, faq, pricing
lib/                 constants, utils, seo, metadata, zod schema
hooks/               useScroll, useTheme, useMediaQuery, useOpenStatus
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
`.env.local` (`NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_EMAIL`, ...).
All contact details shipped with the demo are neutral placeholders
(555 numbers, `example.com` email, generic address).

## Notes

- Dark mode persists via `localStorage` and respects system preference.
- The appointment form posts to `app/api/appointments/route.ts`, which validates
  the request. Connect it to your CRM, database or email service there.
- Images are optimised WebP; replace the files in `public/images/` to rebrand.

---

Built by **Xavier Ninga**, web developer. More work at [xavierninga.com](https://www.xavierninga.com).
