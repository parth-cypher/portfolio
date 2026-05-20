import { motion } from 'framer-motion'
import { softItem } from '../../animations/reveal'

function SkillTile({ skill, index }) {
  const Icon = skill.icon

  return (
    <motion.div
      className="min-h-36 border-b border-r border-black/10 bg-white/25 p-5 transition hover:bg-white/55"
      variants={softItem}
      whileHover={{ y: -4, scale: 1.015, transition: { duration: 0.26 } }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#5f5a52]/45">{String(index + 1).padStart(2, '0')}</span>
        <Icon className="text-lg text-[#8a5d23]/85" aria-hidden="true" />
      </div>
      <p className="mt-10 text-xl font-medium text-[#17130e]">{skill.name}</p>
    </motion.div>
  )
}

export default SkillTile
