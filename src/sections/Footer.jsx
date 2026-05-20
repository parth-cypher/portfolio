import { motion } from 'framer-motion'
import { sectionViewport, softItem } from '../animations/reveal'
import Container from '../components/common/Container'
import { profile, socials } from '../data/portfolio'
import { getYear } from '../utils/format'

function Footer() {
  return (
    <footer className="pb-8">
      <Container>
        <motion.div
          className="flex flex-col gap-5 border-t border-black/10 py-7 text-sm text-[#5f5a52]/62 lg:flex-row lg:items-center lg:justify-between"
          variants={softItem}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
        >
          <p>{profile.name} / {profile.role} / {profile.location} / {getYear()}</p>
          <div className="flex flex-wrap gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="transition hover:text-[#17130e]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </motion.div>
      </Container>
    </footer>
  )
}

export default Footer
