import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { personal } from '../data/resume'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="pointer-events-none fixed right-3 bottom-3 z-50 flex flex-col items-center gap-2.5 sm:right-5 sm:bottom-5 sm:gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            key="go-top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-[var(--shadow-nav)] transition hover:border-accent/40 hover:text-accent sm:h-12 sm:w-12"
            aria-label="Go to top"
            title="Go to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={personal.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/35 transition hover:scale-105 hover:bg-[#1ebe57] sm:h-14 sm:w-14"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  )
}
