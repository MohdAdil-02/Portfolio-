# Cinematic Portfolio — Mohd Adil Ansari

A fullscreen, cinematic Next.js portfolio: a sticky video hero (dual-layer
video, Three.js ember/blue bokeh, GSAP entrance animation) followed by
resume-driven sections — About, Skills, Experience, Achievements, Contact.

## Tech stack

- Next.js (App Router)
- React
- Three.js — the floating particle layer in the hero
- GSAP (+ ScrollTrigger) — entrance animation and scroll-reveals
- CSS Modules — all styling, no framework

## 1. Install

```bash
npm install
```

`three` and `gsap` are already listed in `package.json`. ScrollTrigger
ships inside the `gsap` package itself — no separate install needed.

## Background / photo assets

Following the reference site's pattern of layering real photos behind
each section, this project expects these images (all optional — every
one degrades gracefully to the existing gradient/glass background if
missing, nothing breaks):

| Path | Used in | Notes |
|---|---|---|
| `public/videos/hero-talking-head.mp4` | Hero | Your talking-head video (required for the hero to show anything other than the fallback message) |
| `public/videos/hero-poster.webp` | Hero | First-frame poster shown before the video loads (optional) |
| `public/images/about-photo.jpg` | About | Portrait, ~4:5 aspect ratio, shown beside your bio |
| `public/images/project-website-builder.jpg` | Work, card 1 | Screenshot/thumbnail of the AI website builder |
| `public/images/project-search-engine.jpg` | Work, card 2 | Screenshot/thumbnail of the search engine |
| `public/images/project-hackathon.jpg` | Work, card 3 | Photo/screenshot from the hackathon |
| `public/images/experience-bg.jpg.png` | Experience | Full-bleed background photo behind the timeline, rendered at 14% opacity + grayscale — a wide, moody/dark shot works best |
| `public/images/footer-bg.jpg` | Contact footer | Full-bleed background behind the closing name signature, rendered at 8% opacity |

Drop files in with those exact names and they appear automatically — no
code changes needed. The `About` portrait and `Work` thumbnails use
real `<img>` tags with an error handler, so a missing file just
collapses that slot instead of showing a broken-image icon. The
`Experience` and footer backgrounds are plain CSS `background-image`,
so a missing file there is simply invisible with no visible error.

## Hero video: auto-mute on completion

The foreground hero video no longer uses the native `loop` attribute.
`VideoIntro.jsx` listens for the video's `ended` event instead: once a
full playthrough finishes, it mutes the video and restarts it from the
beginning. Practically — the visual loop continues seamlessly forever,
but the talking-head audio only plays once per unmute; it won't repeat
every loop. If a visitor unmutes again mid-loop, it plays with sound
until that loop ends, then mutes again. The ambient blurred background
video is unaffected — it's always muted and loops natively since it's
decorative only.

## 2. Add your video

Your hero video should live at:
```
public/videos/hero-talking-head.mp4
```
`VIDEO_SRC` in `components/VideoIntro/VideoIntro.jsx` points there. If you
rename or move the file, update that constant to match — the path and
filename must match exactly, including the extension.

**If the video 404s:** the file isn't at that exact path. Search for it:
```powershell
Get-ChildItem -Path "$env:USERPROFILE" -Include *.mp4 -File -Recurse -ErrorAction SilentlyContinue
```
then move it into `public/videos/` and confirm with `Get-ChildItem "public\videos"`.

**If the video loads but throws `NotSupportedError: no supported sources`:**
the file exists but isn't in a browser-playable codec (common with AI-generated
exports — sometimes HEVC/H.265 inside an `.mp4` container). Re-encode it:
```powershell
ffmpeg -i "public\videos\hero-talking-head.mp4" -c:v libx264 -profile:v main -pix_fmt yuv420p -c:a aac -movflags +faststart "public\videos\hero-fixed.mp4"
```
If `ffmpeg` isn't recognized, install it with `winget install ffmpeg` in an
**administrator** PowerShell window, then open a **new** terminal window
before retrying (PATH only refreshes for new sessions).

The `<video>` elements in `VideoIntro.jsx` have an `onError` handler — if
the source is ever missing or unplayable, the hero shows a visible "Video
unavailable" message naming the exact path it tried, instead of a silent
console-only error.

## 3. Run it

```bash
npm run dev
```

Open `http://localhost:3000`.

### "Couldn't find a `pages` directory" error

This means Next.js resolved your **project root** to the wrong folder —
usually because a stray `package-lock.json` or `node_modules` exists
somewhere above your project (e.g. directly under your Windows user
folder), and Next.js's root auto-detection picks that instead of the
actual project. Fix it by pinning the root explicitly in
`next.config.js` (already included in this project):
```js
/** @type {import("next").NextConfig} */
const path = require("path");

module.exports = {
  turbopack: {
    root: path.resolve(__dirname),
  },
};
```
If the error persists after that, confirm `app/page.jsx` and
`app/layout.jsx` actually exist directly inside the `app/` folder:
```powershell
Get-ChildItem app
```
Recreate them from this repo if they're missing, clear the cache, and
restart:
```powershell
Remove-Item ".next" -Recurse -Force
npm run dev
```

