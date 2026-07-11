# Cinematic Portfolio Hero

A fullscreen, sticky, cinematic video hero for a developer portfolio —
dual-layer video (crisp foreground + blurred ambient background), a
Three.js warm-ember / monitor-blue bokeh layer with mouse parallax, and
a GSAP entrance sequence for the name, tagline and controls.

## 1. Install dependencies

```bash
npm install
# or: yarn / pnpm install
```

This project needs `three` and `gsap` on top of a standard Next.js
App Router setup — both are already listed in `package.json`.

## 2. Add your video (step by step)

**No video was attached to this request**, so you need to place one
yourself. Follow this exactly, in order:

**Step A — find your video file on disk.**
If you don't know where it is, search for it (PowerShell):
```powershell
Get-ChildItem -Path "$env:USERPROFILE" -Include *.mp4,*.mov,*.webm -File -Recurse -ErrorAction SilentlyContinue
```

**Step B — create the folder and copy it in.**
```powershell
mkdir "public\video" -Force
Copy-Item "PASTE_THE_REAL_PATH_FROM_STEP_A" "public\video\hero.mp4"
```

**Step C — confirm it actually landed there.**
```powershell
Get-ChildItem "public\video"
```
You must see `hero.mp4` (or your chosen name) listed. If this is empty,
stop here — the copy didn't work, don't move on yet.

**Step D — match the code to the real filename.**
Open `components/VideoIntro/VideoIntro.jsx` and set:
```js
const VIDEO_SRC = "/video/hero.mp4";
const POSTER_SRC = undefined; // or "/video/hero-poster.jpg" if you add one
```
The path here must mirror the folder structure under `public/` exactly
(`public/video/hero.mp4` → `/video/hero.mp4`), and match Step C's
filename character-for-character, including the extension.

**Step E — restart the dev server and hard-refresh the browser**
(`Ctrl+Shift+R`) so no stale 404 is cached.

### If the video loads but the browser throws "no supported sources"

The file exists but isn't in a browser-playable format (common with
AI-generated exports, which sometimes save as HEVC/H.265 inside an
`.mp4` container, or a non-MP4 format with the wrong extension).
Re-encode it to standard H.264:

```powershell
ffmpeg -i "public\video\hero.mp4" -c:v libx264 -profile:v main -pix_fmt yuv420p -c:a aac -movflags +faststart "public\video\hero-fixed.mp4"
```

If `ffmpeg` isn't recognized, install it with `winget install ffmpeg`
in an **administrator** PowerShell window, then **open a brand new
terminal window** (PATH only refreshes for new sessions) before
retrying. If it's installed but still not found on PATH, locate it
directly and call the full path:
```powershell
Get-ChildItem -Path "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter "ffmpeg.exe" -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName
```
then run the conversion command with `& "<that full path>"` in place
of `ffmpeg`.

Once `hero-fixed.mp4` exists, point `VIDEO_SRC` at it instead.

### Built-in safety net

As of this version, `VideoIntro.jsx` has an `onError` handler on both
video elements. If the source is ever missing or unplayable, the hero
now shows a clear on-screen "Video unavailable" message naming the
exact path it tried to load, instead of a silent console-only error —
so this class of problem is visible immediately during development.

## 3. Run it

```bash
npm run dev
```

## File map

```
app/
  layout.jsx            Fonts (Anton / Inter / JetBrains Mono) + globals
  globals.css            Design tokens (color, type) + resets
  page.jsx                Wires <VideoIntro /> into the route

components/
  VideoIntro/
    VideoIntro.jsx        Hero: video layers, GSAP timeline, controls, scroll indicator
    VideoIntro.module.css Cinematic styling, glassmorphism, responsive rules
  CinematicLayer/
    CinematicLayer.jsx    Three.js bokeh/particle overlay (self-contained, disposes itself)
```

## Design notes

- **Palette**: near-black void (`#05060a`), warm ember (`#ff7a3c`),
  soft monitor blue (`#4fa8ff`), warm-white text. All tokens live in
  `app/globals.css` as CSS variables so you can retheme in one place.
- **Type**: `Anton` (condensed, poster-weight) for the huge stacked
  first/last name, `Inter` for body copy, `JetBrains Mono` for the
  uppercase eyebrow label and scroll/sound-hint micro-copy — a
  technical/cinematic contrast that fits a developer portfolio.
- **Signature element**: the ember/blue Three.js bokeh drifting behind
  the subject, blended with `mix-blend-mode: screen` so it reads as
  atmosphere/light rather than a decorative overlay, paired with the
  falling-light scroll indicator.
- **Performance**: particle count adapts to viewport width, pixel ratio
  is capped at 1.75, all Three.js resources (geometry, material,
  texture, renderer) are disposed on unmount, and `prefers-reduced-motion`
  disables the particle animation loop and the pulsing UI accents.

## Customization

- Swap `firstName` / `lastName` / `eyebrow` / `subtitle` via props on
  `<VideoIntro />` in `app/page.jsx`.
- Particle color, count and drift speed are tunable in
  `CinematicLayer.jsx` (`PARTICLE_COUNT`, `emberColor`, `blueColor`,
  `aSpeed`).
- The "next section" scroll target is any element with
  `id="next-section"` (or pass a different `nextSectionId` prop).
