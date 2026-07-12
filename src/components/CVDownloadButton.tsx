import { Download, Loader2 } from 'lucide-react'
import { useState } from 'react'

interface CVDownloadButtonProps {
  variant?: 'primary' | 'ghost' | 'nav'
  className?: string
  label?: string
}

export default function CVDownloadButton({
  variant = 'primary',
  className = '',
  label = 'Download CV',
}: CVDownloadButtonProps) {
  const [loading, setLoading] = useState(false)

  const handleDownload = async () => {
    if (loading) return
    setLoading(true)
    try {
      const [{ pdf }, { default: ResumePDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./ResumePDF'),
      ])
      const blob = await pdf(<ResumePDF />).toBlob()
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = 'Muhammad-Sajid-CV.pdf'
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Failed to generate CV PDF:', error)
    } finally {
      setLoading(false)
    }
  }

  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:cursor-wait disabled:opacity-70'

  const variants = {
    primary:
      'bg-accent px-5 py-2.5 text-accent-on shadow-[0_0_24px_var(--glow)] hover:bg-accent-dim hover:shadow-[0_0_32px_var(--glow)]',
    ghost: 'btn-surface px-5 py-2.5',
    nav: 'bg-accent px-3 py-2 text-sm text-accent-on hover:bg-accent-dim sm:px-4',
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      className={`${base} ${variants[variant]} ${className}`}
      aria-label="Download CV as PDF"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      {loading ? (
        <span>Generating…</span>
      ) : variant === 'nav' ? (
        <>
          <span className="hidden min-[360px]:inline">{label}</span>
          <span className="min-[360px]:hidden">CV</span>
        </>
      ) : (
        label
      )}
    </button>
  )
}
