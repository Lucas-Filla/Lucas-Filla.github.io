import type { ReactNode } from 'react'
import './Page.css'

type PageProps = {
  side: 'left' | 'right'
  children: ReactNode
}

// Sheet of paper. Longer content scrolls within the page
function Page({ side, children }: PageProps) {
  return (
    <div className={`page page--${side}`}>
      <div className="page__scroll">
        <div className="page__content">{children}</div>
      </div>
    </div>
  )
}

export default Page
