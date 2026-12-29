import type { Spread } from '../spreads.tsx'
import Copyright from './Copyright.tsx'
import Ribbon from './Ribbon.tsx'
import Tabs from './Tabs.tsx'
import './Phone.css'

type PhoneProps = {
  spread: Spread
}

function Phone({ spread }: PhoneProps) {
  return (
    <div className="phone">
      <Ribbon />
      <main key={spread.path} className="phone__page">
        {spread.phone}
      </main>
      <Copyright />
      <Tabs chapter={spread.chapter} path={spread.path} />
    </div>
  )
}

export default Phone
