import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CHAPTERS, COMPARE_CHAPTER, getChapter } from '../book/chapters.js'
import { DEPTHS } from '../book/depths.js'
import { getLens, LENSES } from '../book/lenses.js'
import { resolveCell } from '../book/content.js'
import { useBook } from '../state/BookContext.jsx'
import { chapterHref } from '../state/useUrlSettings.js'
import DepthDial from './DepthDial.jsx'
import Prose from './Prose.jsx'
import StatusNote from './StatusNote.jsx'

const REFRACTED = CHAPTERS.filter((c) => c.kind === 'refracted')

/**
 * Chapter 12's interactive moment: two prints of the same chapter, side by side at
 * one depth. Seeing them together is the argument — neither is the whole seal.
 */
export default function LensCompare() {
  const { lens: readerLens, depth: readerDepth } = useBook()
  const [slug, setSlug] = useState(COMPARE_CHAPTER)
  const [left, setLeft] = useState(readerLens)
  const [right, setRight] = useState(() => getLens(readerLens).neighbors[0])
  const [depth, setDepth] = useState(readerDepth)

  const chapter = getChapter(slug)
  const columns = [
    { side: 'left', lensKey: left, setLens: setLeft, other: right },
    { side: 'right', lensKey: right, setLens: setRight, other: left },
  ]

  return (
    <section className="lens-compare" aria-label="Compare two prints">
      <div className="compare-controls">
        <label className="compare-field">
          <span>Chapter</span>
          <select value={slug} onChange={(e) => setSlug(e.target.value)}>
            {REFRACTED.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <div className="compare-field compare-depth">
          <span>Depth</span>
          <DepthDial value={depth} onChange={setDepth} />
        </div>
      </div>

      <div className="compare-grid">
        {columns.map(({ side, lensKey, setLens, other }) => {
          const resolved = resolveCell(slug, lensKey, depth)
          const lens = getLens(lensKey)
          return (
            <article key={side} className="compare-column" data-lens={lensKey}>
              <header className="compare-head">
                <select
                  aria-label={`${side === 'left' ? 'First' : 'Second'} print`}
                  value={lensKey}
                  onChange={(e) => setLens(e.target.value)}
                >
                  {LENSES.map((l) => (
                    <option key={l.key} value={l.key} disabled={l.key === other}>
                      {l.label}
                    </option>
                  ))}
                </select>
                <p className="compare-line">{lens.line}</p>
              </header>

              {resolved.doc ? (
                <>
                  <StatusNote status={resolved.doc.meta.status} compact />
                  {resolved.fallback === 'depth' && (
                    <p className="compare-note">
                      Shown at {DEPTHS.find((d) => d.key === resolved.depth)?.label.toLowerCase()} depth — this print
                      has no {depth} pressing for this chapter yet.
                    </p>
                  )}
                  <Prose body={resolved.doc.body} />
                </>
              ) : (
                <p className="compare-note">This print is faint on {chapter?.title}. Try another.</p>
              )}

              <p className="compare-more">
                <Link to={chapterHref(slug, lensKey, depth)}>Read {chapter?.title} in this print →</Link>
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
