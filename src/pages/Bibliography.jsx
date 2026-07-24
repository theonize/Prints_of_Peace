import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getBibliography } from '../book/content.js'
import Prose from '../components/Prose.jsx'

export default function Bibliography() {
  const doc = getBibliography()
  const { hash } = useLocation()

  // Citation links land inside the router's hash, so the browser will not scroll for us.
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.replace(/^#/, ''))
    if (target) target.scrollIntoView({ block: 'start' })
  }, [hash, doc])

  return (
    <article className="bibliography">
      {doc ? (
        <Prose body={doc.body} />
      ) : (
        <>
          <h1>Sources</h1>
          <p>The bibliography has not been written yet.</p>
        </>
      )}
    </article>
  )
}
