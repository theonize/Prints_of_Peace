import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useBook } from '../state/BookContext.jsx'

const THEMES = ['auto', 'light', 'dark']
const THEME_LABEL = { auto: 'Auto', light: 'Day', dark: 'Night' }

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

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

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
          Prints of Peace — an interactive book in progress. Phase one: the scaffold and the briefs.
        </p>
      </footer>
    </div>
  )
}
