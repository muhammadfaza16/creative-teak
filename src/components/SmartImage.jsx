import { useEffect, useRef, useState } from 'react'

/**
 * Calm progressive image wrapper.
 * Priority / cached images reveal immediately without a blank placeholder flash;
 * lazy images fade in smoothly in 180ms without layout shift.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  priority = false,
  ...rest
}) {
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(priority)

  useEffect(() => {
    if (priority) {
      setLoaded(true)
      return
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [src, priority])

  return (
    <span className={`smart-img-wrap ${loaded ? 'is-loaded' : ''} ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        {...rest}
      />
    </span>
  )
}
