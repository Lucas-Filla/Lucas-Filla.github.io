import type { Spread } from '../spreads.tsx'
import Copyright from './Copyright.tsx'
import Page from './Page.tsx'
import Ribbon from './Ribbon.tsx'
import Tabs from './Tabs.tsx'
import './Book.css'

type BookProps = {
  spread: Spread
}

function Book({ spread }: BookProps) {
  return (
    <div className="desk">
      <div className="book">
        <Tabs chapter={spread.chapter} path={spread.path} />
        <main className="book__pages">
          {spread.wide ? (
            <Page key={spread.path} side="wide">
              {spread.wide}
            </Page>
          ) : (
            <>
              <Page key={`left-${spread.chapter}`} side="left">
                {spread.left}
              </Page>
              <Page key={`right-${spread.path}`} side="right">
                {spread.right}
              </Page>
            </>
          )}
        </main>
        <Ribbon />
        <Copyright />
      </div>
    </div>
  )
}

export default Book
