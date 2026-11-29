import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail, MessageSquare } from 'lucide-react'
import { profile } from '../data/profile'

const socials = [
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'GitHub', href: profile.links.github },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="card relative overflow-hidden px-6 py-16 text-center sm:px-16 sm:py-24"
      >
        <div aria-hidden className="bg-gradient absolute -top-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl" />
        <p className="relative mb-5 font-mono text-xs tracking-[0.2em] text-accent uppercase">Contact</p>
        <h2 className="relative mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Have a Rails product that needs to <span className="text-gradient">scale?</span>
        </h2>
        <p className="relative mx-auto mt-6 max-w-xl text-lg text-muted">
          Whether it’s a role, a collaboration or just a chat about Ruby, my inbox is open.
        </p>

        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="bg-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg shadow-accent/25 transition hover:shadow-accent/40"
          >
            <Mail size={16} /> {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium transition hover:bg-surface-strong"
          >
            {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <a
            href={profile.links.contactForm}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium transition hover:bg-surface-strong"
          >
            <MessageSquare size={16} /> Send a message
          </a>
        </div>

        <div className="relative mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-sm text-muted transition hover:text-fg"
            >
              {s.label}
              <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
