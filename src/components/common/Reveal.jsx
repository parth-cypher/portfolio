import { motion } from 'framer-motion'
import { revealVariants, sectionViewport } from '../../animations/reveal'

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
