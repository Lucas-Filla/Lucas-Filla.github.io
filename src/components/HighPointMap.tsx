import { useState, type KeyboardEvent } from 'react'
import states from '../data/usStates.json'
import { highPoints } from '../data/highPoints.ts'
import PhotoViewer from './PhotoViewer.tsx'
import './HighPointMap.css'

const visited = highPoints.flatMap((point) => {
  const state = states.find((s) => s.name === point.state)
  return state ? [{ ...state, ...point }] : []
})
const notVisited = states.filter((s) => !visited.some((point) => point.name === s.name))

function HighPointMap() {
  const [open, setOpen] = useState<number | null>(null)
  const [viewing, setViewing] = useState(false)
  const point = open === null ? null : visited[open]

  function toggle(i: number) {
    setOpen(open === i ? null : i)
  }

  function step(by: number) {
    if (open === null) return
    setOpen((open + by + visited.length) % visited.length)
  }

  function handleKey(event: KeyboardEvent, i: number) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggle(i)
    }
  }

  return (
    <div className="map" onKeyDown={(event) => event.key === 'Escape' && setOpen(null)}>
      <div className="map__frame">
        <svg viewBox="14 10 946 600" role="group" aria-label="State high points I've reached">
          {notVisited.map((state) => (
            <path key={state.name} className="state" d={state.path} />
          ))}
          {/* Invisible circles that make tiny states (all the upper east ones :/ ) easier to click */}
          {visited.map((state, i) => (
            <circle
              key={state.name}
              className="map__target"
              cx={state.x}
              cy={state.y}
              r="16"
              onClick={() => toggle(i)}
            />
          ))}
          {visited.map((state, i) => (
            <path
              key={state.name}
              className="state state--visited"
              d={state.path}
              role="button"
              tabIndex={0}
              aria-label={`${state.peak}, ${state.name}`}
              aria-pressed={open === i}
              onClick={() => toggle(i)}
              onKeyDown={(event) => handleKey(event, i)}
            />
          ))}
          {/* Marks the peak of state picked on the map */}
          {point && (
            <g className="mountain" transform={`translate(${point.x} ${point.y})`}>
              <path className="mountain__rock" d="M0 -17 L17 13 H-17 Z" />
              <path
                className="mountain__snow"
                d="M0 -17 L6.8 -5 L2.5 -7.5 L0 -4 L-2.5 -7.5 L-6.8 -5 Z"
              />
            </g>
          )}
        </svg>

        <div aria-live="polite">
          {point && open !== null && (
            <div className="map__card">
              <button className="map__close" onClick={() => setOpen(null)} aria-label="Close">
                ×
              </button>
              {point.photos.length > 0 && (
                <button
                  className="map__photo"
                  onClick={() => setViewing(true)}
                  aria-label={`See photos of ${point.peak}`}
                >
                  <img
                    src={point.photos[0].src}
                    alt=""
                    style={{ objectPosition: point.photos[0].focus }}
                  />
                  {point.photos.length > 1 && <span>{point.photos.length} photos</span>}
                </button>
              )}
              <p>{point.peak}</p>
              <p className="map__details">{point.state}</p>
              <p className="map__details">{point.date}</p>
              <div className="map__steps">
                <button onClick={() => step(-1)} aria-label="Previous high point">
                  ←
                </button>
                <span>
                  {open + 1} of {visited.length}
                </span>
                <button onClick={() => step(1)} aria-label="Next high point">
                  →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {viewing && point && (
        <PhotoViewer
          photos={point.photos}
          title={point.peak}
          onClose={() => setViewing(false)}
          onStep={step}
        />
      )}

      <p className="map__caption">{visited.length} of 50 so far. Pick a state to see the trip.</p>
      <ul className="map__list">
        {visited.map((state, i) => (
          <li key={state.name}>
            <button onClick={() => toggle(i)} aria-pressed={open === i}>
              {state.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default HighPointMap
