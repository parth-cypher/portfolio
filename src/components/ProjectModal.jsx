import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowUpRight, FiGithub, FiFileText } from 'react-icons/fi';
import { smoothEase } from '../animations/reveal';
import Button from './ui/Button';

function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  const stackLabel = Array.isArray(project.stack) ? project.stack.join(' / ') : project.tech

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: smoothEase,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: {
        duration: 0.4,
        ease: smoothEase
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: smoothEase } }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-black/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-lg border border-black/10 bg-white/70 shadow-2xl shadow-black/15"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-black/10 bg-white/60 text-black/70 backdrop-blur-md transition hover:border-[#17130e]/22 hover:text-[#17130e]"
              aria-label="Close project details"
            >
              <FiX className="text-xl" />
            </button>

            {/* Project Content */}
            <div className="p-8 sm:p-12 lg:p-16">
              <motion.div variants={itemVariants} className="mb-8">
                <p className="text-xs font-bold uppercase text-[#7a5422]/70">
                  {stackLabel}
                </p>
                <h2 className="mt-4 text-5xl font-semibold uppercase leading-none text-[#15120e] md:text-6xl">
                  {project.title}
                </h2>
              </motion.div>

              <motion.div variants={itemVariants} className={`relative mb-12 aspect-[16/9] overflow-hidden rounded-md border border-black/10 bg-gradient-to-br ${project.accent || 'from-[#d2a75f]/16 via-white/30 to-transparent'} shadow-xl shadow-black/10`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(21,18,14,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(21,18,14,0.035)_1px,transparent_1px)] bg-[size:34px_34px]" />
                <div className="absolute bottom-6 left-6 right-6 border border-black/10 bg-[#f8f6f1]/72 p-5 backdrop-blur-md">
                  <p className="text-sm uppercase text-[#7a5422]/74">{project.category}</p>
                  <p className="mt-3 text-3xl font-medium leading-tight text-[#17130e]">{project.signal || project.title}</p>
                </div>
              </motion.div>

              <motion.p variants={itemVariants} className="mb-10 text-lg leading-relaxed text-[#4c4942]/75 lg:max-w-3xl">
                {project.fullDescription || project.description}
              </motion.p>

              {project.stats && project.stats.length > 0 && (
                <motion.div variants={itemVariants} className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {project.stats.map((stat, idx) => (
                    <div key={idx} className="border-l-2 border-[#b1843d]/50 pl-4">
                      <p className="text-3xl font-medium text-[#17130e]">{stat.value}</p>
                      <p className="mt-1 text-sm text-[#57524a]/70">{stat.label}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                <Button href={project.demo} variant="editorialDark" className="px-6 py-3.5" icon={FiArrowUpRight}>
                  Live Demo
                </Button>
                <Button href={project.github} variant="editorialLight" className="px-6 py-3.5" icon={FiGithub}>
                  GitHub
                </Button>
                <Button href={project.caseStudy} variant="light" className="px-6 py-3.5 bg-white/40 border-black/10" icon={FiFileText} target="_blank">
                  Case Study
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
