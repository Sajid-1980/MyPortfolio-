import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/resume'

export default function Education() {
  const edu = education[0]

  return (
    <section id="education" className="section-pad relative">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Academics
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Education
          </h2>

          <div className="mt-8 max-w-2xl sm:mt-10">
            <article className="glass flex flex-col gap-4 rounded-2xl p-5 transition hover:border-accent/30 min-[480px]:flex-row min-[480px]:gap-5 sm:p-6 md:p-8">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent sm:h-12 sm:w-12">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-ink sm:text-lg md:text-xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent-dim sm:text-base">
                  {edu.institution}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {edu.location} · {edu.period}
                </p>
              </div>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
