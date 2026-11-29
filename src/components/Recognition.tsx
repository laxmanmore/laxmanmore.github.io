import { motion } from 'motion/react'
import { Award, GraduationCap } from 'lucide-react'
import { awards, education } from '../data/profile'
import Section, { reveal } from './Section'

export default function Recognition() {
  return (
    <Section id="recognition" eyebrow="Recognition & Education" title={<>Awards & <span className="text-gradient">foundations.</span></>}>
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div {...reveal} transition={{ duration: 0.6 }} className="card p-7">
          <div className="mb-6 flex items-center gap-3 text-muted">
            <Award size={18} className="text-accent" />
            <span className="font-mono text-xs tracking-[0.18em] uppercase">Awards</span>
          </div>
          <ul className="divide-y divide-line">
            {awards.map((a) => (
              <li key={a.title} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div>
                  <p className="font-display text-lg font-medium">{a.title}</p>
                  <p className="text-sm text-muted">{a.org}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-faint">{a.date}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.6, delay: 0.1 }} className="card p-7">
          <div className="mb-6 flex items-center gap-3 text-muted">
            <GraduationCap size={18} className="text-accent" />
            <span className="font-mono text-xs tracking-[0.18em] uppercase">Education</span>
          </div>
          <ul className="divide-y divide-line">
            {education.map((e) => (
              <li key={e.degree} className="py-4 first:pt-0 last:pb-0">
                <p className="font-display text-lg font-medium">{e.degree}</p>
                <p className="text-sm text-muted">
                  {e.school} · {e.university}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}
