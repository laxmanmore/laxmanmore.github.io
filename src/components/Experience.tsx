import { motion } from 'motion/react'
import { experience } from '../data/profile'
import Section, { trackGlow } from './Section'

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>A decade-plus of <span className="text-gradient">shipping.</span></>}
      intro="From trainee to technical lead, I have grown with Rails across payments, legal tech, travel and marketplaces."
    >
      <ol className="relative">
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-linear-to-b from-accent via-line-strong to-transparent sm:left-[calc(9rem+7px)]" />
        {experience.map((job, i) => (
          <motion.li
            key={`${job.company}-${job.start}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i === 0 ? 0 : 0.05 }}
            className="relative grid gap-3 pb-10 pl-9 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-0 sm:pl-0"
          >
            <span
              aria-hidden
              className={`absolute top-1.5 left-0 size-[15px] rounded-full border-2 sm:left-[9rem] ${
                job.current ? 'border-accent bg-accent shadow-[0_0_0_6px_var(--accent-soft)]' : 'border-line-strong bg-bg'
              }`}
            />
            <div className="font-mono text-xs leading-6 text-faint sm:pr-8 sm:text-right">
              {job.start} — <span className={job.current ? 'text-accent' : ''}>{job.end}</span>
            </div>
            <article onMouseMove={trackGlow} className="card glow p-6 sm:ml-10 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold tracking-tight">{job.title}</h3>
                {job.current && (
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">Current</span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted">
                <span className="text-fg">{job.company}</span> · {job.location}
              </p>
              <p className="mt-4 leading-relaxed text-muted">{job.summary}</p>
              <ul className="mt-4 space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                    <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.stack.map((t) => (
                  <span key={t} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11.5px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
