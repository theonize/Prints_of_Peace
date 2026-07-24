import { Link } from 'react-router-dom'
import { LENSES } from '../book/lenses.js'
import { useBook } from '../state/BookContext.jsx'
import { chapterHref } from '../state/useUrlSettings.js'

export default function Home() {
  const { lens, depth } = useBook()

  return (
    <article className="cover">
      <p className="cover-eyebrow">An interactive book</p>
      <h1 className="cover-title">Prints of Peace</h1>
      <p className="cover-subtitle">The many facets of the gospel</p>

      <div className="cover-lede">
        <p>
          One seal, pressed into different materials, leaves different prints. Press it into wax and you get one
          thing; into clay, another; into soft ground, another still. The impressions differ. The seal does not.
        </p>
        <p>
          Christians have always said the gospel is one message. They have never said it only one way. It has been
          told as rescue and as healing, as pardon and as homecoming, as an argument about what is real and as a
          report of something that happened outside Jerusalem in the spring. This book takes eight moments of that
          one story and presses them through seven prints, at whatever depth you have time for today.
        </p>
      </div>

      <p className="cover-actions">
        <Link className="button" to={chapterHref('one-seal', lens, depth)}>
          Begin
        </Link>
        <Link className="button button-quiet" to="/contents">
          Contents
        </Link>
      </p>

      <ul className="cover-lenses" aria-label="The seven prints">
        {LENSES.map((l) => (
          <li key={l.key} data-lens={l.key}>
            <span className="cover-lens-name">{l.label}</span>
            <span className="cover-lens-line">{l.line}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
