import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 py-10 text-sm text-faint sm:flex-row sm:px-8">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <p className="font-mono text-xs">Built with React, Vite & Tailwind · Hosted on GitHub Pages</p>
    </footer>
  )
}
