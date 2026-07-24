// Frontmatter here is deliberately a tiny fixed subset of YAML: flat `key: value`
// pairs, optionally quoted strings, and inline `[a, b]` lists. Parsing it in a few
// lines keeps a Node-only YAML dependency out of the browser bundle.

const FENCE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

function parseScalar(raw) {
  const v = raw.trim()
  if (v === '') return ''
  if (v.startsWith('[') && v.endsWith(']')) {
    return v
      .slice(1, -1)
      .split(',')
      .map((s) => unquote(s.trim()))
      .filter((s) => s !== '')
  }
  if (v === 'true') return true
  if (v === 'false') return false
  return unquote(v)
}

function unquote(v) {
  if (v.length >= 2 && ((v[0] === '"' && v.endsWith('"')) || (v[0] === "'" && v.endsWith("'")))) {
    return v.slice(1, -1)
  }
  return v
}

/**
 * @param {string} source raw file contents
 * @returns {{ meta: Record<string, any>, body: string }}
 */
export function parseFrontmatter(source) {
  const text = String(source || '')
  const match = text.match(FENCE)
  if (!match) return { meta: {}, body: text.trim() }

  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue
    const colon = line.indexOf(':')
    if (colon < 0) continue
    meta[line.slice(0, colon).trim()] = parseScalar(line.slice(colon + 1))
  }
  return { meta, body: text.slice(match[0].length).trim() }
}
