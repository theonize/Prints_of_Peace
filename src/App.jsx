import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { BookProvider } from './state/BookContext.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Contents from './pages/Contents.jsx'
import Chapter from './pages/Chapter.jsx'
import Bibliography from './pages/Bibliography.jsx'
import NotFound from './pages/NotFound.jsx'

// Hash routing on purpose: the built book is a folder of static files that must
// work from a subdirectory, a plain file server, or a USB stick, with no rewrites.
export default function App() {
  return (
    <BookProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="contents" element={<Contents />} />
            <Route path="chapter/:slug" element={<Chapter />} />
            <Route path="bibliography" element={<Bibliography />} />
            <Route path="sources" element={<Navigate to="/bibliography" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </BookProvider>
  )
}
