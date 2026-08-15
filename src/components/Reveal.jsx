import { useEffect, useRef, useState } from 'react'

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'fade',
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (variant === 'image') {
    return (
      <Tag
        ref={ref}
        className={`img-reveal ${shown ? 'is-shown' : ''} ${className}`}
        {...rest}
      >
        <div className="img-reveal-inner" style={{ transitionDelay: `${delay}ms` }}>
          {children}
        </div>
      </Tag>
    )
  }

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
