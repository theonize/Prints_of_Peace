# Prints of Peace — Plan

Interactive webapp book: the Christian gospel refracted through many lenses.
Metaphor: **one seal, many prints** — one gospel, many faithful impressions.

## Decisions

- **Audience:** layered — seeker, new believer, mature Christian. Reader chooses depth/lens; no single assumed reader.
- **Interactivity model:** linear book spine + per-chapter **lens switcher** + **depth dial** (simple → deep) + sprinkled interactive moments (reflection prompts, visualizations, comparisons).
- **Lenses (7):**
  1. Spiritual — reconciliation with God, new birth, worship
  2. Mental / Intellectual — truth, coherence, renewed mind
  3. Physical — body, healing, resurrection, creation restored
  4. Emotional — peace, forgiveness, shame lifted, joy
  5. Philosophical — meaning, ethics, epistemology, the good life
  6. Relational / Social — reconciliation with people, community, justice
  7. Historical — the gospel as event: cross, empty tomb, evidence
- **Structure:** Option 2 — narrative chapters, each viewable through any lens (full matrix).
- **Stack:** Vite + React, fully static. Content as markdown files, one file per (chapter × lens × depth) cell. Lens/depth state client-side; print-profile in localStorage. No backend.
- **Build strategy:** two phases —
  1. Scaffold agent: app + navigation + lens/depth machinery, placeholder content in every cell.
  2. Content agent: polished prose per cell, with bibliography/citations.

## Table of Contents

### Part I — Foundations (linear; no lens switching yet)
1. **One Seal, Many Prints** — what "gospel" means; why one message has many faithful formulations; how to read this book.
2. **The Lenses** — introduction to the 7 facets. Interactive: reader explores/ranks resonance → "print profile" seeds default lens.
3. **The Story in One Sitting** — the whole gospel narrative in miniature, plain language. The spine Part II expands.

### Part II — The Story, Refracted (each chapter × 7 lenses × depth dial)
4. **Creation** — the world as intended
5. **The Fracture** — fall, sin, what broke
6. **The Promise** — covenant, Israel, waiting
7. **Incarnation** — God arrives
8. **The Cross** — the center
9. **Resurrection** — death reversed
10. **The Spirit & the Church** — what happens now
11. **New Creation** — where it's all going

### Part III — Integration
12. **The Whole Print** — facets recombined. Interactive: side-by-side lens comparison of the cross.
13. **Pressing In** — response, next steps, per-audience paths.

Matrix note: 8 narrative chapters × 7 lenses. Thin cells (e.g., Physical × The Promise) are allowed to be short — not every cell owes equal weight.

## Content Layout (proposed)

```
content/
  part1/01-one-seal.md            # linear chapters: single file
  part2/04-creation/
    spiritual.intro.md
    spiritual.core.md
    spiritual.deep.md
    ...                            # per-cell files: <lens>.<depth>.md
  part3/12-whole-print.md
bibliography.md                    # shared; cells cite by key
```

## Phase 1 Scaffold Spec (for the scaffold agent)

### Routing
- Hash or history routing, shareable URLs: `/chapter/<slug>?lens=<lens>&depth=<depth>`
- Chapter slugs: `one-seal`, `lenses`, `story`, `creation`, `fracture`, `promise`, `incarnation`, `cross`, `resurrection`, `spirit-church`, `new-creation`, `whole-print`, `pressing-in`
- Lens keys: `spiritual`, `mental`, `physical`, `emotional`, `philosophical`, `relational`, `historical`
- Depth keys: `intro` | `core` | `deep` (3 levels)

### Lens & depth behavior
- **Sticky lens:** chosen lens persists across chapter navigation (and in localStorage) until changed.
- **Sticky depth:** same. Defaults: lens from print-profile (ch. 2) if set, else `spiritual`; depth `core`.
- **Missing/thin cell fallback:** if a cell file is absent, show the `core` depth of that lens; if the lens has no content for that chapter, show a brief "this print is faint here" note plus links to the two nearest lenses. Never a blank page.
- Part I and Part III chapters are single-file, no lens/depth controls (controls hidden there).

### Content cell schema
One markdown file per Part II cell: `content/part2/<nn>-<slug>/<lens>.<depth>.md`

```yaml
---
chapter: creation        # slug
lens: physical
depth: core              # intro | core | deep
title: ""               # optional cell-level heading override
cites: [wright2008, bauckham2006]   # keys into bibliography
status: placeholder      # placeholder | draft | final
---
```

Body: markdown. Inline citation syntax `[@wright2008]` → rendered as superscript link into the bibliography page. `bibliography.md` holds entries keyed `[^wright2008]:`-style or a simple `## wright2008` heading per entry — scaffold agent picks one and renders it; phase 2 fills entries.

### Placeholder format (phase-2 contract)
Every Part II cell file exists from day one with `status: placeholder` and a body containing a **content brief**: 2–4 sentences stating what this cell should cover (chapter theme × lens angle × depth). Phase-2 agent replaces body + flips status; app may badge non-final cells subtly in dev builds.

### Interactive components (phase 1 builds these two; others deferred)
- **PrintProfile** (ch. 2): reader rates/ranks the 7 lenses (simple drag-rank or 1–5 stars); result saved to localStorage; sets default lens.
- **LensCompare** (ch. 12): side-by-side view of two user-chosen lenses for The Cross chapter, synchronized depth.
- Reflection prompts: simple styled blockquote component (`> [!reflect]`-style marker in markdown), non-persistent.

### Design direction
Quiet, book-like, typography-first. Warm paper tones, generous margins, serif body. The lens switcher is the signature UI element — make it feel like turning a prism or pressing a seal, not a nav tab bar. Subtle per-lens accent color. Light/dark both. No dashboard chrome, no card grids.

