// Decorative page background: dotted grid plus two slow-drifting colour blooms.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-[70%] rounded-full bg-accent opacity-[0.13] blur-[120px] animate-[drift_18s_ease-in-out_infinite_alternate] motion-reduce:animate-none" />
      <div className="absolute top-40 left-1/2 h-[32rem] w-[32rem] translate-x-[10%] rounded-full bg-accent-2 opacity-[0.12] blur-[120px] animate-[drift_22s_ease-in-out_infinite_alternate-reverse] motion-reduce:animate-none" />
      <style>{`@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(5rem,6rem) scale(1.15)}}`}</style>
    </div>
  )
}
