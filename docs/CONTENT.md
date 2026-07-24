# Writing content for Prints of Peace

Everything the book says lives in `content/`. The app reads that tree at build time —
there is no database and no CMS. Add a file, and it appears; break the frontmatter, and
`npm run check:content` says so.

## Where files go

```
content/
  part1/01-one-seal.md         Part I: linear chapters, one file each
  part1/02-lenses.md
  part1/03-story.md
  part2/04-creation/           Part II: one file per lens x depth
    spiritual.intro.md
    spiritual.core.md
    spiritual.deep.md
    mental.intro.md
    ...                        7 lenses x 3 depths = 21 files per chapter
  part3/12-whole-print.md      Part III: linear again
  part3/13-pressing-in.md
  bibliography.md              shared; cited by key from anywhere
```

Chapter directories, lens keys and depth keys are fixed by the registries in
`src/book/` (`chapters.js`, `lenses.js`, `depths.js`). Renaming one means migrating
both sides — the filename, the frontmatter, and any URL people may have shared.

Lens keys: `spiritual`, `mental`, `physical`, `emotional`, `philosophical`, `relational`, `historical`.
Depth keys: `intro`, `core`, `deep`.

## Frontmatter

Part II cells:

```yaml
---
chapter: creation        # the chapter slug, no number
lens: physical
depth: core
title: ""               # optional heading override; usually left empty
cites: [wright2003]      # keys into bibliography.md
status: placeholder      # placeholder | draft | final
---
```

Linear chapters (Parts I and III) drop `lens` and `depth` and name themselves:

```yaml
---
chapter: one-seal
title: "One Seal, Many Prints"
cites: []
status: placeholder
---
```

The parser is deliberately small: flat `key: value` pairs, optional quotes, and
inline `[a, b]` lists. Nothing nested, no multi-line strings.

### status

- `placeholder` — the body is a brief describing what belongs here. The app shows a
  quiet "Brief" chip above it so no reader mistakes it for the chapter.
- `draft` — real prose, still being worked. Shown with a "Draft" chip.
- `final` — no chip. The reader sees only the writing.

Phase 2 replaces a brief with prose and moves the status along. Nothing else changes.

## The three markdown extensions

Ordinary markdown works everywhere (headings, lists, tables, emphasis, code). Three
additions carry the interactive parts of the book.

**Citations.** Write `[@bauckham2006]` inline. It renders as a numbered superscript
linking to that entry in the bibliography. Numbering is per page, in order of first
appearance. Add the key to the file's `cites:` list too, so the source is greppable
without parsing prose.

**Callouts.** A blockquote whose first line is a marker:

```markdown
> [!reflect]
> Where does this land on you, before you decide whether you agree?
```

Kinds: `reflect` ("Sit with this"), `note`, `aside`, `history` ("In the record"),
`dispute` ("Christians disagree"). Unknown kinds fall back to `note`.

**Widgets.** A line that is exactly `:::name`, alone, with blank lines around it,
mounts an interactive component:

- `:::print-profile` — the lens-rating instrument. Belongs in Chapter 2 only.
- `:::lens-compare` — the two-print side-by-side reader. Belongs in Chapter 12 only.

A widget name the app does not know renders as a small note rather than breaking the
page. Markers inside fenced code blocks are left alone.

## Thin cells are allowed

Some prints press faintly on some chapters. A short, honest cell beats a padded one.
If a cell should not exist at all, delete the file: the app degrades in steps — it
falls back to another depth of the same lens, and failing that shows a "this print is
faint here" page pointing at the two nearest lenses. It never shows a blank page.

## Checks

```bash
npm run check:content   # every expected file present, frontmatter agrees with its path
npm test                # the parsing and segmentation rules themselves
npm run dev             # read it
```

`check:content` also warns (without failing) when a `placeholder` body runs longer
than a brief should, or uses headings and lists where prose was expected.
