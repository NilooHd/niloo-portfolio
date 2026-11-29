# Niloo Portfolio: build plan

One-page portfolio in **semantic HTML + plain CSS** (plus a little vanilla JS for the theme toggle), built from the Figma file
*Niloo-Portfolio-2026 › Moodboard*:

- **03 Final Design**: Home – Desktop/Mobile – Light/Dark (visual target)
- **04 Components**: Nav, Hero, Sections, Process Stage + lily icons, Project Card, Portrait (default + hover states)
- **05 Dev Handoff**: Specs (typography, breakpoints, motion, accessibility) and CSS tokens (copied verbatim into `css/tokens.css`)

Hosted on **GitHub Pages**: `index.html` in the repo root, every path relative and lowercase, matching the file names exactly.

## Decisions

| Topic | Decision |
|---|---|
| File structure | `index.html`, `css/tokens.css`, `css/styles.css`, `js/main.js`, `images/` (existing exports), `files/` (CV) |
| Fonts | Google Fonts: Raleway 100/300/800, Figtree 400/500/600, `display=swap` |
| Themes | Light (default) / Dark via `data-theme` on `<html>`. First visit follows `prefers-color-scheme`; the choice is saved in `localStorage`. Set before first paint so the page never flashes the wrong theme. |
| Breakpoints | ≥ 1200 desktop · 769–1199 tablet (fluid desktop tokens, Process 2×2) · ≤ 768 mobile tokens (design at 390) |
| Portrait + project covers | **Drop-in image slots.** Each one shows the Figma placeholder ("ADD PROJECT COVER" / "ADD PORTRAIT" + lily) until a file with the expected name exists: `images/project-1.jpg` … `images/project-6.jpg` (16:11, about 1200px wide) and `images/portrait.jpg`. Add the file and it appears on the site, GitHub Pages included. |
| Email | `mailto:niloofar.haddadi@yahoo.com` |
| LinkedIn | `https://www.linkedin.com/in/niloofar-haddadi/` |
| CV | `files/cv-niloofar-haddadi.pdf` (you copy your PDF into `files/` under this exact name) |
| "View case study" links | Kept with their hover animation, `href="#"` for now |
| Git | Claude commits locally after every step. **You push** with GitHub Desktop, following the teacher's guide *Publicera din portfolio på GitHub Pages*. The repo will be public, so no passwords, keys or private data go in this folder. |

## Steps

Each step ends with a check in the browser (desktop 1440, mobile 390, light and dark) against the Figma frames, then a commit.

- [x] **0. Plan + repo.** This file, `.gitignore`, `git init`, first commit.
- [x] **1. Foundation.** `index.html` skeleton (lang, meta, title, description, Open Graph with `og-image.png`, favicons, font links, landmarks for every section); `css/tokens.css` copied from the Dev Handoff; `css/styles.css` with reset, all "Final/…" text styles as classes, layout container (max 1440, `--page-pad-x`), focus ring, `prefers-reduced-motion`; `js/main.js` theme logic.
- [x] **2. Header / Nav** (Final / Nav). Logo light/dark, Work · About · Contact anchor links with smooth scroll, Light | Dark pill toggle with a sliding highlight and 300 ms colour cross-fade. On mobile the toggle sits on a second row.
- [x] **3. Hero** (Final / Hero). Blurred photo background (light/dark) + veil + bottom fade, rebuilt in CSS from the original Figma photo (`images/hero-photo.jpg`, 94 KB) because the exported `hero-bg-*.jpg` files didn't match the final frames; eyebrow + accent line, H1 name, slogan, intro, primary gradient button (hover: lift + brightness; white in dark mode) and text link; scroll arrow; flower art on the right, stacked under the text on mobile.
- [x] **4. Process** (Sections › Process + Process Stage). Eyebrow, H2 "How ideas bloom", intro, 4 stage cards (Roots, Stem, Bloom, Open). Hover/focus: background to `--c-hover-bg`, radius 20px, icon swaps rest → active, text darkens, 600 ms ease. 4 columns → 2×2 → 1 column.
- [x] **5. Work** (Sections › Work + Project Card). Header row with "View all work", 2-column grid of 6 cards (1 column on mobile) with drop-in cover slots. Hover/focus: cover background to `--c-hover-bg`, lily brightens, pink underline grows from 36px to the full link width, 400 ms ease-out.
- [x] **6. About** (Sections › About + Portrait). Soft tinted band fading at top and bottom; arch portrait (top radius 999px, bottom 28px) with a drop-in slot; lily grows from the bottom on hover (scale 0.12 → 1, opacity 0 → 1, 800 ms ease-out); text, Key competences chips. (The Download CV button and "Get in touch" link were removed later at your request.)
- [x] **7. Contact + Footer.** Large display heading "Let's create something that blooms.", intro, 3 buttons (email, LinkedIn, CV), divider, copyright, Back to top.
- [x] **8. Responsive pass.** Compare every section against the mobile frames (390) and check tablet widths (769–1199) and wide screens (> 1440: content centred, backgrounds full width). No horizontal scroll; touch targets at least 44×44px.
- [x] **9. Final QA.** Light/dark side by side with Figma, every hover/focus animation, keyboard navigation, reduced motion, alt texts, HTML validation, a check that every path is relative and matches the case of a real file, and a last look at SEO text. Once you know your GitHub Pages address, `og:image` gets the full URL (link previews on LinkedIn/Discord need an absolute URL). Then you push with GitHub Desktop and turn on Pages (guide steps 3–4).
