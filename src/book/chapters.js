// The spine. `dir` is the content path under content/; refracted chapters hold
// one file per lens x depth, linear chapters a single file.

export const CHAPTERS = [
  {
    n: 1, slug: 'one-seal', title: 'One Seal, Many Prints', part: 1, kind: 'linear',
    dir: 'part1', file: '01-one-seal',
    blurb: 'What the word gospel means, and why one message leaves many faithful impressions.',
  },
  {
    n: 2, slug: 'lenses', title: 'The Lenses', part: 1, kind: 'linear',
    dir: 'part1', file: '02-lenses',
    blurb: 'The seven prints introduced — and a way to find which one presses hardest on you.',
  },
  {
    n: 3, slug: 'story', title: 'The Story in One Sitting', part: 1, kind: 'linear',
    dir: 'part1', file: '03-story',
    blurb: 'The whole narrative in miniature: the spine the rest of the book expands.',
  },
  {
    n: 4, slug: 'creation', title: 'Creation', part: 2, kind: 'refracted',
    dir: 'part2/04-creation',
    blurb: 'The world as intended.',
  },
  {
    n: 5, slug: 'fracture', title: 'The Fracture', part: 2, kind: 'refracted',
    dir: 'part2/05-fracture',
    blurb: 'What broke, and how deep the crack runs.',
  },
  {
    n: 6, slug: 'promise', title: 'The Promise', part: 2, kind: 'refracted',
    dir: 'part2/06-promise',
    blurb: 'Covenant, Israel, and the long wait.',
  },
  {
    n: 7, slug: 'incarnation', title: 'Incarnation', part: 2, kind: 'refracted',
    dir: 'part2/07-incarnation',
    blurb: 'God arrives.',
  },
  {
    n: 8, slug: 'cross', title: 'The Cross', part: 2, kind: 'refracted',
    dir: 'part2/08-cross',
    blurb: 'The center.',
  },
  {
    n: 9, slug: 'resurrection', title: 'Resurrection', part: 2, kind: 'refracted',
    dir: 'part2/09-resurrection',
    blurb: 'Death reversed.',
  },
  {
    n: 10, slug: 'spirit-church', title: 'The Spirit & the Church', part: 2, kind: 'refracted',
    dir: 'part2/10-spirit-church',
    blurb: 'What happens now.',
  },
  {
    n: 11, slug: 'new-creation', title: 'New Creation', part: 2, kind: 'refracted',
    dir: 'part2/11-new-creation',
    blurb: 'Where it is all going.',
  },
  {
    n: 12, slug: 'whole-print', title: 'The Whole Print', part: 3, kind: 'linear',
    dir: 'part3', file: '12-whole-print',
    blurb: 'The facets recombined, and how they correct each other.',
  },
  {
    n: 13, slug: 'pressing-in', title: 'Pressing In', part: 3, kind: 'linear',
    dir: 'part3', file: '13-pressing-in',
    blurb: 'Response, and paths onward for wherever you are standing.',
  },
]

export const PARTS = [
  { n: 1, title: 'Foundations', subtitle: 'Before the prints' },
  { n: 2, title: 'The Story, Refracted', subtitle: 'Eight chapters, seven prints, three depths' },
  { n: 3, title: 'Integration', subtitle: 'The seal entire' },
]

const BY_SLUG = new Map(CHAPTERS.map((c) => [c.slug, c]))

export function getChapter(slug) {
  return BY_SLUG.get(slug) || null
}

export function chapterNeighbors(slug) {
  const i = CHAPTERS.findIndex((c) => c.slug === slug)
  if (i < 0) return { prev: null, next: null }
  return { prev: CHAPTERS[i - 1] || null, next: CHAPTERS[i + 1] || null }
}

export function chaptersInPart(n) {
  return CHAPTERS.filter((c) => c.part === n)
}

/** The chapter LensCompare opens with. */
export const COMPARE_CHAPTER = 'cross'
