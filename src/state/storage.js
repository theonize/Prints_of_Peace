// localStorage, but never fatal: private browsing and file:// origins can throw
// on access, and a reader losing their preferences is not worth a blank page.

const NS = 'prints-of-peace'

function store() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function readStored(key, fallback = null) {
  try {
    const raw = store()?.getItem(`${NS}.${key}`)
    return raw === null || raw === undefined ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStored(key, value) {
  try {
    store()?.setItem(`${NS}.${key}`, JSON.stringify(value))
  } catch {
    /* preferences are a nicety, not a requirement */
  }
}

export function clearStored(key) {
  try {
    store()?.removeItem(`${NS}.${key}`)
  } catch {
    /* ignore */
  }
}
