import { useRef, useState } from "react"

/**
 * Vertical circular option wheel: items sit on an actual circular arc
 * (trig-positioned, not just a nudged offset) whose center is pushed off to
 * one side, so the list visibly curves away like text wrapped around a
 * cylinder as it gets further from the selected item.
 */
export default function OptionWheel({
  items = [],
  defaultSelected = 0,
  textColor = "#a6a6a6",
  activeColor = "#ffffff",
  side = "left",
  fontSize = 1.15,
  spacing = 1.4,
  curve = 1,
  tilt = 6,
  blur = 2,
  fade = 0.25,
  inset = 40,
  loop = false,
  draggable = true,
  onChange,
  className = "",
}) {
  const [selected, setSelected] = useState(defaultSelected)
  const dragRef = useRef({ startY: 0, active: false })

  function select(index) {
    let next = index
    if (loop) next = (index + items.length) % items.length
    else next = Math.max(0, Math.min(items.length - 1, index))
    setSelected(next)
    onChange?.(next, items[next])
  }

  function onPointerDown(e) {
    if (!draggable) return
    dragRef.current = { startY: e.clientY, active: true }
  }
  function onPointerUp(e) {
    if (!draggable || !dragRef.current.active) return
    const dy = e.clientY - dragRef.current.startY
    dragRef.current.active = false
    if (Math.abs(dy) < 20) return
    select(selected + (dy < 0 ? 1 : -1))
  }

  const sideStyle = side === "left" ? { left: inset } : { right: inset }
  const dir = side === "left" ? 1 : -1

  const anglePerItem = spacing * 7
  const radius = 170 / Math.max(0.3, curve)

  return (
    <div
      className={`fixed top-1/2 z-30 hidden -translate-y-1/2 select-none lg:block ${className}`}
      style={{ ...sideStyle, height: `${(items.length + 1) * spacing * 3.4}rem`, width: "16rem" }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <ul className="relative h-full">
        {items.map((item, i) => {
          const offset = i - selected
          const abs = Math.abs(offset)
          const isActive = offset === 0
          const angleRad = (offset * anglePerItem * Math.PI) / 180

          const x = -dir * radius * (1 - Math.cos(angleRad))
          const y = radius * Math.sin(angleRad)
          const rotate = -dir * (offset * anglePerItem * 0.5 + offset * tilt * 0.3)

          const opacity = Math.max(0.12, 1 - abs * fade)
          const blurPx = Math.min(abs * blur, 6)

          return (
            <li
              key={typeof item === "string" ? item : item.label}
              onClick={() => select(i)}
              data-cursor-hover
              className={`absolute top-1/2 whitespace-nowrap font-display font-bold tracking-tight transition-[color] duration-300 ${
                side === "left" ? "left-0" : "right-0"
              }`}
              style={{
                fontSize: `${fontSize * (isActive ? 1 : 0.72)}rem`,
                color: isActive ? activeColor : textColor,
                transform: `translateY(-50%) translate(${x}px, ${y}px) rotate(${rotate}deg)`,
                transformOrigin: side === "left" ? "left center" : "right center",
                opacity,
                filter: blurPx > 0.2 ? `blur(${blurPx}px)` : "none",
                textShadow: isActive ? `0 0 24px color-mix(in srgb, ${activeColor} 60%, transparent)` : "none",
                cursor: "pointer",
                transition:
                  "transform 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease, filter 0.4s ease, color 0.3s ease, font-size 0.4s ease",
              }}
            >
              {typeof item === "string" ? item : item.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
