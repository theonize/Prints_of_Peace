// The depth dial. Three genuinely different treatments, not one essay at three lengths.

export const DEPTHS = [
  { key: 'intro', label: 'Intro', line: 'The first door in', blurb: 'Concrete and story-first. Assumes nothing.' },
  { key: 'core', label: 'Core', line: 'The standard reading', blurb: 'The main argument, with the texts in hand.' },
  { key: 'deep', label: 'Deep', line: 'For the long walk', blurb: 'Sources, disagreements, and the harder questions.' },
]

export const DEPTH_KEYS = DEPTHS.map((d) => d.key)

const DEPTH_BY_KEY = new Map(DEPTHS.map((d) => [d.key, d]))

export const DEFAULT_DEPTH = 'core'

export function isDepth(key) {
  return DEPTH_BY_KEY.has(key)
}

export function getDepth(key) {
  return DEPTH_BY_KEY.get(key) || DEPTH_BY_KEY.get(DEFAULT_DEPTH)
}
