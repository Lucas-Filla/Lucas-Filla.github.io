import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../data/chapters.ts'
import './Tabs.css'

type TabsProps = {
  chapter: number
  path: string
  turning?: { first: number; last: number } // Chapters whose tabs are on turning pages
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

// The way a tab looks when book is open @ page
function getLook(i: number, chapter: number) {
  return {
    className: `tab tab--${getPlace(i, chapter)}`,
    style: {
      '--tab-color': chapters[i].color,
      '--row': i,
      '--away': Math.abs(i - chapter),
    } as CSSProperties,
  }
}

function Tabs({ chapter, path, turning }: TabsProps) {
  const goingBack = turning && chapter === turning.first
  const sheets = turning ? turning.last - turning.first + 1 : 1

  return (
    <nav className="tabs" aria-label="Chapters" style={{ '--sheets': sheets } as CSSProperties}>
      {chapters.map((item, i) => {
        const { className, style } = getLook(i, chapter)
        const isTurning = turning && i >= turning.first && i <= turning.last
        // Tabs must wait to move til they're covered
        const isWaiting = turning && (goingBack ? i > turning.last : i < turning.first)
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`${className} ${isTurning ? 'tab--turning' : ''} ${isWaiting ? 'tab--waiting' : ''}`}
            style={style}
            aria-current={getCurrent(item.path, path)}
          >
            {item.name}
          </Link>
        )
      })}
    </nav>
  )
}

type PageTabProps = {
  index: number
  chapter: number
}

// tab attached to turning page
export function PageTab({ index, chapter }: PageTabProps) {
  return <span {...getLook(index, chapter)}>{chapters[index].name}</span>
}

export default Tabs
