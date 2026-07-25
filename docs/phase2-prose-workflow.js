export const meta = {
  name: 'prints-of-peace-prose',
  description: 'Write the phase-2 prose: bibliography, 168 Part II cells, 5 linear chapters',
  phases: [
    { title: 'Bibliography', detail: 'curate the canonical source list every writer cites from' },
    { title: 'Write', detail: 'one writer per chapter x lens (3 depths each) plus the five linear chapters' },
  ],
}

const ROOT = 'C:/writ/church/Prints_of_Peace'

const VOICE = `
VOICE AND CRAFT (the whole book must sound like one author):
- Quiet, literary, unhurried. Short declarative sentences carrying most of the weight; a longer
  sentence when the thought needs room. No hype, no altar-call pressure, no marketing cadence.
- Concrete before abstract. Begin with a thing — wax, bread, a nail, a ledger, an empty room —
  and let the idea arrive through it. The book's governing image is a seal pressed into
  different materials: one gospel, many faithful impressions. Do not overwork the metaphor;
  once a chapter is enough.
- Honest about disagreement. Where Christians genuinely differ (atonement models, sacraments,
  eschatology, origins), present the main positions fairly and say the disagreement is real.
  Never strawman a skeptic; write objections in their strongest form.
- Historic, creedal, ecumenically generous Christianity. No narrow sectarian scoring.
- Second person sparingly; never bullying. The reader is a guest, not a target.
- Scripture: quote from PUBLIC DOMAIN translations only (KJV, ASV, or WEB), or paraphrase
  closely with the reference. Always give the reference (book chapter:verse) inline in prose.
  Never quote a copyrighted modern translation.
- Never fabricate: no invented quotations, no invented statistics, no invented archaeology.
  When you reach for a source, cite it with the [@key] syntax from the canonical list you are
  given. If the list has no source for a claim, either soften the claim or drop it.
`

const FORMAT = `
FILE FORMAT (the app parses this; keep it exact):
- Frontmatter keys in this order, nothing added or removed:
  chapter, lens, depth, title, cites, status   (Part II cells)
  chapter, title, cites, status                (linear chapters)
- Set status: draft  (the user reviews and flips to final; never write final yourself).
- title: ""  stays empty on cells — the chapter page supplies the heading.
- cites: [key1, key2] must list EXACTLY the keys the body actually uses via [@key].
- Citations: [@key] inline, immediately after the claim they support. They render as numbered
  superscripts linking to the bibliography.
- Callouts available (blockquote whose first line is the marker):
  > [!reflect]  — an invitation to sit with something; use at most one per cell, often none
  > [!dispute]  — "Christians disagree"; use where a live disagreement is presented
  > [!history]  — a primary-source or historical aside
  Use them because the moment calls for it, never as decoration.
- Markdown headings (##) are allowed in core and deep cells and in linear chapters; intro
  cells are too short for headings.
- Do not create, rename, or delete any file; only rewrite the bodies (and cites/status
  frontmatter) of the exact files assigned to you.
`

const DEPTHS = `
THE THREE DEPTHS are different treatments, not one essay at three lengths:
- intro (~350-450 words): the first door in. Story-first, concrete, assumes no background,
  no jargon without immediate explanation, at most one citation. A curious outsider finishes it.
- core (~900-1100 words): the standard reading. The cell's main argument made properly, with
  Scripture engaged directly (quoted or closely paraphrased with references), key terms defined
  in plain words, one or two objections faced honestly. A few citations. Up to two ## headings.
- deep (~1700-2200 words): for the reader who wants to work. Primary texts, historical
  development, named positions and their strongest cases, live disagreements presented fairly,
  citations throughout. Several ## headings. This is where the bibliography earns its place.
`

