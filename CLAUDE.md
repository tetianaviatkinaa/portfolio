# Portfolio site: project core

Personal portfolio for Tetiana Viatkina, product designer (about 2 years of experience), used for a job search. Keep it minimal, clear and up to date.

## Stack
- Astro (static site), TypeScript, plain CSS with design tokens. No Tailwind.
- Fonts are self-hosted via Fontsource (`@fontsource-variable/geist`, `@fontsource-variable/geist-mono`). No Google Fonts or CDN.
- Tokens live in `src/styles/tokens.css`.
- Case studies are Markdown/MDX files in `src/content/work/`.
- Deploy: Vercel or Netlify from the `main` branch.
- No heavy animation. Subtle transitions only. Respect `prefers-reduced-motion`.

## Pages
- Header nav on every page: name (links home), About, Experiments.
- `/` Home: short intro, "Copy email" (primary) and "Read my CV" (secondary) buttons, case studies, footer.
- `/work/[slug]` Full case study pages.
- `/about` About (optional photo, short story, stack, CV link).
- `/experiments` Side projects and experiments.
- Footer with contacts on every page (email, CV, LinkedIn, X, Threads as needed).

## Typography
- Geist Sans for everything. Geist Mono for small labels, dates and metadata.
- Body 16-18px, line height about 1.6, max line length about 65 characters.
- Headings: tight, medium weight. No more than 3 sizes on a page.

## Color tokens (PROVISIONAL, confirm exact values)
Define as CSS variables on `:root`. Light theme first, dark theme optional later.
- `--bg`: warm off-white, `#F3F3F2` (confirmed).
- `--text`: near black, about `#0C0C0C`.
- `--text-muted`: mid grey, `#6B6863` (confirmed, ~5.0:1 on `--bg`).
- `--border`: very light line, about `#E3E1DD`.
- One accent color at most, used only for links and focus states. Not chosen yet.

## Layout rules
- One centered content column, max width about 720-960px, generous whitespace.
- Intro is a centered column with left-aligned text ("Hi, I'm Tetiana..." as a short 2-3 sentence presentation), buttons below.
- "Copy email" copies the address, shows "Copied" and announces it to screen readers. If copying fails, show the address.
- Case studies: single vertical column, one large card per project (image, title, one-line description, role). The whole card opens the case study. Show the one-liner by default, never only on hover.
- `/experiments`: 2-column grid of smaller cards, 1 column on mobile.
- `/about`: stack as a row of tool icons under a small "Stack" label with a thin divider line.

## Content rules
- Homepage shows 2-4 strongest case studies. Everything else goes on `/experiments` or is cut.
- Every case study starts with a summary: what it was, my role, timeline, tools, result in 1-2 lines. Then problem, 2-3 key decisions with tradeoffs, final design, outcome or learning.
- Never invent metrics. If there are no numbers, state what was learned or what would be tested next.
- Label concept and side projects honestly. The vibe-coded Graphenly landing page is an experiment only, shown after its image placeholders are filled in.
- Check NDA before publishing any work project.

## Quality bar
- Looks good and reads well on mobile first.
- Accessible: semantic HTML, alt text, visible focus, sufficient contrast.
- Fast: optimized images, no layout shift.
- No template look: avoid generic gradient orbs, glow effects and stock AI-landing-page patterns.

## Working agreement for Claude
- Plan first, then make small changes. Ask before adding new dependencies.
- Keep all design decisions in tokens (CSS variables), not hard-coded values.
- Do not write placeholder lorem ipsum into committed content; mark unfinished sections clearly with TODO.
