import { motion } from 'framer-motion'
import { sectionViewport, softItem, smoothEase, staggerContainer } from '../animations/reveal'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import { education, profile, services } from '../data/portfolio'

function About() {
  return (
    <section id="about" className="section-space">
      <Container>
        <div className="section-frame">
          <SectionHeading
            eyebrow="About"
            title="A calm builder with a founder mindset and a practical eye for premium digital work."
            text={profile.about}
          />

          <motion.div
            className="mt-12 overflow-hidden border border-black/10 bg-[#f8f5ef]/48 p-3 shadow-[0_28px_90px_rgba(23,19,14,0.055)] backdrop-blur-md sm:p-5"
            variants={softItem}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.42, ease: smoothEase }}
          >
            <div className="relative min-h-[26rem] overflow-hidden bg-[radial-gradient(circle_at_24%_20%,rgba(255,255,255,0.82),transparent_18rem),linear-gradient(135deg,rgba(244,239,230,0.94),rgba(232,226,216,0.72))] p-6 sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute left-[18%] top-[18%] h-64 w-64 rounded-full bg-white/48 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 right-[10%] h-64 w-[42rem] bg-[#cfc6b7]/24 blur-3xl" />
              <div className="pointer-events-none absolute inset-5 border border-white/50" />

              <div className="relative grid min-h-[22rem] gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
                <motion.div
                  className="max-w-xl self-start"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <p className="text-xs font-semibold uppercase text-[#7a5422]/72">Creative Technology</p>
                  <h3 className="mt-5 text-4xl font-medium uppercase leading-none text-[#17130e] sm:text-5xl lg:text-6xl">
                    Calm systems, cinematic restraint.
                  </h3>
                  <p className="mt-6 max-w-md text-sm leading-7 text-[#4f4a42]/76">
                    Interfaces shaped with space, rhythm, and quiet confidence instead of noise.
                  </p>
                </motion.div>

                <motion.div
                  className="relative min-h-72"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <motion.div
                    className="absolute right-0 top-2 h-44 w-[76%] border border-black/10 bg-white/34 shadow-[0_28px_70px_rgba(23,19,14,0.07)] backdrop-blur-sm"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.55, ease: smoothEase }}
                  />
                  <motion.div
                    className="absolute bottom-7 left-0 h-44 w-[58%] border border-black/10 bg-[#f4efe6]/58 shadow-[0_24px_60px_rgba(23,19,14,0.06)] backdrop-blur-sm"
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className="absolute right-[12%] top-16 h-px w-[42%] bg-black/18" />
                  <div className="absolute right-[12%] top-24 h-px w-[26%] bg-black/12" />
                  <div className="absolute bottom-24 left-[10%] h-px w-[34%] bg-[#8a5d23]/24" />
                  <motion.div
                    className="absolute bottom-0 right-[8%] grid size-24 place-items-center border border-black/10 bg-[#fbfaf6]/76 text-sm font-semibold text-[#17130e] shadow-[0_20px_52px_rgba(23,19,14,0.07)]"
                    animate={{ y: [0, -10, 0], rotate: [0, -1, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    PP
                  </motion.div>
                  <div className="absolute left-[18%] top-8 h-20 w-20 border border-black/10 bg-white/24" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
          >
            {services.map((service) => {
              const Icon = service.icon
              return (
                <motion.article
                  key={service.title}
                  variants={softItem}
                  className="min-h-64 border border-black/10 bg-white/38 p-6 shadow-[0_24px_70px_rgba(23,19,14,0.045)] backdrop-blur-sm transition hover:border-[#b1843d]/45 hover:bg-white/58 sm:p-7"
                  whileHover={{ y: -5, transition: { duration: 0.28 } }}
                >
                  <Icon className="mb-10 text-2xl text-[#8a5d23]" aria-hidden="true" />
                  <h3 className="text-2xl font-medium text-[#17130e]">{service.title}</h3>
                  <p className="mt-4 max-w-md leading-7 text-[#4f4a42]/74">{service.text}</p>
                </motion.article>
              )
            })}
          </motion.div>

          <motion.div
            className="mt-8 border border-black/10 bg-white/28 p-5 sm:p-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
          >
            <motion.div variants={softItem} className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-[#7a5422]/75">Education</p>
                <h3 className="mt-2 text-2xl font-medium text-[#17130e]">Academic path, built steadily.</h3>
              </div>
              <p className="text-sm text-[#5f5a52]/70">Second Year BTech CSE</p>
            </motion.div>

            <div className="grid gap-3 md:grid-cols-3">
              {education.map((item) => (
                <motion.article
                  key={item.level}
                  variants={softItem}
                  className="border border-black/10 bg-white/36 p-5"
                >
                  <p className="text-xs font-semibold uppercase text-[#7a5422]/72">{item.level}</p>
                  <p className="mt-4 text-base font-medium leading-6 text-[#17130e]">{item.institution}</p>
                  <p className="mt-3 text-sm text-[#5f5a52]/72">{item.location}</p>
                  {item.detail && <p className="mt-3 text-sm font-medium text-[#4f4a42]/82">{item.detail}</p>}
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default About
