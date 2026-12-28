import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getSpread } from './spreads.tsx'

import Book from './components/Book.tsx'

function App() {
  const { pathname } = useLocation()
  const spread = getSpread(pathname)

  useEffect(() => {
    document.title = spread.title
  }, [spread.title])

  return <Book spread={spread} />
}

export default App
