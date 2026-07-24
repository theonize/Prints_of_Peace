import { useRef } from 'react'
import { DEPTHS } from '../book/depths.js'

/** Three notches: how far in the reader wants to go. */
export default function DepthDial({ value, onChange, available = null }) {
  const refs = useRef({})

  const move = (event) => {
    const keys = DEPTHS.map((d) => d.key)
    const i = keys.indexOf(value)
    let next = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = keys[Math.min(i + 1, keys.length - 1)]
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = keys[Math.max(i - 1, 0)]
    if (event.key === 'Home') next = keys[0]
    if (event.key === 'End') next = keys[keys.length - 1]
    if (!next) return
    event.preventDefault()
    onChange(next)
    refs.current[next]?.focus()
  }

  return (
    <div className="depth-dial" role="radiogroup" aria-label="Choose a depth" onKeyDown={move}>
      <span className="depth-rail" aria-hidden="true" />
      {DEPTHS.map((depth) => {
        const selected = depth.key === value
        const faint = available && !available.includes(depth.key)
        return (
          <button
            key={depth.key}
            ref={(el) => {
              refs.current[depth.key] = el
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            className={`notch${selected ? ' is-set' : ''}${faint ? ' is-faint' : ''}`}
            onClick={() => onChange(depth.key)}
            title={depth.blurb}
          >
            <span className="notch-mark" aria-hidden="true" />
            <span className="notch-label">{depth.label}</span>
          </button>
        )
      })}
    </div>
  )
}
