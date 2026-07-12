# Muhammad Sajid — Portfolio

Modern one-page portfolio for a Senior .NET Developer, built with React, Vite, TypeScript, and Tailwind CSS. Includes Framer Motion animations and a **Download CV** button that generates an ATS-friendly PDF from shared resume data.

## Tech Stack

- React 18+ + Vite + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React & react-icons
- `@react-pdf/renderer` (CV PDF generation)

## Getting Started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/     # Navbar, Hero, sections, ResumePDF, CVDownloadButton
  data/
    resume.ts     # Single source of truth for UI + PDF
  App.tsx
  main.tsx
  index.css
```

## CV Download

The **Download CV** button generates `Muhammad-Sajid-CV.pdf` from `src/data/resume.ts` using a dedicated print layout (`ResumePDF.tsx`) — not a screenshot of the page.

## Theme

Use the sun/moon toggle in the navbar to switch between **dark** and **light** mode. Preference is saved in `localStorage` and respects system preference on first visit.

## Customize

Edit `src/data/resume.ts` to update contact info, experience, projects, skills, and education. Both the site and the PDF pick up changes from that file.
