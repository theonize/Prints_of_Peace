// Content is loaded at build time: every markdown file under content/ is inlined
// as a raw string, parsed once, and indexed. No fetches, no loading states, and a
// missing file is a data question rather than a network one.

import { parseFrontmatter } from './frontmatter.js'
import { CHAPTERS, getChapter } from './chapters.js'
import { DEFAULT_DEPTH, DEPTH_KEYS, isDepth } from './depths.js'
import { isLens, LENS_KEYS, neighborsOf } from './lenses.js'

const rawFiles = import.meta.glob('../../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

/** Normalised path relative to content/, e.g. "part2/08-cross/physical.core.md" */
function contentPath(globKey) {
  return globKey.replace(/^.*?\/content\//, '')
}

const documents = new Map()
for (const [globKey, source] of Object.entries(rawFiles)) {
  const { meta, body } = parseFrontmatter(source)
  documents.set(contentPath(globKey), { meta, body, path: contentPath(globKey) })
}

// ---- linear chapters (Parts I and III) -------------------------------------

const linearBySlug = new Map()
for (const chapter of CHAPTERS) {
  if (chapter.kind !== 'linear') continue
  const doc = documents.get(`${chapter.dir}/${chapter.file}.md`)
  if (doc) linearBySlug.set(chapter.slug, doc)
}

export function getLinearChapter(slug) {
  return linearBySlug.get(slug) || null
}

// ---- refracted chapters (Part II) ------------------------------------------

/** slug -> lens -> depth -> doc */
const cellsBySlug = new Map()
for (const chapter of CHAPTERS) {
  if (chapter.kind !== 'refracted') continue
  const byLens = new Map()
  for (const lens of LENS_KEYS) {
    const byDepth = new Map()
    for (const depth of DEPTH_KEYS) {
      const doc = documents.get(`${chapter.dir}/${lens}.${depth}.md`)
      if (doc) byDepth.set(depth, doc)
    }
    if (byDepth.size) byLens.set(lens, byDepth)
  }
  cellsBySlug.set(chapter.slug, byLens)
}

/**
 * Resolve a cell, degrading gracefully rather than ever rendering a blank page.
 *
 * `fallback` reports what had to give: `depth` when another depth of the asked-for
 * lens stood in, `lens` when the lens has nothing for this chapter at all.
 *
 * @returns {{ doc: object|null, lens: string, depth: string, fallback: null|'depth'|'lens', suggestions: object[] }}
 */
export function resolveCell(slug, lens, depth) {
  const wantLens = isLens(lens) ? lens : LENS_KEYS[0]
  const wantDepth = isDepth(depth) ? depth : DEFAULT_DEPTH
  const byLens = cellsBySlug.get(slug)
  const byDepth = byLens && byLens.get(wantLens)

  if (byDepth) {
    const exact = byDepth.get(wantDepth)
    if (exact) return { doc: exact, lens: wantLens, depth: wantDepth, fallback: null, suggestions: [] }

    const order = [DEFAULT_DEPTH, ...DEPTH_KEYS]
    for (const candidate of order) {
      const doc = byDepth.get(candidate)
      if (doc) return { doc, lens: wantLens, depth: candidate, fallback: 'depth', suggestions: [] }
    }
  }

  // This print is faint here: offer the nearest lenses that do have something.
  const suggestions = neighborsOf(wantLens)
    .filter((l) => byLens && byLens.has(l.key))
    .map((l) => ({ ...l }))
  return { doc: null, lens: wantLens, depth: wantDepth, fallback: 'lens', suggestions }
}

/** Which depths actually exist for a chapter+lens, for dimming the dial. */
export function availableDepths(slug, lens) {
  const byLens = cellsBySlug.get(slug)
  const byDepth = byLens && byLens.get(lens)
  return DEPTH_KEYS.filter((d) => byDepth && byDepth.has(d))
}

/** Which lenses have any content for a chapter, for dimming the switcher. */
export function availableLenses(slug) {
  const byLens = cellsBySlug.get(slug)
  return LENS_KEYS.filter((l) => byLens && byLens.has(l))
}

export function chapterHasContent(slug) {
  const chapter = getChapter(slug)
  if (!chapter) return false
  return chapter.kind === 'linear' ? linearBySlug.has(slug) : availableLenses(slug).length > 0
}

// ---- bibliography ----------------------------------------------------------

export function getBibliography() {
  return documents.get('bibliography.md') || null
}

/** Progress readout for the colophon: chapter documents only, not the bibliography. */
export function contentStats() {
  let total = 0
  let written = 0
  for (const doc of documents.values()) {
    if (doc.path === 'bibliography.md') continue
    total += 1
    // Drafts count as written — the prose exists; the per-page chip already
    // tells the reader how settled it is.
    if (doc.meta.status !== 'placeholder') written += 1
  }
  return { total, written }
}
