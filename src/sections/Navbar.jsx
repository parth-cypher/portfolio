import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { navVariants, smoothEase } from '../animations/reveal'
import Container from '../components/common/Container'
import { navItems, profile } from '../data/portfolio'
import { scrollToSection } from '../utils/scroll'

function Navbar() {
  function handleAnchorClick(event, href) {
    event.preventDefault()
    scrollToSection(href)
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f7f5f0]/72 text-[#15120e] backdrop-blur-xl"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#home" onClick={(event) => handleAnchorClick(event, '#home')} className="group flex items-center gap-3" aria-label={`${profile.name} home`}>
          <span className="grid size-9 place-items-center rounded-[3px] border border-black/10 bg-white/55 text-xs font-semibold shadow-[0_12px_30px_rgba(23,19,14,0.06)] transition group-hover:border-[#8a5d23]/40">
            PP
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium">{profile.name}</span>
            <span className="text-xs text-[#3f3a33]/62">{profile.role}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="nav-link"
              href={item.href}
              onClick={(event) => handleAnchorClick(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <motion.a
          href="#contact"
          onClick={(event) => handleAnchorClick(event, '#contact')}
          className="inline-flex items-center gap-2 rounded-md border border-[#17130e]/12 bg-[#fbfaf6]/78 px-4 py-2 text-sm font-semibold text-[#15120e] shadow-[0_10px_26px_rgba(23,19,14,0.045)] transition-colors duration-300 hover:border-[#17130e]/22 hover:bg-[#fffdf8]"
          whileHover={{ y: -3, opacity: 0.96 }}
          whileTap={{ y: 0, scale: 0.99 }}
          transition={{ duration: 0.28, ease: smoothEase }}
        >
          Collaborate
          <FiArrowUpRight aria-hidden="true" />
        </motion.a>
      </Container>
    </motion.header>
  )
}

export default Navbar
