import { motion } from 'motion/react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { CAREER_START, profile } from '../data/profile'
import CodeCard from './CodeCard'

const ease = [0.22, 1, 0.36, 1] as const
const years = Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000))

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-svh max-w-6xl grid-cols-1 items-center gap-14 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
      <div className="min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted backdrop-blur"
        >
          <img src={profile.photo} alt="" width={22} height={22} className="-ml-1.5 size-[22px] rounded-full object-cover" />
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Lead Software Engineer @ Onit · Open to conversations
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="font-display text-5xl leading-[1.02] font-semibold tracking-tight sm:text-7xl"
        >
          Hi, I’m {profile.firstName}.
          <br />
          <span className="text-gradient">I build Rails apps that last.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
        >
          {profile.role} with <span className="text-fg">{years}+ years</span> of experience. {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#experience"
            className="group bg-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg shadow-accent/25 transition hover:shadow-accent/40"
          >
            See my journey
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </a>
          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition hover:bg-surface-strong"
            >
              <Download size={16} /> Résumé
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition hover:bg-surface-strong"
            >
              Get in touch
            </a>
          )}
          <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-faint">
            <MapPin size={15} /> {profile.location}
          </span>
        </motion.div>
      </div>

      <CodeCard />
    </section>
  )
}
