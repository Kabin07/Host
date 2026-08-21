import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { portfolio } from "../data/content"
import SectionHeading from "./SectionHeading"
import Modal from "./Modal"
import { useSpotlight } from "../hooks/useSpotlight"
import { useTilt } from "../hooks/useTilt"

function PortfolioCard({ title, category, seed, index, onOpen }) {
  const { glowRef, onMouseMove: onSpotlightMove } = useSpotlight()
  const tilt = useTilt(5)
  const cardRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  function handleMouseMove(e) {
    onSpotlightMove(e)
    tilt.onMouseMove(e)
  }

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      style={tilt.style}
      onMouseMove={handleMouseMove}
      onMouseEnter={tilt.onMouseEnter}
      onMouseLeave={tilt.onMouseLeave}
      data-cursor-hover
      className="glass group relative aspect-[4/3] overflow-hidden rounded-3xl text-left"
    >
      <div ref={glowRef} className="spotlight" />

      <span className="font-mono absolute left-4 top-4 z-10 rotate-[-3deg] rounded-full bg-background/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-primary backdrop-blur-sm">
        Case {String(index + 1).padStart(2, "0")}
      </span>

      <motion.div style={{ y: imgY }} className="absolute -inset-[6%]">
        <img
          src={`https://picsum.photos/seed/${seed}/960/720`}
          srcSet={`https://picsum.photos/seed/${seed}/960/720 1x, https://picsum.photos/seed/${seed}/1920/1440 2x`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col gap-1 p-6 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-xs uppercase tracking-wider text-[#c4b5fd]">
          {category}
        </p>
        <div className="flex items-center gap-1.5">
          <h3 className="font-display text-lg font-medium text-white">
            {title}
          </h3>
          <ArrowUpRight
            size={16}
            className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>
      </div>
    </motion.button>
  )
}

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(null)
  const active = activeIndex === null ? null : portfolio[activeIndex]

  return (
    <section id="portfolio" className="relative px-6 py-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        <SectionHeading
          eyebrow="Work / 03"
          title="Sites I'm proud to have built"
          description="A few of the businesses I've designed, built, and hosted — from local storefronts to full e-commerce stacks."
          masked
        />

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item, i) => (
            <PortfolioCard
              key={item.title}
              index={i}
              onOpen={() => setActiveIndex(i)}
              {...item}
            />
          ))}
        </div>
      </div>

      <Modal
        open={active !== null}
        onClose={() => setActiveIndex(null)}
        eyebrow={active?.category}
        title={active?.title}
      >
        <p>{active?.summary}</p>
        <p className="text-xs text-text-dim/70">
          Placeholder case study — swap in real project details, screenshots, and links here.
        </p>
      </Modal>
    </section>
  )
}
