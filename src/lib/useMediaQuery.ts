import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string, beforeLoad = false) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => beforeLoad, // Used when there's no screen to measure during building
  )
}
