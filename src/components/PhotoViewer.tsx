import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Photo } from '../data/highPoints.ts'
import './PhotoViewer.css'

type PhotoViewerProps = {
  photos: Photo[]
  title: string
  onClose: () => void
  onStep: (by: number) => void
}

function PhotoViewer({ photos, title, onClose, onStep }: PhotoViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  const hasMany = photos.length > 1

  // showModal puts it on top of everything and keeps the keyboard inside it
  useLayoutEffect(() => {
    const el = dialog.current
    el?.showModal()
    return () => el?.close()
  }, [])

  function step(by: number) {
    setIndex((index + by + photos.length) % photos.length)
  }

  function changeState(by: number) {
    setIndex(0)
    onStep(by)
  }

  function handleKey(event: KeyboardEvent) {
    // Stops Escape from also closing the card underneath
    event.stopPropagation()
    if (!hasMany) return
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={`Photos of ${title}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={handleKey}
      // Clicking the dark area around closes photo
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <figure className="viewer__photo">
        <img src={photo.src} alt={photo.alt} />
        <figcaption>
          {hasMany && (
            <button onClick={() => step(-1)} aria-label="Previous photo">
              ←
            </button>
          )}
          <span aria-live="polite">
            {title}
            {hasMany && `, ${index + 1} of ${photos.length}`}
          </span>
          {hasMany && (
            <button onClick={() => step(1)} aria-label="Next photo">
              →
            </button>
          )}
        </figcaption>
      </figure>
      <button
        className="viewer__side viewer__side--left"
        onClick={() => changeState(-1)}
        aria-label="Previous state"
      >
        ←
      </button>
      <button
        className="viewer__side viewer__side--right"
        onClick={() => changeState(1)}
        aria-label="Next state"
      >
        →
      </button>
      <button className="viewer__close" onClick={onClose} aria-label="Close photos">
        ×
      </button>
    </dialog>
  )
}

export default PhotoViewer
