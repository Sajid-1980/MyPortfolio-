import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SiDotnet,
  SiReact,
  SiTypescript,
  SiDocker,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiFlutter,
  SiKubernetes,
} from 'react-icons/si'
import { FaAws, FaMicrosoft } from 'react-icons/fa'
import { Bot } from 'lucide-react'
import { skillCategories } from '../data/resume'

const highlightIcons = [
  { Icon: SiDotnet, label: '.NET' },
  { Icon: SiReact, label: 'React' },
  { Icon: SiTypescript, label: 'TypeScript' },
  { Icon: FaMicrosoft, label: 'Azure' },
  { Icon: FaAws, label: 'AWS' },
  { Icon: SiDocker, label: 'Docker' },
  { Icon: SiKubernetes, label: 'K8s' },
  { Icon: SiPostgresql, label: 'PostgreSQL' },
  { Icon: SiMongodb, label: 'MongoDB' },
  { Icon: SiRedis, label: 'Redis' },
  { Icon: SiFlutter, label: 'Flutter' },
  { Icon: Bot, label: 'AI / OpenAI' },
]

export default function Skills() {
  const [active, setActive] = useState(0)
  const category = skillCategories[active]

  return (
    <section id="skills" className="section-pad relative surface-alt">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Expertise
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Skills & Technologies
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:mb-10 sm:gap-3 md:gap-4"
        >
          {highlightIcons.map(({ Icon, label }) => (
            <div
              key={label}
              title={label}
              className="icon-btn h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14"
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-label={label} />
            </div>
          ))}
        </motion.div>

        <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mb-6 sm:px-0">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition sm:px-3.5 ${
                active === i ? 'bg-accent text-accent-on' : 'chip-inactive'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="glass rounded-2xl p-4 sm:p-5 md:p-7"
          >
            <h3 className="mb-4 font-display text-base font-semibold text-ink sm:mb-5 sm:text-lg">
              {category.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span className="inline-flex items-center rounded-lg border border-accent/15 bg-accent-soft px-2.5 py-1.5 text-xs text-ink/90 transition hover:border-accent/40 hover:bg-accent/20 sm:px-3 sm:text-sm">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
