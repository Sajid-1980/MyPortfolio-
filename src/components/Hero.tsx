import { motion } from 'framer-motion'
import { MapPin, Phone, ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personal } from '../data/resume'
import CVDownloadButton from './CVDownloadButton'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden section-pad pt-24 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute -left-24 top-16 h-56 w-56 rounded-full blur-[90px] sm:-left-32 sm:top-20 sm:h-72 sm:w-72 sm:blur-[100px]"
          style={{ background: 'var(--blob-a)' }}
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-16 bottom-24 h-72 w-72 rounded-full blur-[100px] sm:-right-20 sm:bottom-32 sm:h-96 sm:w-96 sm:blur-[120px]"
          style={{ background: 'var(--blob-b)' }}
          animate={{ x: [0, -50, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0"
          style={{
            opacity: 1,
            backgroundImage:
              'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:mb-4 sm:text-sm sm:tracking-[0.2em]">
            Available for opportunities
          </p>

          <h1 className="font-display text-[2rem] font-extrabold leading-[1.15] tracking-tight text-ink min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            {personal.name}
          </h1>

          <p className="mt-2 font-display text-lg font-semibold text-muted sm:mt-3 sm:text-xl md:text-2xl">
            {personal.title}
          </p>

          <p className="mt-4 max-w-3xl text-sm font-semibold leading-relaxed text-ink/90 sm:mt-5 sm:text-base md:text-lg lg:text-xl">
            {personal.tagline}
          </p>

          <div className="mt-5 flex flex-col gap-2 text-sm text-muted min-[480px]:mt-6 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center min-[480px]:gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              {personal.location}
            </span>
            <a
              href={personal.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-accent"
            >
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              {personal.phone}
            </a>
          </div>

          <div className="mt-5 flex items-center gap-2 sm:mt-6 sm:gap-3">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub"
            >
              <FaGithub className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-8 flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-10">
            <CVDownloadButton variant="primary" className="w-full min-[420px]:w-auto" />
            <a
              href="#projects"
              className="btn-surface inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-medium min-[420px]:w-auto"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
