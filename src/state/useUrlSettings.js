import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { isLens } from '../book/lenses.js'
import { isDepth } from '../book/depths.js'
import { useBook } from './BookContext.jsx'

/**
 * Keep ?lens= and ?depth= and the sticky book settings in agreement.
 *
 * A link someone was sent carries authority: if the URL changes from outside
 * (paste, back button) its values are adopted. Otherwise the reader's sticky
 * settings are written back into the URL, so every chapter stays shareable.
 */
export function useUrlSettings(active) {
  const [params, setParams] = useSearchParams()
  const { lens, depth, setLens, setDepth } = useBook()
  const lastWritten = useRef(null)
  const lastSeen = useRef(null)

  useEffect(() => {
    if (!active) return

    const urlLens = params.get('lens')
    const urlDepth = params.get('depth')
    const urlKey = `${urlLens}|${urlDepth}`
    const stateKey = `${lens}|${depth}`

    // A replay of the same inputs decides nothing new. Without this, StrictMode's
    // second invocation reads the same stale closure, takes the other branch, and
    // overwrites a pasted link with the reader's sticky settings — a divergence
    // that showed up only in development.
    const seen = `${urlKey}>${stateKey}`
    if (lastSeen.current === seen) return
    lastSeen.current = seen

    if (urlKey === stateKey) {
      lastWritten.current = stateKey
      return
    }

    if (isLens(urlLens) && isDepth(urlDepth) && urlKey !== lastWritten.current) {
      lastWritten.current = urlKey
      setLens(urlLens)
      setDepth(urlDepth)
      return
    }

    lastWritten.current = stateKey
    const next = new URLSearchParams(params)
    next.set('lens', lens)
    next.set('depth', depth)
    setParams(next, { replace: true })
  }, [active, params, lens, depth, setLens, setDepth, setParams])
}

/** A chapter link that carries the reader's current print and depth along with them. */
export function chapterHref(slug, lens, depth) {
  return `/chapter/${slug}?lens=${lens}&depth=${depth}`
}
