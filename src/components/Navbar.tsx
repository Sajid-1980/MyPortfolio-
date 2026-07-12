import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, personal } from '../data/resume'
import CVDownloadButton from './CVDownloadButton'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'glass shadow-[var(--shadow-nav)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-3.5 md:px-8">
        <a
          href="#hero"
          className="min-w-0 truncate font-display text-sm font-bold tracking-tight text-ink transition hover:text-accent sm:text-base md:text-lg"
          onClick={() => setOpen(false)}
        >
          {personal.name.split(' ')[0]}
          <span className="text-accent">.</span>
          <span className="hidden min-[380px]:inline">
            {personal.name.split(' ').slice(1).join('')}
          </span>
          <span className="min-[380px]:hidden">S</span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-2.5 py-2 text-sm text-muted transition hover:bg-overlay hover:text-accent lg:px-3"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <CVDownloadButton variant="nav" className="hidden sm:inline-flex" />
          <button
            type="button"
            className="icon-btn xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`glass border-t border-border xl:hidden ${
          open ? 'block' : 'hidden'
        }`}
      >
        <ul className="container-max flex max-h-[min(70vh,32rem)] flex-col gap-1 overflow-y-auto px-4 py-4 sm:px-6 md:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-3 py-3 text-muted transition hover:bg-overlay hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2 sm:hidden">
            <CVDownloadButton variant="primary" className="w-full" />
          </li>
        </ul>
      </div>
    </header>
  )
}
