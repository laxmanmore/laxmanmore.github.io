import { motion } from 'motion/react'
import { CAREER_START } from '../data/profile'

// Tiny hand-rolled highlighter: each line is a list of [className, text] tokens.
type Tok = [string, string]
const k = 'text-[#ff7a90]' // keyword
const c = 'text-[#f5c26b]' // constant / class
const s = 'text-[#9ee6a1]' // string
const m = 'text-[#8ab4ff]' // method / symbol
const d = 'text-[#6f6d85]' // comment
const p = 'text-[#d7d5e4]' // plain

const year = new Date().getFullYear()

const lines: Tok[][] = [
  [[d, '# app/models/laxman_more.rb']],
  [[k, 'class '], [c, 'LaxmanMore'], [p, ' < '], [c, 'Engineer']],
  [[m, '  role     '], [s, '"Lead Ruby on Rails Engineer"']],
  [[m, '  based_in '], [s, '"Pune, India"']],
  [[m, '  shipping_since '], [c, String(CAREER_START.getFullYear())]],
  [],
  [[k, '  def '], [m, 'stack']],
  [[p, '    %w[Ruby Rails PostgreSQL Sidekiq React]']],
  [[k, '  end']],
  [],
  [[k, '  def '], [m, 'available_for?'], [p, '(idea)']],
  [[p, '    idea.ambitious? '], [k, '&&'], [p, ' idea.built_to_last?']],
  [[k, '  end']],
  [[k, 'end']],
  [],
  [[c, 'LaxmanMore'], [p, '.new.'], [m, 'years_of_rails'], [d, '  # => '], [c, `${year - CAREER_START.getFullYear()}`]],
]

export default function CodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-w-0 [perspective:1200px]"
    >
      <div className="bg-gradient absolute -inset-px rounded-[1.4rem] opacity-40 blur-xl" />
      <div className="relative overflow-hidden rounded-[1.3rem] border border-white/10 bg-[#0d0d16]/90 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-[#6f6d85]">laxman_more.rb</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.07, duration: 0.3 }}
              className="flex"
            >
              <span className="mr-5 w-5 shrink-0 text-right text-[#3d3b52] select-none">{i + 1}</span>
              <code>
                {line.length === 0 ? ' ' : line.map(([cls, t], j) => <span key={j} className={cls}>{t}</span>)}
                {i === lines.length - 1 && (
                  <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[#ff7a90]" />
                )}
              </code>
            </motion.div>
          ))}
        </pre>
      </div>
    </motion.div>
  )
}
