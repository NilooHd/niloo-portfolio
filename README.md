# Niloo Portfolio

One-page portfolio for Niloofar Haddadi, built in semantic HTML and plain CSS from the Figma file
*Niloo-Portfolio-2026 › Moodboard* (03 Final Design, 04 Components, 05 Dev Handoff).
The only JavaScript is the Light/Dark theme toggle.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page |
| `css/tokens.css` | Design tokens, copied unchanged from Figma › 05 Dev Handoff |
| `css/styles.css` | All styles, in sections that follow the Figma components |
| `js/main.js` | Light/Dark toggle (remembers the choice, follows the system on the first visit) |
| `images/` | Logo, flowers, icons, hero photo, grain textures, favicons, link-preview image |
| `files/cv-niloofar-haddadi.pdf` | CV used by the "Download CV" and "See my CV" buttons |
| `PLAN.md` | The build plan and decisions |

## Adding your images

Put a file with exactly this name (lowercase `.jpg`) into `images/`. It replaces the
placeholder automatically, with no code changes:

| Where | File | Size |
|---|---|---|
| Work › Brand Identity | `images/project-1.jpg` | landscape, 16:11, about 1200 px wide |
| Work › Editorial Design | `images/project-2.jpg` | same |
| Work › Mobile App | `images/project-3.jpg` | same |
| Work › Landing Page | `images/project-4.jpg` | same |
| Work › Website Redesign | `images/project-5.jpg` | same |
| Work › For fun | `images/project-6.jpg` | same |
| About › Portrait | `images/portrait.jpg` | portrait, about 920 × 1120 px |

Until a file is added, the browser console shows a "404" for it. That is expected and
visitors don't see it.

## Still to do

- "View case study", "See more" and "View all work" point to `#`. Replace with real links
  in `index.html` when the case studies exist.
- Link previews (Discord, LinkedIn): when the site is live, change
  `<meta property="og:image" content="images/og-image.png">` in `index.html` to the full
  address, e.g. `https://USERNAME.github.io/niloo-portfolio/images/og-image.png`.

## Publishing

Follow the course guide *Publicera din portfolio på GitHub Pages*: commit and push with
GitHub Desktop, then in the repository's Settings › Pages choose *Deploy from a branch*,
branch `main`, folder `/ (root)`.
