import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../data/chapters.ts'
import './Tabs.css'

type TabsProps = {
  chapter: number
  path: string
}

// determine if tab is on left (passed) or right (ahead / current (sticks onto page))
function getPlace(i: number, chapter: number) {
  if (i > chapter) {
    return 'ahead'
  }
  if (i < chapter) {
    return 'passed'
  }
  return 'current'
}

function getCurrent(tabPath: string, path: string) {
  if (tabPath === path) {
    return 'page'
  }
  if (path.startsWith(`${tabPath}/`)) {
    return 'true'
  }
  return undefined
}

function Tabs({ chapter, path }: TabsProps) {
  return (
    <nav className="tabs" aria-label="Chapters">
      {chapters.map((item, i) => (
        <Link
          key={item.path}
          to={item.path}
          className={`tab tab--${getPlace(i, chapter)}`}
          style={
            {
              '--tab-color': item.color,
              '--row': i,
              '--away': Math.abs(i - chapter),
            } as CSSProperties
          }
          aria-current={getCurrent(item.path, path)}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  )
}

export default Tabs
