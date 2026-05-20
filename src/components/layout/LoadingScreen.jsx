import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../../data/portfolio'

function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#ececec]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="relative flex flex-col items-center px-6 text-center"
            initial={{ opacity: 0, y: 18, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8 h-px w-36 overflow-hidden bg-black/10">
              <motion.div
                className="h-full bg-gradient-to-r from-transparent via-brass to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.15, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.15 }}
              />
            </div>
            <p className="text-4xl font-semibold uppercase leading-none text-[#17130e] sm:text-6xl">
              {profile.name}
            </p>
            <p className="mt-5 text-xs font-medium uppercase text-[#7a5422]">
              {profile.role}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen
