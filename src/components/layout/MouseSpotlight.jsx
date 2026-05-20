import { useEffect, useRef, useState } from 'react'

const desktopPointer = '(hover: hover) and (pointer: fine)'
const positionEase = 0.072
const opacityEase = 0.11

function MouseSpotlight() {
  const [enabled, setEnabled] = useState(false)
  const spotlightRef = useRef(null)
  const current = useRef({ x: -500, y: -500, opacity: 0 })
  const target = useRef({ x: -500, y: -500, opacity: 0 })
  const frameId = useRef()

  useEffect(() => {
    const mediaQuery = window.matchMedia(desktopPointer)

    function updateEnabled() {
      setEnabled(mediaQuery.matches)
    }

    updateEnabled()
    mediaQuery.addEventListener('change', updateEnabled)

    return () => mediaQuery.removeEventListener('change', updateEnabled)
  }, [])

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    function animate() {
      current.current.x += (target.current.x - current.current.x) * positionEase
      current.current.y += (target.current.y - current.current.y) * positionEase
      current.current.opacity += (target.current.opacity - current.current.opacity) * opacityEase

      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = current.current.opacity.toFixed(3)
        spotlightRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`
      }

      frameId.current = requestAnimationFrame(animate)
    }

    function handleMouseMove(event) {
      target.current.x = event.clientX
      target.current.y = event.clientY
      target.current.opacity = 1

      const isLightHero = event.target instanceof Element && event.target.closest('#home')
      spotlightRef.current?.classList.toggle('is-light-hero', Boolean(isLightHero))
    }

    function handleMouseLeave() {
      target.current.opacity = 0
    }

    frameId.current = requestAnimationFrame(animate)
    window.addEventListener('mousemove', handleMouseMove)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(frameId.current)
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return (
    <div
      ref={spotlightRef}
      className="mouse-spotlight"
      aria-hidden="true"
    />
  )
}

export default MouseSpotlight