const CHAPTERS = [
  { dir: '04-creation', slug: 'creation', title: 'Creation',
    theme: 'The world as intended: the goodness of matter, humans as image-bearers, vocation and rest, shalom as the design of things, God as maker rather than mere first cause.' },
  { dir: '05-fracture', slug: 'fracture', title: 'The Fracture',
    theme: 'The fall and what broke: sin as rupture rather than mere rule-breaking, alienation from God, self, others and the earth, death entering, the fracture running through every person and system.' },
  { dir: '06-promise', slug: 'promise', title: 'The Promise',
    theme: 'Covenant, Israel, and waiting: God binds himself to repair what broke — Abraham, exodus, law, temple, prophets, exile, and the long ache of unfulfilled promise.' },
  { dir: '07-incarnation', slug: 'incarnation', title: 'Incarnation',
    theme: 'God arrives: the Word made flesh, Jesus of Nazareth in his life, teaching, healings and table-fellowship, the kingdom announced and enacted.' },
  { dir: '08-cross', slug: 'cross', title: 'The Cross',
    theme: 'The center: crucifixion under Pontius Pilate, what the death of Jesus accomplishes, the main atonement models held together rather than pitted against each other.' },
  { dir: '09-resurrection', slug: 'resurrection', title: 'Resurrection',
    theme: 'Death reversed: the empty tomb, the appearances, Jesus vindicated, resurrection as the firstfruits of a remade world rather than a soul surviving.' },
  { dir: '10-spirit-church', slug: 'spirit-church', title: 'The Spirit & the Church',
    theme: 'What happens now: Pentecost, the Spirit indwelling, the church as the gospel made visible, baptism and table, formation, suffering, and mission between the times.' },
  { dir: '11-new-creation', slug: 'new-creation', title: 'New Creation',
    theme: 'Where it is all going: the return of Christ, judgment as setting right, bodily resurrection, heaven come to earth, the city and the healed creation.' },
]

const LENSES = [
  { key: 'spiritual', def: 'reconciliation with God: new birth, union with Christ, prayer, worship, the Spirit\'s work in a person' },
  { key: 'mental', def: 'truth and the renewed mind: coherence, doctrine, doubt and understanding, how believing works' },
  { key: 'physical', def: 'body, matter, creation restored: healing, food and land, bodily resurrection — this lens stays stubbornly material and never spiritualizes' },
  { key: 'emotional', def: 'the affections: peace, guilt and forgiveness, shame lifted, grief, fear, joy' },
  { key: 'philosophical', def: 'meaning, ethics, epistemology, ontology, the good life, the problem of evil, arguments and objections' },
  { key: 'relational', def: 'reconciliation between people: family, enemy-love, community, justice, social and economic repair' },
  { key: 'historical', def: 'the gospel as event in time: sources, witnesses, first-century context, evidence, reception history' },
]

phase('Bibliography')

const bib = await agent(
  `PROJECT: "Prints of Peace" (${ROOT}) — an interactive book presenting the Christian gospel through
seven lenses. Read ${ROOT}/PLAN.md and ${ROOT}/docs/CONTENT.md first.

YOUR ASSIGNMENT: turn ${ROOT}/content/bibliography.md from a 20-entry seed into the canonical
source list for the whole book. Sixty-one writers are about to write ~190,000 words citing ONLY
keys that exist in this file, so coverage and reality both matter.

Rules:
- ONLY works you are certain exist, by real authors, correctly attributed. Author, full title,
  year. Publisher only if you are certain. NO page numbers, NO DOIs, NO invented editions.
  A missing source is recoverable; a fabricated one poisons the book.
- Target 70-90 entries. Cover, at minimum: biblical scholarship (OT and NT), historical Jesus
  and resurrection scholarship, patristics (Athanasius, Augustine, Irenaeus, the Cappadocians),
  medieval and Reformation theology (Anselm, Aquinas, Luther, Calvin), atonement literature,
  creation and science-faith, philosophy of religion and the problem of evil, spiritual
  formation and prayer, psychology of guilt/shame/grief where it touches faith, justice and
  reconciliation (including Cone, Tutu), eschatology and new creation, and honest skeptics
  (Hume, Nietzsche, Russell, Ehrman) so objections can be cited to their strongest sources.
- Format: keep the existing shape — "# Bibliography", one short note paragraph (rewrite it to
  say these are curated real works, checked in phase 2), then one "## key" section per entry,
  alphabetical by key, citation on the following line. Keys are lowercase author+year, e.g.
  "## wright2003". Keep every existing seed key whose work is real (verify each); fix any that
  are wrong.

Return via your schema: every key with a one-line label ("Author, Short Title (year)").`,
  {
    label: 'bibliography',
    phase: 'Bibliography',
    schema: {
      type: 'object',
      properties: {
        keys: {
          type: 'array',
          items: {
            type: 'object',
            properties: { key: { type: 'string' }, label: { type: 'string' } },
            required: ['key', 'label'],
            additionalProperties: false,
          },
        },
        entryCount: { type: 'number' },
        notes: { type: 'string' },
      },
      required: ['keys', 'entryCount', 'notes'],
      additionalProperties: false,
    },
  },
)

