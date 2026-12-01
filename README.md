# Mohd Adil Ansari · Developer Portfolio

I’m a full-stack developer and AI engineer. This portfolio brings together my work on AI-powered web applications, live visual editors, and search systems.

> [GitHub](https://github.com/MohdAdil-02) · [LinkedIn](https://www.linkedin.com/in/mohd-adil-ansari-/) · [Email me](mailto:mohdadilansari02@gmail.com)

## Screenshots

### Desktop

![Desktop homepage with an introduction, links to selected work and contact, and a video preview](docs/screenshots/desktop.webp)

### Selected work

![Project cards for the AI Website Builder and Mini Search Engine](docs/screenshots/projects.webp)

### Mobile

<img src="docs/screenshots/mobile.webp" width="390" alt="Mobile homepage with stacked content, navigation menu, and video preview">

## Featured projects

| Project | What I built |
| --- | --- |
| **AI Website Builder** | A prompt-to-website workflow with Gemini, a React editor, and an iframe preview that supports in-place text editing through `postMessage`. |
| **Mini Search Engine** | A search backend with write-time indexing, shared text normalization, and term-frequency ranking. |
| **GenIgnite Hackathon** | A working AI website builder demo developed in 24 hours, including the frontend, Gemini integration, and live preview. |

## How the portfolio works

- **Next.js App Router and React** power the single-page portfolio.
- **CSS Modules** handle the responsive hero, project grid, and mobile navigation.
- **Next.js Image** serves the video poster and project images.
- **Native dialog and disclosure controls** handle video playback and expandable project details. The video starts only when requested.
- **GSAP and ScrollTrigger** animate selected sections while respecting reduced-motion preferences.

## Run locally

With Node.js and npm installed, run:

```bash
git clone https://github.com/MohdAdil-02/Portfolio-.git
cd Portfolio-
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The portfolio runs without environment variables or API keys.

For a production build:

```bash
npm run build
npm start
```

## Update the portfolio

| To update | Edit |
| --- | --- |
| Page sections and order | `app/page.jsx` |
| Intro text and video controls | `components/VideoIntro/VideoIntro.jsx` |
| Project descriptions and technologies | `components/Work/Work.jsx` |
| Contact and social links | `components/Contact/Contact.jsx` |
| Colors and global styles | `app/globals.css` |
| Portfolio media and README screenshots | `public/` and `docs/screenshots/` |
