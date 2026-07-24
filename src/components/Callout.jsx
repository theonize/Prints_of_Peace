const LABELS = {
  reflect: 'Sit with this',
  note: 'A note',
  aside: 'Aside',
  history: 'In the record',
  dispute: 'Christians disagree',
}

/** `> [!reflect]` and friends. Quiet marginal voices, not alert boxes. */
export default function Callout({ kind = 'note', children }) {
  const label = LABELS[kind] || LABELS.note
  return (
    <aside className={`callout callout-${kind}`}>
      <p className="callout-label">{label}</p>
      <div className="callout-body">{children}</div>
    </aside>
  )
}
