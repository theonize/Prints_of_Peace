// Verifies the content tree against the book's own registries: every refracted
// chapter has all lens x depth cells, every file's frontmatter agrees with its
// path, and the linear chapters and bibliography exist. Run with `npm run check:content`.

import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

import { CHAPTERS } from '../src/book/chapters.js'
import { LENS_KEYS } from '../src/book/lenses.js'
import { DEPTH_KEYS } from '../src/book/depths.js'
import { parseFrontmatter } from '../src/book/frontmatter.js'
import { collectCitations } from '../src/book/markdown.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const contentRoot = join(root, 'content')

const STATUSES = ['placeholder', 'draft', 'final']

const problems = []
const warnings = []
let checked = 0

// Keys the bibliography actually defines, so a citation cannot point at nothing.
const bibliographySource = existsSync(join(contentRoot, 'bibliography.md'))
  ? readFileSync(join(contentRoot, 'bibliography.md'), 'utf8')
  : ''
const bibliographyKeys = new Set(
  [...bibliographySource.matchAll(/^##\s+([A-Za-z][A-Za-z0-9_-]*)\s*$/gm)].map((m) => m[1]),
)

/** Frontmatter every content file carries, whatever its kind. */
function checkCommon(rel, meta, body) {
  if (!STATUSES.includes(meta.status)) {
    problems.push(`${rel}: status is "${meta.status}", expected ${STATUSES.join(' | ')}`)
  }
  if (!Array.isArray(meta.cites)) problems.push(`${rel}: cites must be a list, e.g. cites: []`)
  if (!body.trim()) problems.push(`${rel}: empty body`)

  // Written prose must cite honestly: every [@key] resolves to a bibliography
  // entry and is declared in the frontmatter; a declared key that never appears
  // in the body is only a warning.
  if (meta.status === 'placeholder' || !Array.isArray(meta.cites)) return
  const used = collectCitations(body)
  for (const key of used) {
    if (!bibliographyKeys.has(key)) problems.push(`${rel}: [@${key}] has no bibliography entry`)
    if (!meta.cites.includes(key)) problems.push(`${rel}: [@${key}] is missing from cites:`)
  }
  for (const key of meta.cites) {
    if (!used.includes(key)) warnings.push(`${rel}: cites ${key} but never uses [@${key}]`)
  }
}

function readDoc(relPath) {
  const full = join(contentRoot, relPath)
  if (!existsSync(full)) return null
  return parseFrontmatter(readFileSync(full, 'utf8'))
}

for (const chapter of CHAPTERS) {
  if (chapter.kind === 'linear') {
    const rel = `${chapter.dir}/${chapter.file}.md`
    const doc = readDoc(rel)
    checked += 1
    if (!doc) {
      problems.push(`missing ${rel}`)
      continue
    }
    if (doc.meta.chapter !== chapter.slug) {
      problems.push(`${rel}: frontmatter chapter "${doc.meta.chapter}" should be "${chapter.slug}"`)
    }
    checkCommon(rel, doc.meta, doc.body)
    continue
  }

  for (const lens of LENS_KEYS) {
    for (const depth of DEPTH_KEYS) {
      const rel = `${chapter.dir}/${lens}.${depth}.md`
      const doc = readDoc(rel)
      checked += 1
      if (!doc) {
        problems.push(`missing ${rel}`)
        continue
      }
      const { meta, body } = doc
      if (meta.chapter !== chapter.slug) problems.push(`${rel}: chapter is "${meta.chapter}", expected "${chapter.slug}"`)
      if (meta.lens !== lens) problems.push(`${rel}: lens is "${meta.lens}", expected "${lens}"`)
      if (meta.depth !== depth) problems.push(`${rel}: depth is "${meta.depth}", expected "${depth}"`)
      checkCommon(rel, meta, body)

      const sentences = body.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 12)
      if (meta.status === 'placeholder' && (sentences.length < 2 || sentences.length > 6)) {
        warnings.push(`${rel}: brief is ${sentences.length} sentences (expected 2-4)`)
      }
      if (meta.status === 'placeholder' && /^#|^-\s|^\*\s|^>/m.test(body)) {
        warnings.push(`${rel}: brief contains headings, lists, or blockquotes`)
      }
    }
  }
}

if (!existsSync(join(contentRoot, 'bibliography.md'))) problems.push('missing bibliography.md')

const label = problems.length ? 'FAIL' : 'OK'
console.log(`content check ${label}: ${checked} files expected, ${problems.length} problems, ${warnings.length} warnings`)
for (const w of warnings.slice(0, 20)) console.log(`  warn  ${w}`)
if (warnings.length > 20) console.log(`  ...and ${warnings.length - 20} more warnings`)
for (const p of problems.slice(0, 40)) console.log(`  FAIL  ${p}`)
if (problems.length > 40) console.log(`  ...and ${problems.length - 40} more problems`)

process.exit(problems.length ? 1 : 0)
