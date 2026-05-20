import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { softItem } from '../../animations/reveal'

function ProjectCard({ project, onOpenShowcase }) {
  return (
    <motion.article
      className="group relative flex min-h-[27rem] flex-col justify-between overflow-hidden border border-black/10 bg-white/35 p-6 shadow-[0_24px_70px_rgba(23,19,14,0.045)] transition hover:border-[#b1843d]/45 hover:bg-white/50 sm:p-7"
      variants={softItem}
      whileHover={{ y: -8, scale: 1.012, transition: { duration: 0.32 } }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-[#d2a75f]/10 to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />
      <div className="relative">
        <div className="mb-10 flex items-center justify-between gap-4 text-xs uppercase text-[#5f5a52]/55">
          <span>{project.category}</span>
          <span>{project.status}</span>
        </div>
        <h3 className="max-w-sm text-3xl font-medium leading-none text-[#17130e] sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-6 max-w-md leading-7 text-[#4f4a42]/75">{project.description}</p>
      </div>

      <div className="relative">
        <div className="mb-7 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-black/10 bg-white/25 px-3 py-1 text-xs text-[#4f4a42]/68">
              {item}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
            <FiGithub aria-hidden="true" />
            GitHub
          </a>
          <button className="project-link" type="button" onClick={() => onOpenShowcase({ type: 'project', project })}>
            <FiArrowUpRight aria-hidden="true" />
            Open Project
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