### Module not found: '@/components/...'

Means the `@/` path alias isn't configured. This project includes
`jsconfig.json` with the alias already set — confirm it exists at the
project root, or use a relative import instead
(`../components/VideoIntro/VideoIntro`).

### Hydration warning about `bis_skin_checked` / `bis_register` attributes

Caused by a browser extension (commonly an antivirus/security extension)
injecting attributes into `<body>` before React hydrates — not a bug in
this code. `app/layout.jsx` already sets `suppressHydrationWarning` on
`<body>` to silence it. Confirm by testing in an incognito window with
extensions disabled; the warning disappears.

## Structure — modeled on a reference cinematic portfolio

The page structure follows the shape of a reference site
(jyotisinha0526/cinematic-portfolio): a sticky nav, a full-bleed video
hero, an About section with a scrolling skill marquee, a numbered
"Featured Work" project showcase, a card-style Experience timeline with
tag chips, an Achievements/impact stat section, and a bold closing CTA
with a large name signature in the footer. All copy is pulled from your
resume — see the "what's real vs. placeholder" note below.

## File map

```
app/
  layout.jsx              Fonts (Anton / Inter / JetBrains Mono), globals, suppressHydrationWarning
  globals.css              Design tokens (color, type) + resets
  page.jsx                 Assembles the full page: nav + hero + all sections

components/
  Nav/
    Nav.jsx                 Sticky nav bar, scroll-to-section links, mobile menu
    Nav.module.css
  VideoIntro/
    VideoIntro.jsx          Hero: video layers, GSAP timeline, controls, scroll indicator, error fallback
    VideoIntro.module.css   Cinematic styling, glassmorphism, responsive rules
  CinematicLayer/
    CinematicLayer.jsx      Three.js bokeh/particle overlay (self-disposing)
  About/                    Summary, scrolling skill marquee, stat row
  Skills/                   Grouped skill tags (grid, by category)
  Work/                     Numbered featured-project cards
  Experience/                Card-style timeline: hackathon, certification, education, with tag chips
  Achievements/               Stat cards: hackathon delivery, certification, CGPA
  Contact/                    Link cards + big CTA + closing footer signature

next.config.js              Pins the Turbopack project root
jsconfig.json                Defines the @/ import alias
```

## Content — what's real vs. placeholder

All resume-derived content (About, Skills, Work, Experience,
Achievements, contact email/phone) is pulled directly from your resume.
Two placeholders remain:

**`components/Contact/Contact.jsx`** — LinkedIn, GitHub and LeetCode
links are `href="#"` because the resume text only had the labels, not
the URLs. Replace them:
```js
{ label: "LinkedIn", value: "View profile", href: "https://linkedin.com/in/your-handle" },
{ label: "GitHub", value: "View profile", href: "https://github.com/your-handle" },
{ label: "LeetCode", value: "View profile", href: "https://leetcode.com/your-handle" },
```

**`components/Work/Work.jsx`** — each project's `href` is `"#"` (`View
Code` / `View Details`). Point these at your actual GitHub repos once
they're public:
```js
href: "https://github.com/your-handle/ai-website-builder",
```

## Design notes

- **Palette**: near-black void (`#05060a`), warm ember (`#ff7a3c`), soft
  monitor blue (`#4fa8ff`), warm-white text. Tokens live in
  `app/globals.css` as CSS variables — retheme in one place.
- **Type**: `Anton` (condensed, poster-weight) for the huge stacked
  name, `Inter` for body copy, `JetBrains Mono` for uppercase eyebrow
  labels and micro-copy.
- **Signature element**: the ember/blue Three.js bokeh drifting behind
  the subject (`mix-blend-mode: screen`, reads as light/atmosphere
  rather than a decorative overlay), paired with the falling-light
  scroll indicator.
- **Performance**: particle count adapts to viewport width, pixel
  ratio capped at 1.75, all Three.js resources disposed on unmount,
  `prefers-reduced-motion` disables particle animation and pulsing UI
  accents.

## Customization

- Hero name/tagline/subtitle: props on `<VideoIntro />` in `app/page.jsx`.
- Hero name sizing: `.nameLine` in `VideoIntro.module.css`
  (`clamp(38px, 7.5vw, 108px)` by default — tuned for a two-word first
  name; increase the clamp values if you switch to a shorter name).
- Vertical spacing between the two stacked name lines: `gap` on `.name`
  in the same file.
- Particle color/count/speed: `CinematicLayer.jsx`
  (`PARTICLE_COUNT`, `emberColor`, `blueColor`, `aSpeed`).
- Section content (About copy, skill groups, timeline entries,
  achievement cards, contact links): edit the arrays/JSX directly at
  the top of each component file under `components/`.
- Scroll target from the hero's scroll indicator: any element with
  `id="about"` (or pass a different `nextSectionId` prop to
  `<VideoIntro />`).
