# Aditya Pall — Portfolio

A static portfolio site: plain HTML, CSS, and a little vanilla JavaScript.
No framework, no build step — open `index.html` in a browser and it works.

## Files

```
portfolio/
├── index.html                     # main single-page site (all sections)
├── projects/
│   ├── recall.html                # Recall case study (flagship)
│   ├── leash.html                 # Leash case study
│   ├── backtesting-engine.html    # Quantitative Backtesting Engine case study
│   ├── bw-client-tracker.html     # BW Client Tracker case study
│   ├── ai-file-explorer.html      # AI File Explorer case study
│   ├── product-matching.html      # Grocery Product-Matching Pipeline case study
│   └── rail-navigator.html        # European Rail Navigator case study
├── css/style.css                  # all styling (colors/fonts at the top)
├── js/main.js                     # scroll animations, nav highlight
├── favicon.svg                    # browser-tab icon
├── master_resume.tex              # source of truth for site content
├── resume.pdf                     # the downloadable resume
└── README.md
```

## Keeping it in sync

`master_resume.tex` is the content source of truth. When a project, role, or
skill changes there, mirror it into `index.html` (card + section) and the
matching page in `projects/`.

Two things live on the site but *not* on the resume, so don't delete them
when syncing:

- the **Certifications** section (`index.html`, `id="certifications"`), and
- the case-study prose in `projects/`, which is longer-form than any bullet.

**Recall GitHub link**: the card and case study point at
`github.com/adityapall1` (the profile). Point them at the actual repo when
it's public.

## How to edit things

### Text / content

Everything is plain HTML. Open `index.html` (or a file in `projects/`),
find the section by its `id` — in page order: `education`, `projects`,
`experience`, `leadership`, `skills`, `certifications`, `contact` — and
edit the text in place. The nav links are listed in the same order; keep
the two in sync so the scroll-spy highlight tracks correctly.

### Colors and fonts

Top of `css/style.css`, the `:root` block. Every color on the site comes
from those variables, so changing `--accent` re-themes buttons, tags,
links, and the diagram border in one edit. Fonts load from Google Fonts
(the `<link>` in each HTML file's `<head>`); if you change families,
update both the `<link>` and the `--font-*` variables.

### Add a project card

In `index.html`, copy one of the half-width
`<article class="project-card reveal">…</article>` blocks and edit it.
For a new case-study page, duplicate one of the files in `projects/`,
rename it, and update its text — then point the card's
"Read more →" link at it.

Keep the half-width cards in even numbers: the grid is two columns, and
the three `project-card--featured` cards (Recall, Leash, Backtesting Engine) each
span the full width. An odd count leaves a gap in the last row.

### Add an experience entry

Copy an `<article class="xp-item reveal">…</article>` block in the
Experience section. Newest roles go first. The Leadership section reuses
the same `xp-item` markup.

### Animations

Elements with `class="reveal"` fade in as they scroll into view
(`js/main.js`). To pin one element, delete its `reveal` class. To turn
animations off everywhere, delete the `.reveal` rules in `style.css`
(section 12) — the JS handles their absence gracefully. Visitors with
"reduce motion" enabled in their OS never see the animations.

### The architecture diagrams

Three inline SVGs are duplicated between `index.html` and their case-study
pages, so edit both copies:

- the Recall architecture diagram (`projects/recall.html`), marker id `arr`
- the Leash architecture diagram (`projects/leash.html`), marker id `arrl`
- the backtest pipeline diagram (`projects/backtesting-engine.html`),
  marker id `arrq`

The BW Client Tracker data diagram (marker id `arrbw`) lives only on
`projects/bw-client-tracker.html`, since its card on `index.html` is
half-width and has no diagram.

Labels are plain `<text>` elements; box positions are `x/y/width/height`
on the `<rect>` elements. The marker ids must stay unique on `index.html`,
since the three featured diagrams share that page. Keep `arrbw` distinct
too, in case the BW diagram moves back.
