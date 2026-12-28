import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { chapters } from './data/chapters.ts'
import { getSpread } from './spreads.tsx'

import Book from './components/Book.tsx'

function App() {
  const { pathname } = useLocation()
  const spread = getSpread(pathname)

  useEffect(() => {
    document.title = spread.title
  }, [spread.title])

  return (
  <>
    {/* Temporary!!! */}
    <nav style={{ position: 'fixed', top: 2, left: 80, display: 'flex', gap: '1rem' }}>
      {chapters.map((chapter) => (
        <Link key={chapter.path} to={chapter.path}>
          {chapter.name}
        </Link>
      ))}
    </nav>
    <Book spread={spread} />
  </>
)
}

export default App
