const dotColors = ["text-primary", "text-secondary", "text-accent-strong"]

export default function Marquee({ items }) {
  const loop = [...items, ...items]

  return (
    <div className="glass relative overflow-hidden border-x-0 py-4">
      <div className="flex w-max animate-marquee items-center gap-10">
        {loop.map((item, i) => (
          <span
            key={i}
            className="font-mono flex shrink-0 items-center gap-10 text-sm uppercase tracking-[0.22em] text-text-dim"
          >
            {item}
            <span className={dotColors[i % dotColors.length]}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
