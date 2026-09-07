# Sensify — Website

Marketing website for **Sensify**, a marketplace exit system for growing brands: an owned
official website beside the marketplace, built, moved, and maintained as one system.

## Current stage

Interactive homepage:

- Cinematic ShaderGradient hero with loader, staggered menu, and pixel trail
- Problem cards — the marketplace dependency diagnostic
- Dependency reduction with a 3D payment-rails carousel
- Sensify system (Build / Move / Maintain) chamfered cards
- Owned brand experience comparison slider (marketplace product page → owned brand website)
- Infrastructure comparison with video circle placeholder
- AI Assistant operations co-pilot preview (local demo only, no backend)

## Stack

Vite · React 19 · Tailwind CSS v4 · motion · GSAP · three.js / ShaderGradient · lucide-react

## Develop

```bash
npm install
npm run dev     # local dev server
npm run build   # production build
npm run lint    # oxlint
```

## Cal.com booking

The footer "Book a free consultation" CTA opens a Cal.com booking modal. To enable it:

1. Create a Cal.com account.
2. Create an event type such as "Free Consultation".
3. Copy the Cal link path, e.g. `username/free-consultation`.
4. Add it to `.env.local` or `.env`:
   `VITE_CAL_LINK=username/free-consultation`
5. Restart the dev server.

Without `VITE_CAL_LINK`, the modal shows a setup panel instead of the scheduler.
Calendar sync and email notifications are configured inside Cal.com itself.

**Spam / abuse:** the site has no self-hosted form, so bookings are the only inbound
channel. Harden them inside the Cal.com event type: enable email verification, turn on
the booking CAPTCHA/anti-spam option, and keep the booking questions minimal.

## Legal pages

`public/privacy/index.html` and `public/terms/index.html` are standalone static pages
(no bundle, linked from the footer and the booking modal, listed in the sitemap). Bump
the "Last updated" date in each when the content changes. Both carry a note that they
are not legal advice — have counsel review before relying on them.

## Pending assets

Some sections render CSS fallbacks until real assets land:

- `public/assets/infrastructure/` — operations loop video (HLS or MP4)
- System section card background imagery

The comparison-slider "product photos" and the payment-rail cards are intentionally
pure CSS. To swap in real art, add an `asset`/`logo` path back to the relevant data
entry (see `src/components/dependency/VerticalPaymentDrop.jsx`) and drop the file into
`public/assets/`.
