import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FolderKanban } from 'lucide-react'
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from '../data/resume'

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All')

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-8 sm:mb-10"
        >
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Portfolio
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Enterprise platforms spanning ERP, AI agents, POS, healthcare, and logistics.
          </p>
        </motion.div>

        <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition sm:px-3.5 ${
                filter === cat
                  ? 'bg-accent text-accent-on'
                  : 'chip-inactive'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.ul
          layout
          className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <article className="glass flex h-full flex-col rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_20px_40px_-20px_var(--glow)] sm:p-5 md:p-6 md:hover:-translate-y-1.5">
                  <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent sm:h-10 sm:w-10">
                      <FolderKanban className="h-5 w-5" />
                    </span>
                    <span className="rounded-md border border-accent/20 bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-ink transition group-hover:text-accent sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="tag-muted rounded-md px-2 py-0.5 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
