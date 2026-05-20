import { motion } from 'framer-motion'
import { FiArrowUpRight, FiFileText, FiGithub } from 'react-icons/fi'
import { sectionViewport, softItem, staggerContainer } from '../animations/reveal'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import projects from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="section-space bg-[#f5f4ef]">
      <Container>
        <div className="section-frame">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected builds across AI, full-stack product work, and freelance delivery."
            text="Three focused case frames: one AI workflow with measurable accuracy, one full-stack architecture build, and one real paid client website."
          />

          <motion.div
            className="mt-14 grid gap-5 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
          >
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                variants={softItem}
                whileHover={{ y: -6, transition: { duration: 0.28 } }}
                className="group flex min-h-[34rem] flex-col justify-between border border-black/10 bg-white/45 p-5 shadow-[0_28px_80px_rgba(23,19,14,0.055)] backdrop-blur-sm transition hover:border-[#b1843d]/45 hover:bg-white/62 sm:p-6"
              >
                <div>
                  <div className={`relative mb-8 aspect-[5/4] overflow-hidden border border-black/10 bg-gradient-to-br ${project.accent}`}>
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(21,18,14,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(21,18,14,0.035)_1px,transparent_1px)] bg-[size:34px_34px]" />
                    <div className="absolute left-5 top-5 rounded-[3px] border border-black/10 bg-white/55 px-3 py-2 text-xs font-medium text-[#3f3a33]/72">
                      0{index + 1}
                    </div>
                    <div className="absolute right-5 top-5 rounded-[3px] border border-[#8a5d23]/20 bg-[#f8f6f1]/70 px-3 py-2 text-xs font-medium text-[#7a5422]">
                      {project.status}
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 border border-black/10 bg-[#f8f6f1]/72 p-4 backdrop-blur-md">
                      <p className="text-xs uppercase text-[#7a5422]/74">{project.category}</p>
                      <p className="mt-3 text-2xl font-medium leading-tight text-[#17130e]">{project.signal}</p>
                    </div>
                  </div>

                  <p className="text-xs font-semibold uppercase text-[#7a5422]/74">{project.category}</p>
                  <h3 className="mt-3 text-3xl font-medium leading-tight text-[#15120e]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5f5a52]/72">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-7 text-[#4c4942]/76">
                    {project.description}
                  </p>

                  <div className="mt-5 grid gap-2">
                    {project.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-[#4f4a42]/75">
                        <span className="h-px w-5 bg-[#8a5d23]/45" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="border border-black/10 bg-white/40 px-3 py-1.5 text-xs text-[#4f4a42]/74">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid gap-2">
                  <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">
                    <FiArrowUpRight aria-hidden="true" />
                    Live Demo
                  </a>
                  <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                    <FiGithub aria-hidden="true" />
                    GitHub
                  </a>
                  <a className="project-link" href={project.caseStudy} target="_blank" rel="noreferrer">
                    <FiFileText aria-hidden="true" />
                    Case Study
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Projects
