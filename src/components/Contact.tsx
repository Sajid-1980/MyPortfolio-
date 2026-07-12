import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { personal } from '../data/resume'
import CVDownloadButton from './CVDownloadButton'

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative surface-alt">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-2xl border border-border p-6 sm:rounded-3xl sm:p-10 md:p-12 lg:p-16"
          style={{
            background:
              'linear-gradient(to bottom right, var(--contact-from), var(--contact-to))',
          }}
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[60px] sm:-right-20 sm:-top-20 sm:h-64 sm:w-64 sm:blur-[80px]"
            style={{ background: 'var(--blob-a)' }}
            aria-hidden
          />

          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Contact
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
            Let&apos;s build something great together
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted sm:mt-4 sm:text-base">
            Open to senior .NET roles, consulting engagements, and ambitious
            product builds. Reach out anytime.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
            <li>
              <a
                href={personal.phoneHref}
                className="btn-surface flex items-center gap-3 rounded-xl px-4 py-3 text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                {personal.phone}
              </a>
            </li>
            <li className="btn-surface flex items-center gap-3 rounded-xl px-4 py-3 text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              {personal.location}
            </li>
            <li>
              <a
                href={personal.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-surface flex items-center gap-3 rounded-xl px-4 py-3 text-sm"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0 text-[#25D366]" />
                WhatsApp — {personal.phone}
              </a>
            </li>
            <li>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-surface flex items-center gap-3 rounded-xl px-4 py-3 text-sm"
              >
                <FaLinkedin className="h-4 w-4 shrink-0 text-accent" />
                <span className="min-w-0 break-all">{personal.linkedinLabel}</span>
              </a>
            </li>
            <li>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-surface flex items-center gap-3 rounded-xl px-4 py-3 text-sm"
              >
                <FaGithub className="h-4 w-4 shrink-0 text-accent" />
                <span className="min-w-0 break-all">{personal.githubLabel}</span>
              </a>
            </li>
          </ul>

          <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-8">
            <CVDownloadButton variant="primary" className="w-full min-[420px]:w-auto" />
            <div className="flex gap-2">
              <a
                href={personal.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#25D366] text-white transition hover:bg-[#1ebe57]"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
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
          </div>
        </motion.div>
      </div>
    </section>
  )
}
