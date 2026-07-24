// Two small extensions to plain markdown, both chosen so a writer never has to
// think about the app:
//
//   :::print-profile        a line on its own mounts an interactive widget
//   > [!reflect]            a blockquote callout becomes a reflection prompt
//   [@wright2003]           an inline citation, numbered and linked to the bibliography
//
// Everything else is ordinary markdown handed to react-markdown untouched.

const WIDGET_LINE = /^:::\s*([a-z][a-z0-9-]*)\s*$/
const CALLOUT_OPEN = /^>\s*\[!(\w+)\]\s*$/
const QUOTED_LINE = /^>\s?(.*)$/
const CITATION = /\[@([A-Za-z][A-Za-z0-9_-]*)\]/g

/**
 * Split a document body into renderable segments.
 * @returns {Array<{type:'markdown',text:string}|{type:'widget',name:string}|{type:'callout',kind:string,text:string}>}
 */
export function segmentBody(body) {
  const lines = String(body || '').split(/\r?\n/)
  const segments = []
  let buffer = []
  let inFence = false

  const flush = () => {
    const text = buffer.join('\n').trim()
    if (text) segments.push({ type: 'markdown', text })
    buffer = []
  }

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]

    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence

    if (!inFence) {
      const widget = line.match(WIDGET_LINE)
      if (widget) {
        flush()
        segments.push({ type: 'widget', name: widget[1] })
        continue
      }

      const callout = line.match(CALLOUT_OPEN)
      if (callout) {
        flush()
        const quoted = []
        while (i + 1 < lines.length && QUOTED_LINE.test(lines[i + 1])) {
          i += 1
          quoted.push(lines[i].match(QUOTED_LINE)[1])
        }
        segments.push({ type: 'callout', kind: callout[1].toLowerCase(), text: quoted.join('\n').trim() })
        continue
      }
    }

    buffer.push(line)
  }

  flush()
  return segments
}

/** Citation keys in order of first appearance, ignoring fenced code. */
export function collectCitations(body) {
  const keys = []
  for (const chunk of outsideFences(String(body || ''))) {
    for (const match of chunk.matchAll(CITATION)) {
      if (!keys.includes(match[1])) keys.push(match[1])
    }
  }
  return keys
}

/** Rewrite `[@key]` into a link the renderer can pick up, leaving code alone. */
export function linkCitations(text) {
  let out = ''
  let inFence = false
  for (const line of String(text || '').split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
    out += (inFence ? line : line.replace(CITATION, (_, key) => `[${key}](cite:${key})`)) + '\n'
  }
  return out.trimEnd()
}

function outsideFences(text) {
  const chunks = []
  let current = []
  let inFence = false
  for (const line of text.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) {
      if (!inFence) chunks.push(current.join('\n'))
      current = []
      inFence = !inFence
      continue
    }
    if (!inFence) current.push(line)
  }
  chunks.push(current.join('\n'))
  return chunks
}

/** First heading in a body, used when a cell has no explicit title. */
export function firstHeading(body) {
  const match = String(body || '').match(/^#{1,3}\s+(.+)$/m)
  return match ? match[1].trim() : null
}
