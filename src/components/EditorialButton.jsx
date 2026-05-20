import { motion } from 'framer-motion';

const EditorialButton = ({ children, onClick, className = "" }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`px-8 py-3 bg-white text-stone-900 border border-stone-200 
                 rounded-full text-sm font-medium tracking-widest uppercase 
                 shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default EditorialButton;