### Definition of done (phase 1)
- `npm run dev` and `npm run build` work; static output deployable anywhere.
- All 13 chapters navigable; all 8×7×3 = 168 Part II cells present as placeholder briefs.
- Lens/depth sticky + URL-driven; fallbacks work; PrintProfile and LensCompare functional.

## Phase 1 outcome

Built and verified. `npm run dev`, `npm run build`, `npm test`, and `npm run check:content`
all pass; the production build serves from a relative base, so `dist/` deploys anywhere.
All 168 Part II cells, the five linear chapters, and a 20-entry seed bibliography exist,
each cell carrying a content brief for phase 2.

Decisions taken while building, beyond what the spec above fixed:

- **Hash routing** rather than history routing, so the built site needs no server rewrite
  rules and works under any subpath. Verified against a GitHub Pages style project path:
  the build serves unchanged from `/Prints_of_Peace/`. (It does need HTTP — browsers refuse
  ES modules from `file://` — which matters only if you were to open `dist/` off disk.)
- **Seal marks** — each lens has an explicit `mark` glyph in the registry. Philosophical
  takes phi so it and Physical are not both a P.
- **Citations** are written `[@key]`, rewritten to a `cite:` link, and rendered as a
  numbered superscript into `bibliography.md`, whose entries are `## key` headings.
  The renderer's URL sanitiser is given an explicit exception for that one scheme.
- **Fallback ladder** — asked-for cell, then `core` of the same lens, then any depth of
  that lens, then the "this print is faint here" page with the two nearest lenses.
  Both fallback steps were tested by removing cells and restoring them.
- **Status chips** — `placeholder` and `draft` cells are labelled quietly in all builds,
  not only in dev. A reader should never mistake a brief for the chapter.
- **Verification** — `scripts/check-content.mjs` checks every expected file against the
  registries and flags briefs that drift from the phase-2 contract; `npm test` covers the
  frontmatter, segmentation, and citation rules with Node's built-in runner.
- **Authoring guide** — `docs/CONTENT.md` is the contract phase 2 writes against.
- **Deployment** — `.github/workflows/pages.yml` publishes to GitHub Pages on push to
  `main`, gated on `check:content`, `test` and `build`. Pages must be switched to the
  "GitHub Actions" source once by hand; the workflow cannot do it, because the
  `enablement` option needs a personal access token rather than `GITHUB_TOKEN`.

An adversarial review (independent reviewers across state, content pipeline, components,
build and accessibility, each finding then handed to a skeptic told to refute it) raised 36
findings; 12 survived and collapsed to seven real defects, all fixed. The lesson worth
keeping: two of them were invisible from `npm run dev`, because StrictMode's double-invoked
effects hid a broken citation anchor and caused a URL bug that production does not have.
**Check reader-facing behaviour against `npm run build` and `npm run preview`, not only the
dev server.**

Known follow-up: all content is inlined into one JS bundle (610 kB, 196 kB gzipped, of
which content is 185 kB). That is comfortable now. When phase-2 prose pushes content past
roughly a megabyte, switch `content.js` to a non-eager glob and load per chapter.

## Phase 2 — where we left off (2026-07-25)

The prose is being written by a workflow of 62 agents: one bibliography curator, then 56
cell-writers (one per chapter × lens, writing all three depths) and 5 linear-chapter
writers, every one citing only keys from the curated bibliography. The first flight hit
the session usage limit partway (resets 10:50am America/Chicago) and was committed as it
stood (969d05b).

**Done** — the 90-entry bibliography; all 42 cells of Creation and The Fracture; The
Promise except the historical core/deep; parts of Incarnation; three Cross intros.
77 of 173 documents are drafts; 96 are still briefs. Everything on disk passes
`check:content` including the citation gate, and the build is green.

**To resume the writing**, re-invoke the same workflow run — completed writers replay
from cache, the 42 interrupted ones re-run live (partially-written cells get fully
rewritten by their writer, which is correct):

    Workflow({
      scriptPath: "C:\\Users\\finge\\.claude\\projects\\C--writ-church-Prints-of-Peace\\c3214f94-8e1b-4b18-bd59-248b7fab2945\\workflows\\scripts\\prints-of-peace-prose-wf_2481f15f-d75.js",
      resumeFromRunId: "wf_2481f15f-d75"
    })

The script itself is preserved in-repo at `docs/phase2-prose-workflow.js`. If the session
directory above is gone, launch it fresh from that copy — writers are idempotent per cell,
so re-running completed cells merely rewrites them; to avoid even that, delete the
already-drafted units from the `CHAPTERS`/`LENSES` cross product (or the `LINEAR` list)
before relaunching. The list of still-unwritten units is exactly the set of files whose
frontmatter still reads `status: placeholder`.

**After the writing completes**: run `check:content` + `npm test` + `npm run build`,
spot-check pages against `npm run preview` (not the dev server — see the StrictMode
lesson above), then run the audit pass (one auditor per lens reading its 24 cells for
arc/repetition/lens-drift, plus one for the five linear chapters), then commit.

**Bundle note**: at 45% written the bundle is already 1.07 MB (372 kB gzipped). The
lazy-loading switch in "Known follow-up" below should happen once the writing finishes.

## Status

- [x] Concept, audience, interactivity, lenses, TOC, stack decided
- [x] App scaffold with placeholders (phase 1)
- [x] Bibliography (90 entries, curated)
- [~] Polished content: 77/173 documents drafted (phase 2, in flight — see above)
- [ ] Lens-arc audit pass over the finished prose
- [ ] Lazy per-chapter content loading (bundle past 1 MB)
- [ ] User review: flip approved cells from draft to final
