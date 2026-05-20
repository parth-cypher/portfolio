import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiX } from 'react-icons/fi'
import { smoothEase } from '../../animations/reveal'
import projects from '../../data/projects'

function ShowcaseFrame({ showcase, onClose }) {
  const isProjectsOverview = showcase?.type === 'projects'
  const project = showcase?.project

  return (
    <AnimatePresence>
      {showcase && (
        <motion.div
          className="fixed inset-0 z-[90] bg-[#070706]/72 p-3 backdrop-blur-xl sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: smoothEase }}
          role="dialog"
          aria-modal="true"
          aria-label={isProjectsOverview ? 'Featured projects showcase' : `${project?.title} showcase`}
        >
          <motion.div
            className="relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#0d0c0a] text-[#f5f0e7] shadow-[0_40px_120px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 34, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.72, ease: smoothEase }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(210,167,95,0.2),transparent_32%),radial-gradient(circle_at_15%_80%,rgba(245,240,231,0.08),transparent_36%)]" />
            <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
              <p className="text-xs font-medium uppercase text-[#d2a75f]">
                Showcase mode
              </p>
              <button
                type="button"
                onClick={onClose}
                className="grid size-10 place-items-center rounded-full border border-white/10 text-[#c8c1b6] transition hover:border-[#d2a75f]/70 hover:text-[#d2a75f]"
                aria-label="Close showcase"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="relative grid flex-1 gap-8 overflow-y-auto px-5 py-8 sm:px-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:p-10">
              <div>
                <motion.p
                  className="mb-5 text-sm uppercase text-[#c8c1b6]/55"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: smoothEase }}
                >
                  {isProjectsOverview ? 'Selected work' : project?.category}
                </motion.p>
                <motion.h2
                  className="max-w-5xl text-5xl font-semibold uppercase leading-none sm:text-7xl lg:text-9xl"
                  initial={{ opacity: 0, y: 44, filter: 'blur(12px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.9, delay: 0.18, ease: smoothEase }}
                >
                  {isProjectsOverview ? 'Explore Work' : project?.title}
                </motion.h2>
              </div>

              <motion.div
                className="max-w-xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.32, ease: smoothEase }}
              >
                <p className="text-lg leading-8 text-[#c8c1b6]/72">
                  {isProjectsOverview
                    ? 'A focused project frame for the work I am building: practical engineering, calm interfaces, and polished execution.'
                    : project?.description}
                </p>

                <div className="mt-8 grid gap-3">
                  {(isProjectsOverview ? projects : [project]).filter(Boolean).map((item) => (
                    <a
                      key={item.title}
                      href={item.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-5 border border-white/10 bg-white/[0.025] p-4 transition hover:border-[#d2a75f]/60 hover:bg-white/[0.045]"
                    >
                      <span>
                        <span className="block text-base font-medium">{item.title}</span>
                        <span className="mt-1 block text-sm text-[#c8c1b6]/55">{item.category}</span>
                      </span>
                      <FiArrowUpRight className="text-[#d2a75f] transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ShowcaseFrame
