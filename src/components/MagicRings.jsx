import { useEffect, useRef } from "react"

/**
 * Canvas approximation of a concentric-ring "magic rings" effect: rings
 * expand outward from center, alternating between two colors, fading in
 * and out as they travel. Sized to fill its parent container.
 */
export default function MagicRings({
  color = "#8b5cf6",
  colorTwo = "#ec4899",
  ringCount = 4,
  speed = 1,
  lineThickness = 2,
  baseRadius = 0.3,
  radiusStep = 0.14,
  opacity = 1,
  rotation = 0,
  className = "",
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = null

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    function draw(t) {
      const time = (t * 0.001 * speed) % 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const maxRadius = Math.min(width, height) / 2

      for (let i = 0; i < ringCount; i++) {
        const cycle = (time * 0.35 + i / ringCount) % 1
        const radius = (baseRadius + cycle * (1 - baseRadius) + i * radiusStep * 0.1) * maxRadius
        if (radius > maxRadius) continue

        const fade = Math.sin(cycle * Math.PI)
        const alpha = Math.max(0, fade) * opacity
        if (alpha < 0.01) continue

        ctx.beginPath()
        ctx.arc(cx, cy, radius, rotation, rotation + Math.PI * 2)
        ctx.strokeStyle = i % 2 === 0 ? color : colorTwo
        ctx.globalAlpha = alpha
        ctx.lineWidth = lineThickness
        ctx.shadowColor = i % 2 === 0 ? color : colorTwo
        ctx.shadowBlur = 6 * alpha
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      rafId = requestAnimationFrame(draw)
    }

    resize()
    let ro
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize)
      ro.observe(canvas.parentElement)
    }

    if (!reduced) {
      rafId = requestAnimationFrame(draw)
    } else {
      draw(0)
    }

    return () => {
      cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
    }
  }, [color, colorTwo, ringCount, speed, lineThickness, baseRadius, radiusStep, opacity, rotation])

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block ${className}`} />
}
