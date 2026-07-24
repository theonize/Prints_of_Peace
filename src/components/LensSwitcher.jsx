import { useRef } from 'react'
import { getLens, LENSES } from '../book/lenses.js'

/**
 * The book's signature control: seven wax seals in a row. The chosen one presses
 * into the page; the rest sit raised, waiting. Behaves as a radio group.
 */
export default function LensSwitcher({ value, onChange, available = null, size = 'full' }) {
  const refs = useRef({})
  const current = getLens(value)

  const move = (event) => {
    const keys = LENSES.map((l) => l.key)
    const i = keys.indexOf(value)
    let next = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = keys[(i + 1) % keys.length]
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = keys[(i - 1 + keys.length) % keys.length]
    if (event.key === 'Home') next = keys[0]
    if (event.key === 'End') next = keys[keys.length - 1]
    if (!next) return
    event.preventDefault()
    onChange(next)
    refs.current[next]?.focus()
  }

  return (
    <div className={`lens-switcher lens-switcher-${size}`}>
      <div className="seal-row" role="radiogroup" aria-label="Choose a print" onKeyDown={move}>
        {LENSES.map((lens) => {
          const selected = lens.key === value
          const faint = available && !available.includes(lens.key)
          return (
            <button
              key={lens.key}
              ref={(el) => {
                refs.current[lens.key] = el
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              className={`seal${selected ? ' is-pressed' : ''}${faint ? ' is-faint' : ''}`}
              data-lens={lens.key}
              onClick={() => onChange(lens.key)}
              title={faint ? `${lens.label} — faint in this chapter` : lens.label}
            >
              <span className="seal-face" aria-hidden="true">
                {lens.mark}
              </span>
              <span className="seal-name">{lens.label}</span>
            </button>
          )
        })}
      </div>
      {size === 'full' && (
        <p className="lens-caption">
          <strong>{current.label}</strong>
          <span className="lens-caption-line">{current.line}</span>
        </p>
      )}
    </div>
  )
}
