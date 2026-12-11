# FlowPoint Drainage (design concept)

A one-page demo site for a fictional UK drainage company. The people, prices, phone number, email and reviews are all made up, and the pages are set to noindex.

## Run it

```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start  # production build, http://localhost:3000
```

Record from the production build. Needs Node 20 or later.

## Stack

Next.js (App Router), TypeScript, Tailwind v4, GSAP (ScrollTrigger, SplitText), Lenis, Framer Motion (LazyMotion). Fonts: Sofia Sans Extra Condensed, Public Sans, Caveat.

## Look

Warm paper, near black, one hi-vis yellow. Paper noise and stains are CSS/SVG. Tape, rubber stamps and torn edges are in `app/globals.css` (`.tape`, `.stamp`, `.torn-b`, `.sheet`, `.lined`).

## Structure

```
components/
  Hero, Services, KnowYourDrain (interactive house cross section), HowItWorks,
  Emergency (road sign strip), EmergencyHelper (3 question helper),
  CctvSection (survey report + monitor + before/after slider), Finds, Team, Areas
  (map + postcode checker), Notes (reviews), QuoteForm, Faq, Footer
  CameraRail   CCTV crawler on the left edge, footage changes per section
  PipeScene    SVG CCTV frames: clear, blocked, displaced, roots, deposits, fracture
  Animations   GSAP: line reveals, paper slides, stamps, tape (data attributes)
  SmoothScroll Lenis + GSAP ticker
lib/content.ts all copy, towns, postcode rules, defect codes, FAQs
```

Edit `lib/content.ts` to change copy. Footer details are in `components/Footer.tsx`.

## Mobile

- No horizontal scroll from 320px up. Tap targets are at least 44px below 1024px wide and on any touch screen (`.tap`, `.tap-link` in `app/globals.css`).
- Phones get a full-screen menu (focus trap, Escape, scroll lock) and a sticky Call / Request a quote bar that hides near the footer and while a form field is focused.
- Phones get small fade and slide moves only. Headings are not split into lines below 768px. The camera monitor on the left rail only appears at 1400px and up.
- There are no raster images, everything is SVG, so `next/image` is not needed.

## Notes

- `prefers-reduced-motion`: smooth scroll and reveals are off, content shows immediately.
- Hero animation is pure CSS so it paints without waiting for JavaScript.
- The quote form validates in the browser only. Nothing is sent anywhere.
