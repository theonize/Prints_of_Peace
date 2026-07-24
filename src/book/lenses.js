// The seven prints. Keys are the contract shared with content filenames,
// frontmatter, and URLs — never rename one without migrating content/.
//
// `mark` is the glyph struck into the seal. Philosophical takes phi so that it
// and Physical stay distinguishable at a glance.

export const LENSES = [
  {
    key: 'spiritual',
    label: 'Spiritual',
    mark: 'S',
    line: 'Reconciliation with God',
    blurb: 'New birth, union with Christ, prayer and worship — the gospel as what happens between a person and God.',
    neighbors: ['emotional', 'mental'],
  },
  {
    key: 'mental',
    label: 'Mental',
    mark: 'M',
    line: 'Truth and the renewed mind',
    blurb: 'Coherence, doctrine, doubt and understanding — the gospel as something a mind can hold and be changed by.',
    neighbors: ['philosophical', 'spiritual'],
  },
  {
    key: 'physical',
    label: 'Physical',
    mark: 'P',
    line: 'Body, matter, creation restored',
    blurb: 'Healing, food and land, the resurrection of the body — the gospel as good news for material things.',
    neighbors: ['historical', 'emotional'],
  },
  {
    key: 'emotional',
    label: 'Emotional',
    mark: 'E',
    line: 'Peace, forgiveness, joy',
    blurb: 'Guilt lifted, shame answered, grief and fear met — the gospel as it lands on the affections.',
    neighbors: ['spiritual', 'relational'],
  },
  {
    key: 'philosophical',
    label: 'Philosophical',
    mark: 'Φ',
    line: 'Meaning, ethics, the good life',
    blurb: 'Ontology, epistemology, the problem of evil — the gospel as a claim about how reality is arranged.',
    neighbors: ['mental', 'historical'],
  },
  {
    key: 'relational',
    label: 'Relational',
    mark: 'R',
    line: 'Reconciliation with people',
    blurb: 'Family, enemy-love, community and justice — the gospel as repair between human beings.',
    neighbors: ['emotional', 'philosophical'],
  },
  {
    key: 'historical',
    label: 'Historical',
    mark: 'H',
    line: 'The gospel as event',
    blurb: 'Witnesses, sources, first-century ground — the gospel as something that happened at a particular time.',
    neighbors: ['physical', 'philosophical'],
  },
]

export const LENS_KEYS = LENSES.map((l) => l.key)

const LENS_BY_KEY = new Map(LENSES.map((l) => [l.key, l]))

export const DEFAULT_LENS = 'spiritual'

export function isLens(key) {
  return LENS_BY_KEY.has(key)
}

export function getLens(key) {
  return LENS_BY_KEY.get(key) || LENS_BY_KEY.get(DEFAULT_LENS)
}

export function neighborsOf(key) {
  return getLens(key).neighbors.map(getLens)
}
