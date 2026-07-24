import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <article className="not-found">
      <p className="faint-mark" aria-hidden="true">
        ◌
      </p>
      <h1>No print here</h1>
      <p>
        That page is not part of this book. The <Link to="/contents">contents</Link> will show you what is.
      </p>
    </article>
  )
}
