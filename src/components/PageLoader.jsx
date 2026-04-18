import { useRef, useEffect } from 'react'
import gsap from 'gsap'

function PageLoader() {
  const loaderRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(logoRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
    )
    tl.to(logoRef.current, {
      scale: 0.9, opacity: 0, duration: 0.3, delay: 0.4, ease: 'power2.in'
    })
    tl.to(loaderRef.current, {
      opacity: 0, duration: 0.5, ease: 'power2.inOut',
      onComplete: () => {
        if (loaderRef.current) loaderRef.current.style.display = 'none'
      }
    })
  }, [])

  return (
    <div ref={loaderRef} className="page-loader">
      <span ref={logoRef} className="loader-logo">AB</span>
    </div>
  )
}

export default PageLoader
