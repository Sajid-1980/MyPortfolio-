import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative surface-alt">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-12"
        >
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Career
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Experience
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-accent/20 to-transparent sm:left-4 md:left-1/2 md:-translate-x-px"
            aria-hidden
          />

          <ul className="space-y-8 sm:space-y-10">
            {experience.map((job, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.li
                  key={`${job.company}-${job.period}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative md:grid md:grid-cols-2 md:gap-10"
                >
                  <span
                    className="absolute left-3 top-3 z-10 flex h-2.5 w-2.5 -translate-x-1/2 items-center justify-center rounded-full bg-accent shadow-[0_0_12px_var(--glow)] sm:left-4 sm:h-3 sm:w-3 md:left-1/2"
                    aria-hidden
                  />

                  <div
                    className={`ml-8 sm:ml-10 md:ml-0 ${
                      isLeft ? 'md:pr-10 md:text-right' : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <div className="glass group rounded-2xl p-4 transition duration-300 hover:border-accent/30 sm:p-5 md:p-6">
                      <div
                        className={`mb-2 flex items-center gap-2 text-accent ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        <Briefcase className="h-4 w-4 shrink-0" />
                        <span className="text-xs font-semibold uppercase tracking-wider">
                          {job.period}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-ink sm:text-lg md:text-xl">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent-dim">
                        {job.company}
                      </p>
                      <p className="mt-0.5 text-sm text-faint">{job.location}</p>
                      <ul
                        className={`mt-3 space-y-2 text-sm leading-relaxed text-muted sm:mt-4 ${
                          isLeft ? 'md:text-left' : ''
                        }`}
                      >
                        {job.highlights.map((h) => (
                          <li key={h} className="flex gap-2 text-left">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
