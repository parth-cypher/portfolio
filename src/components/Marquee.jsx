import { motion } from 'framer-motion';

const Marquee = ({ text, speed = 20, reverse = false }) => {
  const marqueeVariants = {
    animate: {
      x: reverse ? [0, 800] : [0, -800],
      y: [0, -15, 0], // Added a subtle vertical drift
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: speed,
          ease: "linear",
        },
        y: {
          repeat: Infinity,
          duration: speed / 1.5,
          ease: "easeInOut",
        },
      },
    },
  };

  return (
    <div className="overflow-hidden whitespace-nowrap flex py-4 select-none pointer-events-none opacity-[0.03]">
      <motion.div
        className="flex text-8xl font-black uppercase leading-none md:text-9xl"
        variants={marqueeVariants}
        animate="animate"
      >
        <span className="mr-20">{text}</span>
        <span className="mr-20">{text}</span>
      </motion.div>
    </div>
  );
};
export default Marquee;
