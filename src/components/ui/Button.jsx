import { FiArrowUpRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { smoothEase } from '../../animations/reveal'
import { scrollToSection } from '../../utils/scroll'

function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  download = false,
  target,
  rel,
  icon: Icon,
  onClick,
}) {
  const styles = {
    primary:
      'border border-[#17130e]/12 bg-[#fbfaf6]/78 text-[#17130e] shadow-[0_12px_30px_rgba(23,19,14,0.055)] hover:border-[#17130e]/22 hover:bg-[#fffdf8] hover:text-[#11100e] hover:shadow-[0_18px_42px_rgba(23,19,14,0.085)]',
    secondary:
      'border border-[#17130e]/10 bg-[#f7f4ee]/62 text-[#17130e] shadow-[0_10px_26px_rgba(23,19,14,0.045)] hover:border-[#17130e]/20 hover:bg-[#fffdf8] hover:shadow-[0_16px_38px_rgba(23,19,14,0.075)]',
    light:
      'border border-[#17130e]/10 bg-[#f4efe6]/55 text-[#17130e] shadow-[0_10px_26px_rgba(23,19,14,0.045)] hover:border-[#17130e]/20 hover:bg-[#fbfaf6] hover:shadow-[0_16px_38px_rgba(23,19,14,0.075)]',
    editorialDark:
      'border border-[#17130e]/14 bg-[#f8f5ef]/86 text-[#17130e] shadow-[0_14px_34px_rgba(23,19,14,0.06)] backdrop-blur-md hover:border-[#17130e]/24 hover:bg-[#fffdf8] hover:shadow-[0_20px_46px_rgba(23,19,14,0.09)]',
    editorialLight:
      'border border-[#17130e]/12 bg-[#fbfaf6]/82 text-[#17130e] shadow-[0_12px_30px_rgba(23,19,14,0.055)] backdrop-blur-md hover:border-[#17130e]/22 hover:bg-[#fffdf8] hover:shadow-[0_18px_42px_rgba(23,19,14,0.085)]',
    gold:
      'border border-[#17130e]/14 bg-[#f8f5ef]/86 text-[#17130e] shadow-[0_14px_34px_rgba(23,19,14,0.06)] backdrop-blur-md hover:border-[#17130e]/24 hover:bg-[#fffdf8] hover:shadow-[0_20px_46px_rgba(23,19,14,0.09)]',
    email:
      'border border-[#17130e]/14 bg-[#fbfaf6]/88 text-[#17130e] shadow-[0_14px_34px_rgba(23,19,14,0.065)] backdrop-blur-md hover:border-[#17130e]/26 hover:bg-[#fffdf8] hover:shadow-[0_20px_46px_rgba(23,19,14,0.095)]',
  }[variant]

  function handleClick(event) {
    if (onClick) {
      event.preventDefault()
      onClick(event)
      return
    }

    if (!download && href?.startsWith('#')) {
      event.preventDefault()
      scrollToSection(href)
    }
  }

  return (
    <motion.a
      href={href}
      download={download}
      target={target || (!download && href?.startsWith('http') ? '_blank' : undefined)}
      rel={rel || (!download && (target === '_blank' || href?.startsWith('http')) ? 'noreferrer' : undefined)}
      onClick={handleClick}
      whileHover={{ y: -3, opacity: 0.96 }}
      whileTap={{ y: 0, scale: 0.99 }}
      transition={{ duration: 0.28, ease: smoothEase }}
      className={`group inline-flex items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-300 ${styles} ${className}`}
    >
      {Icon && (
        <Icon
          className="text-base transition duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
          aria-hidden="true"
        />
      )}
      {children}
      <FiArrowUpRight className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </motion.a>
  )
}

export default Button
