import { useRef, useEffect } from 'react'
import gsap from 'gsap'

function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.4, ease: 'power3' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.4, ease: 'power3' })

    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    // Grow cursor on hoverable elements
    const onEnterHover = () => {
      gsap.to(cursor, { width: 28, height: 28, duration: 0.2 })
    }
    const onLeaveHover = () => {
      gsap.to(cursor, { width: 12, height: 12, duration: 0.2 })
    }

    window.addEventListener('mousemove', onMove)

    const hoverables = document.querySelectorAll('a, button, .card, input, textarea')
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', onEnterHover)
      el.addEventListener('mouseleave', onLeaveHover)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      hoverables.forEach(el => {
        el.removeEventListener('mouseenter', onEnterHover)
        el.removeEventListener('mouseleave', onLeaveHover)
      })
    }
  }, [])

  return <div ref={cursorRef} className="custom-cursor" />
}

export default CustomCursor
