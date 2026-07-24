import { useMemo } from 'react'
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link } from 'react-router-dom'
import { collectCitations, linkCitations, segmentBody } from '../book/markdown.js'
import Callout from './Callout.jsx'

// The renderer sanitises unknown protocols, which would swallow the `cite:` links
// that carry citations. Let those through and sanitise everything else as usual.
function urlTransform(url, key, node) {
  return url.startsWith('cite:') ? url : defaultUrlTransform(url, key, node)
}

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function childText(children) {
  if (children === null || children === undefined || typeof children === 'boolean') return ''
  if (typeof children === 'string' || typeof children === 'number') return String(children)
  if (Array.isArray(children)) return children.map(childText).join('')
  if (children.props) return childText(children.props.children)
  return ''
}

/**
 * Render a content body: markdown, plus the book's three small extensions.
 *
 * @param {object} props
 * @param {string} props.body
 * @param {Record<string, React.ComponentType>} [props.widgets] components mounted by `:::name` lines
 */
export default function Prose({ body, widgets = {} }) {
  const segments = useMemo(() => segmentBody(body), [body])
  const citations = useMemo(() => collectCitations(body), [body])

  const components = useMemo(() => {
    const headingWithId = (Tag) => {
      const Heading = ({ children, ...rest }) => (
        <Tag id={slugify(childText(children))} {...rest}>
          {children}
        </Tag>
      )
      Heading.displayName = `Heading(${Tag})`
      return Heading
    }

    return {
      h2: headingWithId('h2'),
      h3: headingWithId('h3'),
      a({ href = '', children, ...rest }) {
        if (href.startsWith('cite:')) {
          const key = href.slice('cite:'.length)
          const number = citations.indexOf(key) + 1
          return (
            <Link className="citation" to={`/bibliography#${key}`} title={key}>
              <sup>{number > 0 ? number : '?'}</sup>
            </Link>
          )
        }
        if (/^https?:/i.test(href)) {
          return (
            <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
              {children}
            </a>
          )
        }
        return (
          <Link to={href} {...rest}>
            {children}
          </Link>
        )
      },
    }
  }, [citations])

  return (
    <div className="prose">
      {segments.map((segment, i) => {
        if (segment.type === 'widget') {
          const Widget = widgets[segment.name]
          if (!Widget) {
            return (
              <p className="widget-missing" key={`w-${i}`}>
                (interactive element <code>{segment.name}</code> is not available here)
              </p>
            )
          }
          return <Widget key={`w-${i}`} />
        }

        if (segment.type === 'callout') {
          return (
            <Callout kind={segment.kind} key={`c-${i}`}>
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={components} urlTransform={urlTransform}>
                {linkCitations(segment.text)}
              </ReactMarkdown>
            </Callout>
          )
        }

        // Prose is held to a reading measure; widgets are not, so each run of
        // markdown gets its own block to be narrowed.
        return (
          <div className="prose-block" key={`m-${i}`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components} urlTransform={urlTransform}>
              {linkCitations(segment.text)}
            </ReactMarkdown>
          </div>
        )
      })}
    </div>
  )
}
