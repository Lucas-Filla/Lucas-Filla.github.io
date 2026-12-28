import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { chapters } from './data/chapters.ts'
import { getSpread } from './spreads.tsx'

function App() {
  const { pathname } = useLocation()
  const spread = getSpread(pathname)

  useEffect(() => {
    document.title = spread.title
  }, [spread.title])

  return (
    <main style={{ padding: '2rem', background: 'var(--paper)' }}>
      <nav style={{ display: 'flex', gap: '1rem' }}>
        {chapters.map((chapter) => (
          <Link key={chapter.path} to={chapter.path}>
            {chapter.name}
          </Link>
        ))}
      </nav>
      <div>Left: {spread.left}</div>
      <div>Right: {spread.right}</div>
    </main>
  )
}

export default App
