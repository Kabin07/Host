import { motion } from "framer-motion"
import MagicRings from "./MagicRings"

const NODES = [
  { x: 60, y: 40 }, { x: 200, y: 30 }, { x: 130, y: 110 },
  { x: 40, y: 170 }, { x: 210, y: 160 }, { x: 130, y: 220 },
]
const EDGES = [
  [0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5],
]

function AutomationVisual() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full">
      {EDGES.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
          stroke="#8b5cf6" strokeWidth="1.5" strokeOpacity="0.35"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: i * 0.12, ease: "easeOut" }}
        />
      ))}
      {NODES.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x} cy={n.y} r={i === 2 ? 10 : 6}
          fill={i === 2 ? "#c4b5fd" : "#7c3aed"}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.3, 1], opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
          style={{ filter: "drop-shadow(0 0 8px rgba(139,92,246,0.8))" }}
        />
      ))}
    </svg>
  )
}

function CubeVisual() {
  const face = "stroke-[1.5] fill-[#7c3aed]/[0.08]"
  return (
    <motion.svg
      viewBox="0 0 260 260"
      className="h-full w-full"
      animate={{ rotate: [0, 4, 0, -4, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    >
      <g stroke="#a78bfa" strokeOpacity="0.8">
        <polygon points="130,30 220,80 220,170 130,220 40,170 40,80" className={face} />
        <polygon points="130,30 220,80 130,130 40,80" className={face} />
        <polygon points="130,130 220,80 220,170 130,220" className={face} />
        <line x1="130" y1="30" x2="130" y2="130" strokeOpacity="0.4" />
        <line x1="40" y1="80" x2="130" y2="130" strokeOpacity="0.4" />
        <line x1="220" y1="80" x2="130" y2="130" strokeOpacity="0.4" />
      </g>
      <circle cx="130" cy="130" r="4" fill="#ec4899" style={{ filter: "drop-shadow(0 0 10px rgba(236,72,153,0.9))" }} />
    </motion.svg>
  )
}

function SeoVisual() {
  const points = "10,210 55,180 95,195 140,120 185,140 250,50"
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full">
      <motion.polyline
        points={points}
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        style={{ filter: "drop-shadow(0 0 6px rgba(139,92,246,0.7))" }}
      />
      <motion.polygon
        points={`${points} 250,230 10,230`}
        fill="url(#seoFade)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.circle
        cx="250" cy="50" r="7" fill="#ec4899"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.4, 1] }}
        transition={{ duration: 0.5, delay: 1.4 }}
        style={{ filter: "drop-shadow(0 0 10px rgba(236,72,153,0.9))" }}
      />
      <defs>
        <linearGradient id="seoFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function VoiceVisual() {
  return (
    <div className="relative h-full w-full">
      <MagicRings
        className="absolute inset-0"
        ringCount={6}
        speed={0.6}
        lineThickness={1.5}
        baseRadius={0.18}
        radiusStep={0.3}
        opacity={0.9}
      />
    </div>
  )
}

const VISUALS = {
  "ai-automation": AutomationVisual,
  "3d-websites": CubeVisual,
  "ai-seo": SeoVisual,
  "voice-agents": VoiceVisual,
}

export default function ServiceVisual({ slug, className = "" }) {
  const Visual = VISUALS[slug]
  if (!Visual) return null

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-full bg-primary/10 blur-[80px]" />
      <Visual />
    </div>
  )
}
