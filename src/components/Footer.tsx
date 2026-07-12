import { personal } from '../data/resume'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border px-4 py-6 sm:px-6 sm:py-8 md:px-8">
      <div className="container-max flex flex-col items-center justify-between gap-2 text-center text-sm text-faint sm:flex-row sm:gap-3 sm:text-left">
        <p>
          © {year} {personal.name}. All rights reserved.
        </p>
        <p className="text-xs">
          Built with React, TypeScript & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
