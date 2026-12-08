import { useState } from 'react'

interface Props {
  src: string
  alt: string
  className?: string
}

/** Image with a soft beige fallback so a broken URL never leaves a hole. */
export default function SmartImage({ src, alt, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-beige to-ivory ${className}`}
      />
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
}