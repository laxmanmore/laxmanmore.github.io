import { motion } from 'motion/react'
import { Boxes, Gauge, Handshake, Workflow } from 'lucide-react'
import { CAREER_START, awards, experience, profile } from '../data/profile'
import Section, { reveal, trackGlow } from './Section'

const icons = [Boxes, Gauge, Workflow, Handshake]
const years = Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000))

const stats = [
  { value: `${years}+`, label: 'Years with Ruby on Rails' },
  { value: String(new Set(experience.map((j) => j.company)).size), label: 'Companies' },
  { value: String(awards.length), label: 'Excellence awards' },
]

export default function About() {
  return (
    <Section id="about" eyebrow="About" title={<>Backend craft, <span className="text-gradient">product mindset.</span></>}>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <motion.div {...reveal} transition={{ duration: 0.6 }} className="card flex flex-col gap-7 p-6 sm:flex-row sm:items-start sm:p-8">
          <div className="relative shrink-0 self-center sm:self-start">
            <div aria-hidden className="bg-gradient absolute -inset-1 rounded-[1.4rem] opacity-60 blur-md" />
            <img
              src={profile.photo}
              alt="Portrait of Laxman More"
              width={176}
              height={176}
              loading="lazy"
              className="relative size-44 rounded-[1.25rem] object-cover ring-1 ring-white/20"
            />
          </div>
          <div className="space-y-4 text-[15.5px] leading-relaxed text-muted">
            {profile.about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              {...reveal}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="card flex flex-col justify-center p-5 lg:flex-row lg:items-center lg:justify-start lg:gap-5 lg:px-7"
            >
              <span className="font-display text-4xl font-semibold text-gradient sm:text-5xl">{s.value}</span>
              <span className="mt-1 text-sm text-muted">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profile.strengths.map((s, i) => {
          const Icon = icons[i % icons.length]
          return (
            <motion.div
              key={s.title}
              {...reveal}
              transition={{ duration: 0.6, delay: 0.08 * i }}
              onMouseMove={trackGlow}
              className="card glow p-6"
            >
              <div className="mb-5 grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon size={19} />
              </div>
              <h3 className="font-display text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
