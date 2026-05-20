import { motion } from 'framer-motion'
import { FiArrowUpRight, FiFileText, FiMail } from 'react-icons/fi'
import { sectionViewport, softItem, staggerContainer, textLine } from '../animations/reveal'
import Container from '../components/common/Container'
import Button from '../components/ui/Button'
import { profile, socials } from '../data/portfolio'

function Contact() {
  const contactLinks = [
    ...socials,
    { label: 'Resume', href: profile.resume, icon: FiFileText },
  ]

  return (
    <section id="contact" className="section-space pb-16">
      <Container>
        <motion.div
          className="section-frame"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
        >
          <motion.p variants={textLine} className="text-xs font-semibold uppercase text-[#7a5422]/80">
            Contact
          </motion.p>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <motion.div variants={textLine}>
              <h2 className="max-w-5xl text-5xl font-semibold uppercase leading-none text-[#17130e] sm:text-7xl lg:text-8xl">
                Let&apos;s build with calm precision.
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#4f4a42]/76">
                Open to freelance websites, polished frontend builds, and projects where design and engineering both matter. The best first step is a short email with the goal, timeline, and current stage.
              </p>
            </motion.div>

            <motion.div variants={softItem} className="border border-black/10 bg-white/42 p-6 shadow-[0_24px_70px_rgba(23,19,14,0.05)] sm:p-7">
              <p className="text-sm font-medium text-[#17130e]">Project inquiries</p>
              <p className="mt-3 text-sm leading-7 text-[#5f5a52]/78">
                I reply with a clear next step, whether that is a quick scope call, a website direction, or a build plan.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button href={`mailto:${profile.email}`} variant="email" icon={FiMail}>
                  Email Parth
                </Button>
                <Button href={profile.resume} variant="editorialLight" target="_blank">
                  Resume
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-10 grid gap-4 md:grid-cols-[1.1fr_1.4fr]"
            variants={staggerContainer}
          >
            <motion.a
              href={`mailto:${profile.email}`}
              className="group border border-[#17130e]/10 bg-white/38 p-6 shadow-[0_24px_70px_rgba(23,19,14,0.045)] transition hover:-translate-y-1 hover:border-[#17130e]/22 hover:bg-[#fffdf8]/70 sm:p-7"
              variants={softItem}
            >
              <div className="mb-10 flex items-center justify-between text-[#5f5a52]/55">
                <FiMail className="text-2xl text-[#8a5d23]" aria-hidden="true" />
                <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
              </div>
              <p className="text-sm uppercase text-[#5f5a52]/58">Email</p>
              <p className="mt-4 break-words text-2xl font-medium text-[#17130e]">
                {profile.email}
              </p>
            </motion.a>

            <motion.div className="grid grid-cols-2 gap-4 xl:grid-cols-5" variants={staggerContainer}>
              {contactLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    className="group flex min-h-32 flex-col justify-between border border-[#17130e]/10 bg-white/32 p-5 text-sm text-[#4f4a42]/76 shadow-[0_18px_50px_rgba(23,19,14,0.035)] transition hover:-translate-y-1 hover:border-[#17130e]/22 hover:bg-[#fffdf8]/70 hover:text-[#17130e]"
                    variants={softItem}
                  >
                    <Icon className="text-xl transition group-hover:-translate-y-0.5 group-hover:scale-105" aria-hidden="true" />
                    <span className="flex items-center justify-between gap-3">
                      {social.label}
                      <FiArrowUpRight className="opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                    </span>
                  </motion.a>
                )
              })}
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

export default Contact
