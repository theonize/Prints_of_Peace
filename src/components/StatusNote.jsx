const NOTES = {
  placeholder: {
    label: 'Brief',
    text: 'This is a phase-one brief, not the finished chapter — a note to the writer describing what belongs here.',
  },
  draft: {
    label: 'Draft',
    text: 'A draft. The argument is in place; the prose is still being worked.',
  },
}

/** Honest about what the reader is looking at, without shouting about it. */
export default function StatusNote({ status, compact = false }) {
  const note = NOTES[status]
  if (!note) return null
  return (
    <p className={`status-note${compact ? ' is-compact' : ''}`}>
      <span className="status-chip">{note.label}</span>
      {!compact && <span className="status-text">{note.text}</span>}
    </p>
  )
}
