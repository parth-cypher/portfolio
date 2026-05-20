import { motion, useScroll, useSpring } from 'framer-motion'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  })

  return (
    <motion.div
      className="fixed left-0 top-0 z-[70] h-px w-full origin-left bg-gradient-to-r from-brass via-porcelain to-brass/20"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

export default ScrollProgress
