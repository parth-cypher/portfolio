import { motion } from 'framer-motion';

const SectionReveal = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ 
        opacity: 1, 
        y: 0,
        transition: {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1], // Custom cinematic cubic-bezier
          delay: delay
        }
      }}
      viewport={{ once: true, margin: "-100px" }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};
export default SectionReveal;