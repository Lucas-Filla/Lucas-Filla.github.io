import { useMediaQuery } from '../lib/useMediaQuery.ts'
import './Picture.css'

type PictureProps = {
  src: string
  still?: string
  alt: string
}

function Picture({ src, still, alt }: PictureProps) {
  const lessMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  if (src.endsWith('.mp4')) {
    return (
      <video
        className="picture"
        src={src}
        poster={still}
        aria-label={alt}
        autoPlay={!lessMotion}
        controls
        loop
        muted
        playsInline
      />
    )
  }

  return <img className="picture" src={lessMotion && still ? still : src} alt={alt} />
}

export default Picture
