import { personal } from '../data/resume'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border px-4 py-6 sm:px-6 sm:py-8 md:px-8">
      <div className="container-max text-center text-sm text-faint">
        <p>
          © {year} {personal.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
