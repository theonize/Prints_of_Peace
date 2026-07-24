// The content pipeline's pure parts: frontmatter, segmentation, citations.
// Run with `npm test` (node's built-in runner — no test framework needed).

import test from 'node:test'
import assert from 'node:assert/strict'

import { parseFrontmatter } from '../src/book/frontmatter.js'
import { collectCitations, linkCitations, segmentBody } from '../src/book/markdown.js'
import { slugify } from '../src/book/slug.js'
import { CHAPTERS } from '../src/book/chapters.js'
import { LENSES, getLens, neighborsOf } from '../src/book/lenses.js'

test('frontmatter: reads the cell schema', () => {
  const { meta, body } = parseFrontmatter(
    ['---', 'chapter: creation', 'lens: physical', 'depth: core', 'title: ""', 'cites: [wright2003, bauckham2006]', 'status: placeholder', '---', '', 'The body.'].join('\n'),
  )
  assert.equal(meta.chapter, 'creation')
  assert.equal(meta.lens, 'physical')
  assert.equal(meta.title, '')
  assert.deepEqual(meta.cites, ['wright2003', 'bauckham2006'])
  assert.equal(meta.status, 'placeholder')
  assert.equal(body, 'The body.')
})

test('frontmatter: empty list, and a file with no frontmatter at all', () => {
  assert.deepEqual(parseFrontmatter('---\ncites: []\n---\nx').meta.cites, [])
  const bare = parseFrontmatter('Just prose.')
  assert.deepEqual(bare.meta, {})
  assert.equal(bare.body, 'Just prose.')
})

test('segments: widget markers become their own segment', () => {
  const segments = segmentBody('Before.\n\n:::print-profile\n\nAfter.')
  assert.deepEqual(
    segments.map((s) => s.type),
    ['markdown', 'widget', 'markdown'],
  )
  assert.equal(segments[1].name, 'print-profile')
})

test('segments: a reflect callout is lifted out of the markdown', () => {
  const segments = segmentBody('Text.\n\n> [!reflect]\n> Where does this land on you?\n> Sit with it.\n\nMore.')
  const callout = segments.find((s) => s.type === 'callout')
  assert.equal(callout.kind, 'reflect')
  assert.equal(callout.text, 'Where does this land on you?\nSit with it.')
  assert.equal(segments.filter((s) => s.type === 'markdown').length, 2)
})

test('segments: markers inside a code fence stay literal', () => {
  const segments = segmentBody('```\n:::print-profile\n```')
  assert.equal(segments.length, 1)
  assert.equal(segments[0].type, 'markdown')
})

test('citations: collected in order, deduplicated, code ignored', () => {
  const body = 'One [@wright2003] two [@bauckham2006] three [@wright2003].\n\n```\n[@notacite]\n```'
  assert.deepEqual(collectCitations(body), ['wright2003', 'bauckham2006'])
})

test('citations: rewritten to links the renderer understands', () => {
  assert.equal(linkCitations('See [@wright2003].'), 'See [wright2003](cite:wright2003).')
  assert.equal(linkCitations('```\n[@wright2003]\n```'), '```\n[@wright2003]\n```')
})

test('citations: every key the grammar admits reaches its bibliography anchor', () => {
  // The link target and the heading id must agree, whatever the writer typed.
  const body = 'A [@wright2003] B [@N_T_Wright2003] C [@bauckham_2006] D [@aulen1931].'
  for (const key of collectCitations(body)) {
    assert.equal(slugify(key), slugify(key.toLowerCase()), `${key} slugifies stably`)
    assert.match(slugify(key), /^[a-z0-9][a-z0-9-]*$/, `${key} produces a usable anchor`)
  }
  assert.equal(slugify('N_T_Wright2003'), 'n-t-wright2003')
  assert.equal(slugify('## Bauckham2006 '), 'bauckham2006')
})

test('registries: slugs and lens keys are unique, neighbours resolve', () => {
  const slugs = CHAPTERS.map((c) => c.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  assert.equal(CHAPTERS.filter((c) => c.kind === 'refracted').length, 8)

  const marks = LENSES.map((l) => l.mark)
  assert.equal(new Set(marks).size, marks.length, 'seal marks must be distinguishable')

  for (const lens of LENSES) {
    assert.equal(neighborsOf(lens.key).length, 2)
    for (const n of lens.neighbors) assert.equal(getLens(n).key, n, `${lens.key} names a real neighbour`)
  }
})
