# Waterscape Consultants website

A complete Astro rebuild of the Waterscape Consultants website. The design adapts the Machin Framer reference's visual language: a compact horizontal navigation bar, large image-led hero compositions, high-contrast editorial typography, generous whitespace, asymmetrical image layouts, project carousels and a restrained blue industrial palette.

## Stack

- Astro 5, static output
- Tailwind CSS v4 through `@tailwindcss/vite`
- TypeScript
- GSAP + ScrollTrigger for hero choreography, image reveals, scroll reveals and subtle parallax
- Swiper for the selected-project carousel
- Lucide icons through `@lucide/astro`

## Pages

- `/` Home
- `/about/` About Us
- `/founder/` The Founder
- `/projects/` Projects overview and historical awards
- `/projects/architectural/` Architectural projects
- `/projects/aquatics/` Aquatic projects
- `/projects/lakes/` Lake projects
- `/services/` Services
- `/contact/` Contact Us

The six primary sections from the legacy site are preserved. Projects retains its three original categories.

## Run locally

Requires Node.js 20.3+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

Astro outputs the static site to `dist/`.

## Notes before production

- The home hero uses the original water-drop image from the supplied site archive.
- The Main Street Square Fountain image that previously appeared beside the homepage hero has been moved to the Projects landing-page hero, as requested.
- The logo artwork has been separated from its white matte and supplied in navy and white variants so it integrates with the transparent hero navigation and white scrolled navigation.
- The original archive's project photographs are small source images. They are retained as authentic client assets, not replaced with generated depictions. Request larger originals from Waterscape before final launch.
- The address shown is from the April 2026 City of Bellaire project record. The old website contains a different address. Confirm the current public address before launch.
- The telephone number and email are transcribed from the old site. Confirm they remain current.
- The contact form prepares an email in the visitor's default email application. It does not transmit or store form data. Connect a form provider or backend if server-side submissions are required.
- Historical awards and project counts originate from the legacy website and should be reconfirmed by the company before publication. The legacy About Us page states more than 1,000 planned and built projects, while the founder biography states more than 1,500. The redesigned founder page retains the founder biography figure pending client confirmation.

## Design and interaction decisions

- The navigation follows the reference's left brand, horizontal links and solid blue contact action. It becomes a light sticky bar after scrolling.
- The homepage hero is a single full-bleed water-drop image with no side image.
- The former homepage side image, Main Street Square Fountain, is used as the Projects page hero image.
- No decorative section numbering, `02 / 06` labels, generic border-number motifs or text arrow spans are used.
- The fixed bottom-right back-to-top control is an icon-only button.
- GSAP is used selectively. Reduced-motion preferences disable scroll animation.
- Project cards open an accessible image dialog. Project carousel controls are functional. The mobile navigation and project dropdown are keyboard-operable.


## December 2026 refinement

- Replaced Manrope with Inter across the site to better match the Machin reference typography.
- Added Home as the first primary navigation link and centered the desktop navigation between the logo and full-height contact action.
- Removed the hero footer labels from every page.
- Tightened the project and Aquatics hero layouts for standard laptop and desktop viewports.
- Replaced the homepage hero headline with a literal description of the firm's work.
- Changed the Start a Conversation CTA background to an Unsplash architectural fountain photograph.
- Added GSAP count-up animation to the founder experience metrics.
- Removed Astro's ClientRouter to eliminate route-swap delay; native document navigation is used, with Astro hover prefetch enabled.
- Updated the floating back-to-top control to a fixed circular icon aligned with the page gutter.

### External image source
The Start a Conversation CTA uses an Unsplash image:
https://unsplash.com/photos/ybXf4x5lRf4

### Founder portrait
A verified, directly usable portrait of Harry Beckwith III, PE was not retrievable from the public LinkedIn profile or indexed image results during this revision. No unrelated person's portrait has been substituted. Add an approved founder headshot as `public/images/founder-harry-beckwith.webp` once Waterscape supplies or confirms the image.
