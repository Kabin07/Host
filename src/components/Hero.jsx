import { ArrowRight, Gauge } from "lucide-react"
import { motion } from "framer-motion"
import Button from "./Button"
import Counter from "./Counter"
import TextLoop from "./TextLoop"
import HexGridBackground from "./HexGridBackground"
import DecryptedText from "./DecryptedText"

const TELEMETRY_STATUS = [
  "All systems operational",
  "Latency within target",
  "Backups completed",
  "SSL certificates valid",
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: "easeOut" },
  }),
}

function StatusMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
      className="relative w-full max-w-md"
    >
      <span className="font-mono absolute -top-4 left-6 z-10 rotate-[-2deg] rounded-full border border-primary/40 bg-background px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary">
        N01 · Live telemetry
      </span>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong relative overflow-hidden rounded-3xl p-6"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono flex items-center gap-2 text-xs uppercase tracking-wider text-text-dim">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <TextLoop items={TELEMETRY_STATUS} />
          </span>
          <Gauge size={16} className="text-text-dim" />
        </div>

        <div className="mt-6 flex items-end gap-1.5">
          {[40, 65, 50, 80, 60, 95, 72, 88, 68, 100].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h * 0.6}px` }}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.05, ease: "easeOut" }}
              className="w-full rounded-full bg-gradient-to-t from-primary/30 to-primary-strong"
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="glass rounded-2xl p-4">
            <p className="font-mono text-2xl font-bold text-text">
              <Counter to={99.99} decimals={2} suffix="%" />
            </p>
            <p className="mt-1 text-xs text-text-dim">Uptime this month</p>
          </div>
          <div className="glass rounded-2xl p-4">
            <p className="font-mono flex items-center gap-1.5 text-2xl font-bold text-text">
              <Counter to={12} suffix="ms" />
            </p>
            <p className="mt-1 text-xs text-text-dim">Global response</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-10 pt-28 md:pt-32"
    >
      <HexGridBackground className="absolute inset-0 -z-[1]" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="flex flex-col items-start gap-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            <DecryptedText
              as="h1"
              text="Hosting that stays out of your way."
              animateOn="view"
              sequential
              revealDirection="start"
              speed={35}
              className="text-text"
              encryptedClassName="text-primary/60"
              parentClassName="block text-balance font-display text-[clamp(2.75rem,1.4rem+5.5vw,5.25rem)] font-bold leading-[0.98] tracking-tight text-text"
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="max-w-lg text-balance text-base leading-relaxed text-text-dim md:text-lg"
          >
            Nimbus Host designs and builds AI-integrated, 3D, and e-commerce
            websites — then hosts them on fast, secure infrastructure. Just
            me, from first pixel to production.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="flex flex-wrap items-center gap-4"
          >
            <Button href="#pricing" variant="primary">
              Get Started <ArrowRight size={16} />
            </Button>
            <Button href="#services" variant="glass">
              View Plans
            </Button>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <StatusMock />
        </div>
      </div>
    </section>
  )
}
