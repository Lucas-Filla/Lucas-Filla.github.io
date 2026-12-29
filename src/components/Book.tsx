import { useRef, useState, type CSSProperties } from 'react'
import { chapters } from '../data/chapters.ts'
import { useMediaQuery } from '../lib/useMediaQuery.ts'
import { getSpread, type Spread } from '../spreads.tsx'
import Tabs, { PageTab } from './Tabs.tsx'
import Copyright from './Copyright.tsx'
import Page from './Page.tsx'
import Ribbon from './Ribbon.tsx'
import './Book.css'

type Side = 'left' | 'right'

type Flip = {
  from: Spread
  to: Spread
  route: Spread[] // Every spread you passed during page flips
}

type BookProps = {
  spread: Spread
}

// A name for each page, when the page changes the name is changed too
function getId(side: Side, spread: Spread) {
  if (spread.wide) return spread.path
  return side === 'left' ? `left-${spread.chapter}` : `right-${spread.path}`
}

// Lists the spreads from one chapter to another in the way passed
function getRoute(from: Spread, to: Spread) {
  const step = to.chapter > from.chapter ? 1 : -1
  const route = [from]
  for (let i = from.chapter + step; i !== to.chapter; i += step) {
    route.push(getSpread(chapters[i].path))
  }
  route.push(to)
  return route
}

function Book({ spread }: BookProps) {
  const [current, setCurrent] = useState(spread)
  const [flip, setFlip] = useState<Flip | null>(null)
  const [fade, setFade] = useState({ left: false, right: false })
  const scroll = useRef<Record<string, number>>({})
  const lessMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // flip to a new chapter, or fade within the same one
  if (spread.path !== current.path) {
    const flips = spread.chapter !== current.chapter && !lessMotion
    setCurrent(spread)
    setFlip(flips ? { from: current, to: spread, route: getRoute(current, spread) } : null)
    setFade({
      left: !flips && getId('left', spread) !== getId('left', current),
      right: !flips && getId('right', spread) !== getId('right', current),
    })
  }

  const forward = flip !== null && flip.to.chapter > flip.from.chapter

  // One of the two pages lying flat. During a flip, one side still shows the old page
  function flatPage(side: Side) {
    const staysOld = side === (forward ? 'left' : 'right')
    const source = flip && staysOld ? flip.from : spread
    return (
      <Page
        key={`${side} ${getId(side, source)}`}
        side={side}
        cut={Boolean(source.wide)}
        fade={fade[side]}
        id={getId(side, source)}
        scroll={scroll}
        restore={source === flip?.from}
      >
        {source.wide ?? source[side]}
      </Page>
    )
  }

  // side of turning sheet
  function sheetSide(side: Side, source: Spread, tab: number, chapter: number) {
    return (
      <div className={`sheet sheet--${side}`}>
        <Page
          side={side}
          cut={Boolean(source.wide)}
          id={getId(side, source)}
          scroll={scroll}
          restore={source === flip?.from}
        >
          {source.wide ?? source[side]}
        </Page>
        <PageTab index={tab} chapter={chapter} />
      </div>
    )
  }

  // One sheet turns for each chapter passed
  function turningSheets({ from, to, route }: Flip) {
    const count = route.length - 1

    return Array.from({ length: count }, (_, i) => {
      // This tab moves from one side of the book to the other
      const tab = Math.min(route[i].chapter, route[i + 1].chapter)
      return (
        <div
          key={`${from.path}>${to.path}-${i}`}
          className={`leaf leaf--${forward ? 'forward' : 'back'}`}
          style={{ '--delay': i, '--z-start': count - i, '--z-end': count + i } as CSSProperties}
          onAnimationEnd={(event) => {
            if (i === count - 1 && event.animationName.startsWith('turn')) setFlip(null)
          }}
        >
          {sheetSide(forward ? 'right' : 'left', route[i], tab, from.chapter)}
          {sheetSide(forward ? 'left' : 'right', route[i + 1], tab, to.chapter)}
        </div>
      )
    })
  }

  // The chapters whose tabs are on turning pages
  const turning = flip
    ? {
        first: Math.min(flip.from.chapter, flip.to.chapter),
        last: Math.max(flip.from.chapter, flip.to.chapter) - 1,
      }
    : undefined

  return (
    <div className="desk">
      <div className="book">
        <Tabs chapter={spread.chapter} path={spread.path} turning={turning} />
        <main className="book__pages">
          {spread.wide && !flip ? (
            <Page key={spread.path} side="wide" fade={fade.left} id={spread.path} scroll={scroll}>
              {spread.wide}
            </Page>
          ) : (
            <>
              {flatPage('left')}
              {flatPage('right')}
            </>
          )}
          {flip && (
            <div className="book__turning" aria-hidden="true" inert>
              {turningSheets(flip)}
            </div>
          )}
        </main>
        <Ribbon />
        <Copyright />
      </div>
    </div>
  )
}

export default Book
