import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Book from './components/Book.tsx'
import Phone from './components/Phone.tsx'
import { useMediaQuery } from './lib/useMediaQuery.ts'
import { getSpread } from './spreads.tsx'

function App() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const isDesktop = useMediaQuery('(min-width: 1000px)', true)
  const spread = getSpread(pathname)

  useEffect(() => {
    document.title = spread.title
  }, [spread.title])

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return isDesktop ? <Book spread={spread} /> : <Phone spread={spread} />
}

export default App
