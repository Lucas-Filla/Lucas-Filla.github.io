import { useEffect, useRef, useState, type ReactNode } from 'react'
import Icon from './Icon.tsx'
import './Page.css'

type PageProps = {
  side: 'left' | 'right' | 'wide'
  children: ReactNode
}

// Sheet of paper for each side of the book. Longer content scrolls inside the page with an arrow showing there's more
function Page({ side, children }: PageProps) {
  const box = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [canScroll, setCanScroll] = useState(false)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el || !content.current) return

    const check = () => {
      const hidden = el.scrollHeight - el.clientHeight
      setCanScroll(hidden > 2)
      setHasMore(hidden - el.scrollTop > 2)
    }

    const watcher = new ResizeObserver(check)
    watcher.observe(el)
    watcher.observe(content.current)
    el.addEventListener('scroll', check, { passive: true })

    return () => {
      watcher.disconnect()
      el.removeEventListener('scroll', check)
    }
  }, [])

  function scrollDown() {
    const el = box.current
    if (!el) return
    const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ top: el.clientHeight * 0.8, behavior: lessMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className={`page page--${side} ${hasMore ? 'page--more' : ''}`}>
      <div ref={box} className="page__scroll" tabIndex={canScroll ? 0 : undefined}>
        <div ref={content} className="page__content">
          {children}
        </div>
      </div>
      <button
        className="page__down"
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={scrollDown}
      >
        <Icon name="down" />
      </button>
    </div>
  )
}

export default Page
