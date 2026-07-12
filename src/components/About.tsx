import { motion } from 'framer-motion'
import { personal } from '../data/resume'

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            About
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Building systems that scale
          </h2>
          <div className="mt-6 max-w-3xl border-l-2 border-accent/50 pl-4 sm:mt-8 sm:pl-6">
            <p className="text-sm leading-relaxed text-muted sm:text-base md:text-lg">
              {personal.summary}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
