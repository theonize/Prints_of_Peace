import { useParams } from 'react-router-dom'
import { getChapter } from '../book/chapters.js'
import { availableDepths, availableLenses, getLinearChapter, resolveCell } from '../book/content.js'
import { getDepth } from '../book/depths.js'
import { getLens } from '../book/lenses.js'
import { useBook } from '../state/BookContext.jsx'
import { useUrlSettings } from '../state/useUrlSettings.js'
import ChapterNav from '../components/ChapterNav.jsx'
import DepthDial from '../components/DepthDial.jsx'
import FaintPrint from '../components/FaintPrint.jsx'
import LensCompare from '../components/LensCompare.jsx'
import LensSwitcher from '../components/LensSwitcher.jsx'
import PrintProfile from '../components/PrintProfile.jsx'
import Prose from '../components/Prose.jsx'
import StatusNote from '../components/StatusNote.jsx'
import NotFound from './NotFound.jsx'

const WIDGETS = {
  'print-profile': PrintProfile,
  'lens-compare': LensCompare,
}

export default function Chapter() {
  const { slug } = useParams()
  const chapter = getChapter(slug)
  const { lens, depth, setLens, setDepth } = useBook()

  // Only refracted chapters own the ?lens= and ?depth= params.
  useUrlSettings(Boolean(chapter) && chapter.kind === 'refracted')

  if (!chapter) return <NotFound />

  return (
    <article className="chapter" data-chapter={chapter.slug}>
      <header className="chapter-head">
        <p className="chapter-eyebrow">
          Chapter {chapter.n}
          <span className="chapter-part">Part {chapter.part}</span>
        </p>
        <h1>{chapter.title}</h1>
        <p className="chapter-blurb-lead">{chapter.blurb}</p>
      </header>

      {chapter.kind === 'refracted' ? (
        <RefractedBody chapter={chapter} lens={lens} depth={depth} setLens={setLens} setDepth={setDepth} />
      ) : (
        <LinearBody chapter={chapter} />
      )}

      <ChapterNav slug={chapter.slug} lens={lens} depth={depth} />
    </article>
  )
}

function LinearBody({ chapter }) {
  const doc = getLinearChapter(chapter.slug)
  if (!doc) return <NotWritten />
  return (
    <>
      <StatusNote status={doc.meta.status} />
      <Prose body={doc.body} widgets={WIDGETS} />
    </>
  )
}

function RefractedBody({ chapter, lens, depth, setLens, setDepth }) {
  const resolved = resolveCell(chapter.slug, lens, depth)
  const lensesHere = availableLenses(chapter.slug)
  const depthsHere = availableDepths(chapter.slug, lens)

  return (
    <>
      <div className="controls">
        <LensSwitcher value={lens} onChange={setLens} available={lensesHere.length ? lensesHere : null} />
        <DepthDial value={depth} onChange={setDepth} available={depthsHere.length ? depthsHere : null} />
      </div>

      {resolved.doc ? (
        <>
          <StatusNote status={resolved.doc.meta.status} />
          {resolved.fallback === 'depth' && (
            <p className="fallback-note">
              The {getLens(lens).label.toLowerCase()} print has no {getDepth(depth).label.toLowerCase()} pressing for
              this chapter yet, so you are reading it at {getDepth(resolved.depth).label.toLowerCase()} depth.
            </p>
          )}
          {resolved.doc.meta.title && <h2 className="cell-title">{resolved.doc.meta.title}</h2>}
          <Prose body={resolved.doc.body} widgets={WIDGETS} />
        </>
      ) : lensesHere.length === 0 ? (
        <NotWritten />
      ) : (
        <FaintPrint
          chapter={chapter}
          lens={lens}
          depth={depth}
          suggestions={resolved.suggestions}
          onPick={setLens}
        />
      )}
    </>
  )
}

function NotWritten() {
  return (
    <div className="not-written">
      <p className="faint-mark" aria-hidden="true">
        ◌
      </p>
      <p>
        Nothing has been pressed here yet. This chapter's content files have not been written — the scaffold is
        waiting for them.
      </p>
    </div>
  )
}
