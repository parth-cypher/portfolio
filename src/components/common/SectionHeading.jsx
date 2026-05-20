import { motion } from 'framer-motion'
import { sectionViewport, staggerContainer, textLine } from '../../animations/reveal'

function SectionHeading({ eyebrow, title, text }) {
  return (
    <motion.div
      className="grid gap-5 border-t border-black/10 pt-8 md:grid-cols-[0.72fr_1.8fr] md:gap-10"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
    >
      <motion.p variants={textLine} className="text-xs font-semibold uppercase text-[#7a5422]/75">
        {eyebrow}
      </motion.p>
      <div>
        <motion.h2 variants={textLine} className="max-w-5xl text-4xl font-medium leading-none text-[#17130e] sm:text-6xl lg:text-7xl">
          {title}
        </motion.h2>
        {text && (
          <motion.p variants={textLine} className="mt-6 max-w-2xl text-base leading-7 text-[#4f4a42]/75">
            {text}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

export default SectionHeading
