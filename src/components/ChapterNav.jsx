import { Link } from 'react-router-dom'
import { chapterNeighbors } from '../book/chapters.js'
import { chapterHref } from '../state/useUrlSettings.js'

/** Prev/next that carries the reader's print and depth with them. */
export default function ChapterNav({ slug, lens, depth }) {
  const { prev, next } = chapterNeighbors(slug)
  return (
    <nav className="chapter-nav" aria-label="Chapters">
      <div className="chapter-nav-side">
        {prev && (
          <Link to={chapterHref(prev.slug, lens, depth)}>
            <span className="nav-dir">← Before</span>
            <span className="nav-title">{prev.title}</span>
          </Link>
        )}
      </div>
      <div className="chapter-nav-side is-right">
        {next && (
          <Link to={chapterHref(next.slug, lens, depth)}>
            <span className="nav-dir">After →</span>
            <span className="nav-title">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  )
}
