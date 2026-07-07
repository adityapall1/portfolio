# Aditya Pall — Portfolio

A static portfolio site: plain HTML, CSS, and a little vanilla JavaScript.
No framework, no build step — open `index.html` in a browser and it works.

## Files

```
portfolio/
├── index.html                    # main single-page site (all sections)
├── projects/
│   ├── recall.html               # Recall case study (flagship)
│   ├── ai-file-explorer.html     # AI File Explorer case study
│   └── local-loop.html           # Local Loop case study
├── css/style.css                 # all styling (colors/fonts at the top)
├── js/main.js                    # scroll animations, nav highlight
├── favicon.svg                   # browser-tab icon
├── resume.pdf                    # ⚠ PLACEHOLDER — replace with your resume
└── README.md
```

## Things to do before sharing the site

1. **Replace `resume.pdf`** with your real resume (keep the filename and all
   the buttons keep working).
2. **Certifications section** (`index.html`, search for `CERTIFICATIONS`):
   the two cards are visible placeholders that say
   `[Your certification name]`. Fill them in or delete the whole
   `<section>` — don't ship the placeholders.
3. **Recall GitHub link**: the card and case study currently point at
   `github.com/adityapall1` (your profile). Search both files for `TODO`
   and point the links at the actual repo when it's public.

## How to edit things

### Text / content
Everything is plain HTML. Open `index.html` (or a file in `projects/`),
find the section — each one is marked with a banner comment like
`<!-- ===== PROJECTS ===== -->` — and edit the text in place.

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

### Add an experience entry
Copy an `<article class="xp-item reveal">…</article>` block in the
Experience section. Newest roles go first.

### Animations
Elements with `class="reveal"` fade in as they scroll into view
(`js/main.js`). To pin one element, delete its `reveal` class. To turn
animations off everywhere, delete the `.reveal` rules in `style.css`
(section 12) — the JS handles their absence gracefully. Visitors with
"reduce motion" enabled in their OS never see the animations.

### The architecture diagram
The Recall diagram is inline SVG (in `index.html` and
`projects/recall.html` — two copies, so edit both). Labels are plain
`<text>` elements; box positions are `x/y/width/height` on the
`<rect>` elements.

## Publishing

Any static host works — drag the folder into
[Netlify Drop](https://app.netlify.com/drop), or push to GitHub and enable
GitHub Pages, or `vercel deploy`. There is nothing to build.
