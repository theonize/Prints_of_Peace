import { Link } from 'react-router-dom'
import { chaptersInPart, PARTS } from '../book/chapters.js'
import { availableLenses, chapterHasContent } from '../book/content.js'
import { useBook } from '../state/BookContext.jsx'
import { chapterHref } from '../state/useUrlSettings.js'
import { LENS_KEYS } from '../book/lenses.js'

export default function Contents() {
  const { lens, depth } = useBook()

  return (
    <article className="contents">
      <h1>Contents</h1>
      <p className="contents-lede">
        Parts one and three read straight through. Part two is refracted: every chapter can be read in any of the
        seven prints, at three depths. Your print and depth follow you from chapter to chapter.
      </p>

      {PARTS.map((part) => (
        <section key={part.n} className="contents-part">
          <h2>
            <span className="part-number">Part {part.n}</span>
            {part.title}
          </h2>
          <p className="part-subtitle">{part.subtitle}</p>

          <ol className="contents-list">
            {chaptersInPart(part.n).map((chapter) => {
              const present = chapterHasContent(chapter.slug)
              const prints = chapter.kind === 'refracted' ? availableLenses(chapter.slug).length : null
              return (
                <li key={chapter.slug} className={present ? '' : 'is-empty'}>
                  <Link to={chapterHref(chapter.slug, lens, depth)}>
                    <span className="chapter-number">{chapter.n}</span>
                    <span className="chapter-title">{chapter.title}</span>
                    <span className="chapter-blurb">{chapter.blurb}</span>
                  </Link>
                  {chapter.kind === 'refracted' && (
                    <span className="chapter-prints" title="Prints available in this chapter">
                      {prints} of {LENS_KEYS.length} prints
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </article>
  )
}
