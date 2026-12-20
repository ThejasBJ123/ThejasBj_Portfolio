# Thejas B. J. — Animated 3D Portfolio

Personal portfolio website for **Thejas B. J.** built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Lenis**, **GSAP (ScrollTrigger)**, and **Three.js**, configured for **Netlify** hosting and **Netlify Forms**.

---

## Features

- **Hero & Interactive Pull-Cord**: Spiral role flip-notebook, transparent cutout portrait with 3D hover tilt, `"My ability card"` modal, and a top-right hanging pull-cord to toggle Light/Dark room mode.
- **Scroll-Driven Process Flow**: 4 pinned process cards (`01 Research → 02 Design → 03 Develop → 04 Deploy`) connected by a scroll-drawn dashed SVG path that illuminates each card in sequence.
- **Dedicated Pages & Recent Projects**: Home page showcases recent builds alongside separate pages for **Full Stack & AI**, **Automation**, **UI/UX Design**, **Creative Studio**, and **My story**.
- **Smooth Scrolling & 3D Ambience**: Lenis `1.3.23` synced with GSAP `ScrollTrigger` and a subtle Three.js floating geometry/particle backdrop.
- **5-Step Inquiry Modal**: Multi-step `"Hire me"` form wired to Netlify Forms (`public/__forms.html`).

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

---

## How to Run Locally

1. **Clone the repository** (or open the project folder `d:\portfolio`):
   ```bash
   git clone https://github.com/ThejasBJ123/ThejasBj_Portfolio.git
   cd ThejasBj_Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   *(Or lock to port `5173`: `npm run dev -- --port 5173 --strictPort`)*

4. **Open in your browser**:
   Visit [http://localhost:5173/](http://localhost:5173/)

---

## Build & Preview Production Bundle

```bash
# Type-check and build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

---

## Customizing Content

- **Profile, Projects, Process & Timeline**: Edit [src/data/portfolioData.ts](src/data/portfolioData.ts)
- **Hero Portrait**: Replace [public/portrait.png](public/portrait.png) (transparent PNG recommended)
- **SEO & Open Graph Meta Tags**: Edit [index.html](index.html)

---

## Deploying to Netlify

1. Connect the GitHub repository to **Netlify** (build settings are preconfigured in [netlify.toml](netlify.toml)):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **SPA fallback**: `/* → /index.html` (`200`)
2. In the Netlify dashboard, go to **Forms → Enable form detection** and redeploy so submissions from [public/__forms.html](public/__forms.html) are captured automatically.
