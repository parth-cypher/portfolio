import { motion } from 'framer-motion'
import { sectionViewport, softItem, staggerContainer } from '../animations/reveal'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { skillGroups } from '../data/portfolio'

function Skills() {
  return (
    <section id="skills" className="section-space">
      <Container>
        <div className="section-frame">
          <SectionHeading
            eyebrow="Skills"
            title="A practical stack shaped by frontend craft, full-stack growth, and AI work."
            text="The stack is organized around real project needs: polished interfaces, backend architecture, machine learning workflows, and deployment-ready tools."
          />

          <motion.div
            className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
          >
            {skillGroups.map((group, index) => (
              <motion.article
                key={group.title}
                className="min-h-72 border border-black/10 bg-white/38 p-6 shadow-[0_24px_70px_rgba(23,19,14,0.04)] transition hover:-translate-y-1 hover:border-[#b1843d]/45 hover:bg-white/58 sm:p-7"
                variants={softItem}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase text-[#7a5422]/75">{group.title}</p>
                  <span className="text-xs text-[#5f5a52]/45">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="mt-10 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-black/10 bg-white/40 px-3 py-2 text-sm text-[#4f4a42]/78"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Skills
