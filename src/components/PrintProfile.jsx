import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getLens, LENSES } from '../book/lenses.js'
import { profileLens, useBook } from '../state/BookContext.jsx'
import { chapterHref } from '../state/useUrlSettings.js'

const STEPS = [1, 2, 3, 4, 5]

/**
 * Chapter 2's interactive moment. Not a personality quiz — a way of noticing which
 * print is pressing hardest on you right now. The result becomes the reader's
 * default lens, and can be changed or cleared at any time.
 */
export default function PrintProfile() {
  const { profile, setProfile, depth } = useBook()
  const [draft, setDraft] = useState(() => profile || {})
  const dots = useRef({})

  const rate = (lensKey, score) => {
    const next = { ...draft, [lensKey]: score }
    setDraft(next)
    setProfile(next)
  }

  // Each scale is a radio group, so it owes the reader the same arrow-key
  // handling as the seal row and the depth dial.
  const rateByKey = (event, lensKey) => {
    const current = draft[lensKey] || 0
    let next = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(current + 1, STEPS.length)
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(current - 1, 1)
    if (event.key === 'Home') next = 1
    if (event.key === 'End') next = STEPS.length
    if (!next) return
    event.preventDefault()
    rate(lensKey, next)
    dots.current[`${lensKey}:${next}`]?.focus()
  }

  const reset = () => {
    setDraft({})
    setProfile(null)
  }

  const top = profileLens(draft)
  const rated = LENSES.filter((l) => draft[l.key]).length

  return (
    <section className="print-profile" aria-label="Your print profile">
      <h3>Which print presses hardest?</h3>
      <p className="profile-lede">
        Read each one and mark how much it names where you actually are — not where you think you should be.
        Nothing here is scored against anyone else, and you can change it whenever you like.
      </p>

      <ul className="profile-list">
        {LENSES.map((lens) => (
          <li key={lens.key} className="profile-row" data-lens={lens.key}>
            <div className="profile-lens">
              <span className="profile-lens-name">{lens.label}</span>
              <span className="profile-lens-blurb">{lens.blurb}</span>
            </div>
            <div
              className="profile-scale"
              role="radiogroup"
              aria-label={`How much the ${lens.label} print speaks to you`}
              onKeyDown={(event) => rateByKey(event, lens.key)}
            >
              {STEPS.map((step) => (
                <button
                  key={step}
                  ref={(el) => {
                    dots.current[`${lens.key}:${step}`] = el
                  }}
                  type="button"
                  role="radio"
                  aria-checked={draft[lens.key] === step}
                  aria-label={`${step} of ${STEPS.length}`}
                  // One tab stop per scale: tab moves between prints, arrows rate one.
                  tabIndex={(draft[lens.key] || 1) === step ? 0 : -1}
                  className={`profile-dot${(draft[lens.key] || 0) >= step ? ' is-filled' : ''}`}
                  onClick={() => rate(lens.key, step)}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="profile-result" aria-live="polite">
        {top ? (
          <>
            <p>
              Your strongest print right now is <strong>{getLens(top).label}</strong> — {getLens(top).line.toLowerCase()}.
              The book will open in that print until you turn the seal to another.
            </p>
            <p className="profile-actions">
              <Link className="button" to={chapterHref('creation', top, depth)}>
                Begin the story in this print
              </Link>
              <button type="button" className="button button-quiet" onClick={reset}>
                Clear
              </button>
            </p>
          </>
        ) : (
          <p className="profile-empty">
            {rated === 0
              ? 'Mark a few above and your strongest print will appear here.'
              : 'Keep going — mark the ones that matter most.'}
          </p>
        )}
      </div>
    </section>
  )
}
