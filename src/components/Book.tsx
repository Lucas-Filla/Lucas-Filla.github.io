import type { Spread } from '../spreads.tsx'
import Copyright from './Copyright.tsx'
import Page from './Page.tsx'
import './Book.css'

type BookProps = {
  spread: Spread
}

function Book({ spread }: BookProps) {
  return (
    <div className="desk">
      <div className="book">
        <main className="book__pages">
          <Page side="left">{spread.left}</Page>
          <Page side="right">{spread.right}</Page>
        </main>
        <Copyright />
      </div>
    </div>
  )
}

export default Book
