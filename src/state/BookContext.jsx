import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { DEFAULT_LENS, isLens, LENS_KEYS } from '../book/lenses.js'
import { DEFAULT_DEPTH, isDepth } from '../book/depths.js'
import { readStored, writeStored } from './storage.js'

const BookContext = createContext(null)

/** Params from the hash URL, so a shared link wins over stored preferences on first paint. */
function paramsFromHash() {
  if (typeof window === 'undefined') return {}
  const hash = window.location.hash || ''
  const q = hash.indexOf('?')
  if (q < 0) return {}
  const search = new URLSearchParams(hash.slice(q + 1))
  return { lens: search.get('lens'), depth: search.get('depth') }
}

/** Highest-rated lens in a saved print profile, if any. */
export function profileLens(profile) {
  if (!profile) return null
  let best = null
  for (const key of LENS_KEYS) {
    const score = Number(profile[key] || 0)
    if (score > 0 && (!best || score > best.score)) best = { key, score }
  }
  return best ? best.key : null
}

function initialLens(profile) {
  const fromUrl = paramsFromHash().lens
  if (isLens(fromUrl)) return fromUrl
  const stored = readStored('lens')
  if (isLens(stored)) return stored
  return profileLens(profile) || DEFAULT_LENS
}

function initialDepth() {
  const fromUrl = paramsFromHash().depth
  if (isDepth(fromUrl)) return fromUrl
  const stored = readStored('depth')
  return isDepth(stored) ? stored : DEFAULT_DEPTH
}

export function BookProvider({ children }) {
  const [profile, setProfileState] = useState(() => readStored('printProfile', null))
  const [lens, setLensState] = useState(() => initialLens(readStored('printProfile', null)))
  const [depth, setDepthState] = useState(initialDepth)
  const [theme, setThemeState] = useState(() => readStored('theme', 'auto'))

  const setLens = useCallback((next) => {
    if (!isLens(next)) return
    setLensState(next)
    writeStored('lens', next)
  }, [])

  const setDepth = useCallback((next) => {
    if (!isDepth(next)) return
    setDepthState(next)
    writeStored('depth', next)
  }, [])

  const setProfile = useCallback((next) => {
    setProfileState(next)
    writeStored('printProfile', next)
    const top = profileLens(next)
    if (top) {
      setLensState(top)
      writeStored('lens', top)
    }
  }, [])

  const setTheme = useCallback((next) => {
    setThemeState(next)
    writeStored('theme', next)
  }, [])

  const value = useMemo(
    () => ({ lens, depth, profile, theme, setLens, setDepth, setProfile, setTheme }),
    [lens, depth, profile, theme, setLens, setDepth, setProfile, setTheme],
  )

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>
}

export function useBook() {
  const ctx = useContext(BookContext)
  if (!ctx) throw new Error('useBook must be used inside <BookProvider>')
  return ctx
}