if (!bib || !bib.keys || bib.keys.length < 40) {
  throw new Error('bibliography agent failed or returned too few keys: ' + JSON.stringify(bib && bib.entryCount))
}
log(`bibliography: ${bib.entryCount} entries, ${bib.keys.length} keys`)

const KEYLIST = bib.keys.map((k) => `  ${k.key} — ${k.label}`).join('\n')

const CANON = `
THE CANONICAL SOURCE LIST — you may cite ONLY these keys, with the [@key] syntax:
${KEYLIST}
If a claim needs a source not on this list, soften the claim or drop it. Do not add entries to
the bibliography and do not invent keys.`

phase('Write')

const CELL_SCHEMA = {
  type: 'object',
  properties: {
    chapter: { type: 'string' },
    lens: { type: 'string' },
    filesWritten: { type: 'number' },
    citationsUsed: { type: 'array', items: { type: 'string' } },
    notes: { type: 'string', description: 'max 3 sentences: anything the auditors must know' },
  },
  required: ['chapter', 'lens', 'filesWritten', 'citationsUsed', 'notes'],
  additionalProperties: false,
}

const cellUnits = []
for (const ch of CHAPTERS) for (const lens of LENSES) cellUnits.push({ ch, lens })

const cellWork = cellUnits.map(({ ch, lens }) => () => agent(
  `PROJECT: "Prints of Peace" (${ROOT}) — the gospel refracted through seven lenses. You are a
phase-2 writer producing the finished prose for one lens of one chapter.
${VOICE}
${FORMAT}
${DEPTHS}
${CANON}

YOUR CELL: chapter "${ch.title}" (slug ${ch.slug}) through the ${lens.key} lens.
CHAPTER THEME: ${ch.theme}
YOUR LENS: ${lens.def}

METHOD — in this order:
1. Read ALL 21 brief files in ${ROOT}/content/part2/${ch.dir}/ . The other lenses' briefs tell
   you what does NOT belong to you; the briefs contain explicit hand-off clauses ("leave X to
   the historical lens") that you MUST honor in both directions: cover what is handed to you,
   do not poach what is handed away.
2. Read your three briefs (${lens.key}.intro.md, ${lens.key}.core.md, ${lens.key}.deep.md)
   as your editor's instructions: the angle, the texts, the named positions, the flagged
   boundaries. Follow them. If a brief names a source absent from the canonical list, use the
   nearest canonical source or none.
3. Write the three cells, REPLACING each brief body with finished prose. Keep the frontmatter
   keys and order exactly, update cites: to the keys you actually used, set status: draft.
4. Re-read your three cells together: intro must not be a summary of core, deep must not be a
   longer core. Three doors, one room.

Write only these three files. Then report via your schema.`,
  { label: `write:${ch.slug}/${lens.key}`, phase: 'Write', schema: CELL_SCHEMA },
))

