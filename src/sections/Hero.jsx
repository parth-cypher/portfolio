import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { FiArrowDownRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { smoothEase } from '../animations/reveal'
import Container from '../components/common/Container'
import Button from '../components/ui/Button'
import { profile, stats } from '../data/portfolio'

const nameWords = profile.name.split(' ')
const heroArtwork = '/images/image1.png'

function Hero() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const headlineY = useTransform(scrollYProgress, [0, 1], ['0rem', '3rem'])
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.42])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0rem', '-2.5rem'])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden bg-[#eceae5] pb-12 pt-28 text-[#15120e] sm:pb-16 lg:min-h-screen lg:pt-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_8%,rgba(255,255,255,0.82),transparent_29rem),radial-gradient(circle_at_84%_18%,rgba(210,167,95,0.14),transparent_24rem),linear-gradient(135deg,#f7f6f2_0%,#eceae5_48%,#dedbd5_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-[#ececec]" />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.42fr_0.58fr] lg:items-end">
          <div>
            <motion.div
              className="mb-10 flex items-center gap-4"
              initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: smoothEase }}
            >
              <motion.div
                className="grid size-16 place-items-center rounded-[4px] border border-black/10 bg-white/55 text-xl font-semibold shadow-[0_18px_45px_rgba(23,19,14,0.075)] backdrop-blur-md"
                whileHover={{ y: -3, rotate: -1, borderColor: 'rgba(138,93,35,0.5)' }}
                transition={{ duration: 0.28 }}
              >
                PP
              </motion.div>
              <div>
                <p className="text-sm font-medium text-[#17130e]">{profile.name}</p>
                <p className="mt-1 text-sm text-[#4f4a42]/70">{profile.role}</p>
              </div>
            </motion.div>

            <motion.p
              className="mb-6 text-xs font-semibold uppercase text-[#7a5422]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: smoothEase }}
            >
              {profile.availability}
            </motion.p>

            <motion.h1
              className="max-w-6xl text-6xl font-semibold uppercase leading-none text-[#17130e] sm:text-7xl md:text-8xl xl:text-9xl 2xl:text-[9.5rem]"
              aria-label={profile.name}
              style={{ y: headlineY, opacity: headlineOpacity }}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.075, delayChildren: 0.22 },
                },
              }}
            >
              {nameWords.map((word) => (
                <span key={word} className="mr-[0.16em] inline-flex overflow-hidden pb-2">
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { y: '105%', opacity: 0, filter: 'blur(12px)' },
                      visible: {
                        y: '0%',
                        opacity: 1,
                        filter: 'blur(0px)',
                        transition: { duration: 0.95, ease: smoothEase },
                      },
                    }}
                    whileHover={{ y: -5, transition: { duration: 0.3, ease: smoothEase } }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="mt-8 max-w-3xl text-lg leading-8 text-[#4c4942]/82"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.42, ease: smoothEase }}
            >
              {profile.headline}
            </motion.p>

            <motion.div
              className="mt-5 max-w-3xl border-l border-[#8a5d23]/40 bg-white/30 px-5 py-4 text-sm leading-7 text-[#4f4a42]/78 shadow-[0_18px_48px_rgba(23,19,14,0.035)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: smoothEase }}
            >
              {profile.building}
            </motion.div>

            <motion.div
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.55, ease: smoothEase }}
            >
              <Button href={`mailto:${profile.email}`} variant="email" icon={FiMail}>
                Start a project
              </Button>
              <Button href="#projects" variant="editorialLight">
                View work
              </Button>
              <Button href={profile.resume} variant="editorialLight" target="_blank">
                Resume
              </Button>
              <div className="flex gap-3 sm:ml-2">
                <a href={profile.github} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-[3px] border border-black/10 bg-white/35 text-[#17130e] transition hover:-translate-y-0.5 hover:border-[#8a5d23]/45 hover:bg-white/60" aria-label="GitHub">
                  <FiGithub aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-[3px] border border-black/10 bg-white/35 text-[#17130e] transition hover:-translate-y-0.5 hover:border-[#8a5d23]/45 hover:bg-white/60" aria-label="LinkedIn">
                  <FiLinkedin aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.aside
            className="lg:pb-2"
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 34, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.34, ease: smoothEase }}
          >
            <div className="border border-black/10 bg-white/42 p-3 shadow-[0_32px_90px_rgba(23,19,14,0.1)] backdrop-blur-md">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#16130f]">
                <motion.img
                  src={heroArtwork}
                  alt="Editorial portrait artwork for Parth P Patil"
                  width="1122"
                  height="1402"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
                  whileHover={{ scale: 1.025, y: -6 }}
                  transition={{ duration: 0.8, ease: smoothEase }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(0,0,0,0.34)),radial-gradient(circle_at_72%_24%,rgba(244,239,230,0.18),transparent_14rem)]" />
                <div className="absolute inset-5 border border-white/12" />
                <p className="absolute bottom-5 left-5 right-5 border border-white/12 bg-black/28 p-4 text-sm leading-6 text-[#f4efe6]/82 backdrop-blur-md">
                  Premium interfaces, built with restraint and a client-ready finish.
                </p>
              </div>
            </div>
            <p className="mt-7 text-xl font-medium leading-8 text-[#3b3832]/88">{profile.tagline}</p>
            <p className="mt-4 text-sm leading-7 text-[#5f5a52]/78">{profile.intro}</p>
          </motion.aside>
        </div>

        <motion.div
          className="mt-14 grid gap-4 border-t border-black/10 pt-6 sm:grid-cols-2 xl:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72, ease: smoothEase }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex min-h-28 items-end justify-between gap-5 border border-black/10 bg-white/28 p-5 shadow-[0_18px_48px_rgba(23,19,14,0.04)]">
              <div>
                <p className="text-3xl font-medium text-[#17130e]">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-[#57524a]/72">{stat.label}</p>
              </div>
              <FiArrowDownRight className="shrink-0 text-[#7a5422]/48" aria-hidden="true" />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

export default Hero
