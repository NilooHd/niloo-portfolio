# Niloo Portfolio

One-page portfolio for Niloofar Haddadi, built in semantic HTML and plain CSS from the Figma file
*Niloo-Portfolio-2026 › Moodboard* (03 Final Design, 04 Components, 05 Dev Handoff).

## Living details (added beyond the Figma file)

- The hero flower sways like a brush in the wind (stem from the ground, head follows a moment later),
  and leans away from the mouse when it comes near.
- Pollen floats up around the flower; it glows in dark mode. (The fixed sparkle dots of the
  original drawing were left out of the stem layer, so only moving pollen remains.)
- Clicking empty space releases a few round petals and pollen dots.
- Sections bloom in as you scroll; the lily icons grow once when they appear (on phones they stay
  grown, and the portrait lily appears by itself, since phones can't hover).

Everything is turned off for visitors who choose "reduce motion" in their system settings.
`js/main.js` holds the theme toggle and these effects (the Dev Handoff planned JS for the toggle only).

## Layout grid

The same grid as the Figma grid styles **Grid/Desktop · 12 columns** and **Grid/Mobile · 4 columns**,
which are applied to the final frames (03 Final Design). The numbers live in the Figma variables
`grid/columns`, `grid/gutter` and `page/pad-x` (Final · Layout) and in `css/tokens.css`
(`--grid-columns`, `--grid-gutter`, `--page-pad-x`):

| | Columns | Gutter | Side margin |
|---|---|---|---|
| Desktop (1440) | 12 | 24px | 102px |
| Tablet (769-1439) | 12 | 24px | shrinks with the window, 102 → 40px |
| Mobile (≤ 768) | 4 | 16px | 24px (as in the Figma mobile frames) |

Sections with columns use real CSS Grid (`.grid` in `css/styles.css`), so you can see the
columns in Chrome DevTools › Elements › Layout › Grid: the hero (text on columns 1-6, flower
from 7), the process cards (3 columns each → 2×2 on tablet → stacked), the project cards
(6 columns each, one per row on mobile), About and the case study rows (image or heading on
1-5, text on 7-12, stacked below 1024px) and the case study gallery.

The Light/Dark toggle is the last item of the navigation. On phones narrower than 600px there
is no room for it in the header row, so it sits in the footer instead.

## Files

| Path | What it is |
|---|---|
| `index.html` | The home page |
| `bloomories.html` | Bloomories case study (Figma: Case Study · Bloomories) |
| `css/tokens.css` | Design tokens, copied unchanged from Figma › 05 Dev Handoff |
| `css/styles.css` | All styles, in sections that follow the Figma components |
| `js/main.js` | Light/Dark toggle (remembers the choice, follows the system on the first visit) and the living details |
| `images/` | Logo, flowers, icons, hero photo, grain textures, favicons, link-preview image |
| `files/cv-niloofar-haddadi.pdf` | CV used by the "See my CV" button (Contact) |
| `PLAN.md` | The build plan and decisions |

## Adding your images

Put a file with exactly this name (lowercase `.jpg`) into `images/`. It replaces the
placeholder automatically, with no code changes:

| Where | File | Size |
|---|---|---|
| Work › Bloomories | `images/project-1.jpg` (added: made from the prototype screens) | landscape, 16:11, about 1200 px wide |
| Work › Editorial Design | `images/project-2.jpg` | same |
| Work › Mobile App | `images/project-3.jpg` | same |
| Work › Landing Page | `images/project-4.jpg` | same |
| Work › Website Redesign | `images/project-5.jpg` | same |
| Work › For fun | `images/project-6.jpg` | same |
| About › Portrait | `images/portrait.jpg` (added) | portrait, about 920 × 1120 px |

Until a file is added, the browser console shows a "404" for it. That is expected and
visitors don't see it.

### Bloomories case study (`bloomories.html`)

Opened from the first project card (its image and "View case study"). All 14 images are in
place: screens captured from the final Bloomories prototype (the dark "jungle" version) and
arranged on its own background; the colour, flower-type, typography and icon boards use the
prototype's own colours, flower types, fonts (Fraunces, DM Sans) and icons. To replace one,
save a new file with the same name:

| Slot | File |
|---|---|
| Hero image (wide, 1236 × 620) | `images/bloomories-hero.jpg` |
| Key visual / style guide (1236 × 480) | `images/bloomories-key-visual.jpg` |
| Section banner (1236 × 480) | `images/bloomories-banner.jpg` |
| Garden, Plant a memory, Memory card, I need a moment (598 × 380) | `images/bloomories-garden.jpg`, `-plant-a-memory.jpg`, `-memory-card.jpg`, `-i-need-a-moment.jpg` |
| Colours & feelings, Flower types, Typography, Icons (598 × 380) | `images/bloomories-colours-and-feelings.jpg`, `-flower-types.jpg`, `-typography.jpg`, `-icons.jpg` |
| User flow, Prototype detail (598 × 380) | `images/bloomories-user-flow.jpg`, `-prototype-detail.jpg` |
| Process collage / mockups (1236 × 480) | `images/bloomories-process.jpg` |

Use about twice those sizes for sharp images on high-resolution screens.

## Still to do

- "View case study", "See more" and "View all work" point to `#`. Replace with real links
  in `index.html` when the case studies exist.

## Live site

https://niloohd.github.io/niloo-portfolio/ (link previews and the canonical URL in
`index.html` point here; update them if the repository is ever renamed).

## Publishing

Follow the course guide *Publicera din portfolio på GitHub Pages*: commit and push with
GitHub Desktop, then in the repository's Settings › Pages choose *Deploy from a branch*,
branch `main`, folder `/ (root)`.
