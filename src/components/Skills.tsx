import { motion } from 'motion/react'
import { skills } from '../data/profile'
import Section, { trackGlow } from './Section'

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The <span className="text-gradient">toolbox.</span></>}
      intro="Ruby and Rails at the core, with the databases, job queues, testing tools and frontend libraries that round out a production stack."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            onMouseMove={trackGlow}
            className={`card glow p-6 ${g.items.length >= 5 ? 'sm:col-span-2' : ''}`}
          >
            <h3 className="mb-4 font-mono text-xs tracking-[0.18em] text-faint uppercase">{g.group}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-surface-strong px-3.5 py-1.5 text-sm transition hover:border-accent hover:text-accent"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
