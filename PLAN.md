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
    spiritual.simple.md
    spiritual.deep.md
    mental.simple.md
    ...                            # per-cell files: <lens>.<depth>.md
  part3/12-whole-print.md
bibliography.md                    # shared; cells cite by key
```

## Status

- [x] Concept, audience, interactivity, lenses, TOC, stack decided
- [ ] App scaffold with placeholders (phase 1)
- [ ] Polished content + bibliography (phase 2)