const LINEAR = [
  { file: 'part1/01-one-seal.md', slug: 'one-seal', title: 'One Seal, Many Prints', words: '2200-2800',
    extra: 'This is the front door of the whole book. It must earn a stranger\'s trust in the first page. No widget markers belong in this chapter.' },
  { file: 'part1/02-lenses.md', slug: 'lenses', title: 'The Lenses', words: '1800-2400',
    extra: 'The file contains a line reading exactly ":::print-profile" — an interactive widget mounts there. KEEP that line exactly where the brief places it (after the seven lens portraits), alone on its line with blank lines around it. Write the seven lens portraits so a reader can feel which one presses on them before the widget asks.' },
  { file: 'part1/03-story.md', slug: 'story', title: 'The Story in One Sitting', words: '2500-3200',
    extra: 'The whole narrative — creation, fracture, promise, incarnation, cross, resurrection, Spirit and church, new creation — in plain unhurried language. This is the spine Part II refracts; a reader who reads only this chapter should still have heard the gospel whole. No widget markers.' },
  { file: 'part3/12-whole-print.md', slug: 'whole-print', title: 'The Whole Print', words: '2200-2800',
    extra: 'The file contains a line reading exactly ":::lens-compare". KEEP it exactly where the brief places it, alone with blank lines around it. The chapter argues the lenses are one gospel, not seven, and shows how each corrects the others\' distortions.' },
  { file: 'part3/13-pressing-in.md', slug: 'pressing-in', title: 'Pressing In', words: '1800-2400',
    extra: 'Response without pressure: distinct, honest paths for the seeker, the new believer, and the long-time Christian. The book ends with an open door, not a corner.' },
]

const linearWork = LINEAR.map((l) => () => agent(
  `PROJECT: "Prints of Peace" (${ROOT}) — the gospel refracted through seven lenses. You are a
phase-2 writer producing the finished prose for one of the five LINEAR chapters (no lens or
depth variants — one file, read by everyone).
${VOICE}
${FORMAT}
${CANON}

YOUR CHAPTER: "${l.title}" (slug ${l.slug}) — the file ${ROOT}/content/${l.file}.
Length: ${l.words} words. ${l.extra}

METHOD:
1. Read ${ROOT}/PLAN.md for the book's shape, then your file's current body — it is a
   section-by-section outline from phase 1. Follow its structure unless a section plainly
   fights the chapter; you may merge or reorder sections where the prose demands it.
2. Read ${ROOT}/content/part1/01-one-seal.md and 03-story.md briefs (and 02) even if they are
   not yours, so the three Part I chapters do not repeat each other's material.
3. Replace the outline body with finished prose. Keep the linear frontmatter shape (chapter,
   title, cites, status), update cites: to keys actually used, set status: draft. ## headings
   are yours to choose — they need not match the brief's headings.

Write only your one file. Then report via your schema.`,
  { label: `write:${l.slug}`, phase: 'Write', schema: {
    type: 'object',
    properties: {
      chapter: { type: 'string' },
      filesWritten: { type: 'number' },
      citationsUsed: { type: 'array', items: { type: 'string' } },
      notes: { type: 'string' },
    },
    required: ['chapter', 'filesWritten', 'citationsUsed', 'notes'],
    additionalProperties: false,
  } },
))

const results = await parallel([...cellWork, ...linearWork])
const done = results.filter(Boolean)
log(`writers finished: ${done.length}/${results.length} reported`)

return {
  bibliography: { entries: bib.entryCount, notes: bib.notes },
  cells: results.slice(0, cellUnits.length).filter(Boolean).length,
  linear: results.slice(cellUnits.length).filter(Boolean).length,
  failed: results.length - done.length,
  notes: done.map((r) => r.notes).filter((n) => n && n.length > 5),
}
