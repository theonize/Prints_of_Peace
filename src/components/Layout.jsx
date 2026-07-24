import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useBook } from '../state/BookContext.jsx'
import { contentStats } from '../book/content.js'

const THEMES = ['auto', 'light', 'dark']
const THEME_LABEL = { auto: 'Auto', light: 'Day', dark: 'Night' }

// Fixed at build time along with the content itself.
const stats = contentStats()

export default function Layout() {
  const { theme, setTheme, lens } = useBook()
  const location = useLocation()

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'auto') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
  }, [theme])

  // The whole page carries the current print, so accents follow the reader.
  useEffect(() => {
    document.documentElement.setAttribute('data-lens', lens)
  }, [lens])

  // Turning to a new chapter starts at the top — but an anchored link, such as a
  // citation into the bibliography, owns the scroll position. Without the guard
  // this effect runs after the target page has scrolled and undoes it.
  useEffect(() => {
    if (location.hash) return
    window.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

  const cycleTheme = () => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length])

  return (
    <div className="shell">
      <header className="masthead">
        <Link className="wordmark" to="/">
          <span className="wordmark-title">Prints of Peace</span>
          <span className="wordmark-sub">One seal, many prints</span>
        </Link>
        <nav className="masthead-nav" aria-label="Book">
          <NavLink to="/contents">Contents</NavLink>
          <NavLink to="/bibliography">Sources</NavLink>
          <button type="button" className="theme-toggle" onClick={cycleTheme} title="Light, dark, or follow the system">
            {THEME_LABEL[theme]}
          </button>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="colophon">
        <p>
          Prints of Peace — an interactive book in progress. {stats.written} of {stats.total} chapters and cells
          written.
        </p>
      </footer>
    </div>
  )
}
