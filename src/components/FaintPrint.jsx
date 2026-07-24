import { getLens } from '../book/lenses.js'
import { chapterHref } from '../state/useUrlSettings.js'
import { Link } from 'react-router-dom'

/**
 * The missing-cell page. Not an error — some prints really are faint on some
 * chapters, and saying so is truer than manufacturing a page of filler.
 */
export default function FaintPrint({ chapter, lens, depth, suggestions = [], onPick }) {
  const current = getLens(lens)
  return (
    <div className="faint-print">
      <p className="faint-mark" aria-hidden="true">
        ◌
      </p>
      <h2>This print is faint here.</h2>
      <p>
        The <strong>{current.label.toLowerCase()}</strong> print leaves little impression on {chapter.title}. That is
        part of the argument of this book: no single print takes the whole seal, and pretending otherwise is how
        people end up with a smaller gospel than the one they were given.
      </p>
      {suggestions.length > 0 && (
        <p className="faint-suggestions">
          Nearest prints that do press here:{' '}
          {suggestions.map((s, i) => (
            <span key={s.key}>
              {i > 0 && ' · '}
              <Link to={chapterHref(chapter.slug, s.key, depth)} onClick={() => onPick && onPick(s.key)}>
                {s.label}
              </Link>
            </span>
          ))}
        </p>
      )}
    </div>
  )
}
