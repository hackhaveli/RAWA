"use client"

import { useEffect, useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion"

const IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0016-hcDf22fxuRwyFlHl2nQ3WgCVM80PDG.jpg"

const DETAILS = [
  { label: "Fabric", value: "Pure Chanderi Silk" },
  { label: "Technique", value: "Hand-block Ajrakh" },
  { label: "Crafted In", value: "Bagru, Rajasthan" },
  { label: "Wait Time", value: "14 days" },
]

export function FeaturedProduct() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // floating Y motion across scroll
  const floatY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const shadowY = useTransform(scrollYProgress, [0, 1], [-20, 20])
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const labelY = useTransform(scrollYProgress, [0, 1], [80, -80])

  // Mouse tilt for the suspended kurti
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 40, damping: 15, mass: 0.8 })
  const smy = useSpring(my, { stiffness: 40, damping: 15, mass: 0.8 })

  const rotY = useTransform(smx, [-1, 1], [-6, 6])
  const rotX = useTransform(smy, [-1, 1], [3, -3])
  const lightX = useTransform(smx, [-1, 1], ["20%", "80%"])
  const lightY = useTransform(smy, [-1, 1], ["20%", "80%"])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    if (!mq.matches) return

    const onMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      mx.set(x * 2)
      my.set(y * 2)
    }
    node.addEventListener("mousemove", onMove, { passive: true })
    const onLeave = () => {
      mx.set(0)
      my.set(0)
    }
    node.addEventListener("mouseleave", onLeave)
    return () => {
      node.removeEventListener("mousemove", onMove)
      node.removeEventListener("mouseleave", onLeave)
    }
  }, [mx, my])

  return (
    <section
      id="featured"
      ref={ref}
      className="relative overflow-hidden bg-maroon py-28 md:py-40"
    >
      {/* Background gradient layer */}
      <motion.div
        aria-hidden
        style={{ y: bgY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#5a1e1e_0%,#2a0f0f_70%)]" />
        <div className="absolute left-1/2 top-1/2 h-[120vh] w-[120vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,169,97,0.22),transparent_55%)] blur-3xl" />
      </motion.div>

      {/* Subtle warm floor light */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gold/10 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="md:col-span-4 md:pr-6 text-cream"
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-soft/80">
            ✦ The Featured Heirloom
          </p>
          <h2 className="mt-6 font-serif text-6xl font-light italic leading-[0.95] md:text-7xl">
            Noor.
          </h2>
          <p className="mt-2 font-serif text-lg italic text-cream/60">
            The one made to carry light.
          </p>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-cream/75">
            Seven yards of handloom chanderi, hand-blocked in Bagru with a
            paisley motif older than the village itself. The dupatta is printed
            twice — once for color, once for soul.
          </p>
        </motion.div>

        {/* Center: floating product */}
        <div className="relative md:col-span-4" style={{ perspective: 1800 }}>
          <motion.div
            style={{ y: floatY, rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
            className="relative mx-auto aspect-[3/5] w-[78%] max-w-[420px] will-change-transform"
          >
            {/* Ground shadow (separate for realism) */}
            <motion.div
              aria-hidden
              style={{ y: shadowY }}
              className="absolute -bottom-10 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-2xl"
            />

            {/* Gentle float intrinsic animation */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full"
            >
              {/* Back glow */}
              <div
                aria-hidden
                className="absolute inset-[-20%] rounded-full bg-[radial-gradient(circle,rgba(255,220,170,0.25),transparent_65%)] blur-2xl"
              />

              <img
                src={IMAGE || "/placeholder.svg"}
                alt="Noor featured kurti"
                className="relative h-full w-full object-contain object-bottom drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]"
                draggable={false}
              />

              {/* Moving light reflection — follows mouse */}
              <motion.div
                aria-hidden
                style={{
                  background: useTransform(
                    [lightX, lightY] as any,
                    ([x, y]: string[]) =>
                      `radial-gradient(circle at ${x} ${y}, rgba(255,240,210,0.35), transparent 45%)`,
                  ),
                }}
                className="pointer-events-none absolute inset-0 mix-blend-overlay"
              />
              <motion.div
                aria-hidden
                animate={{ x: ["-20%", "120%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 w-1/4 -skew-x-12"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,240,210,0.25), transparent)",
                }}
              />
            </motion.div>
          </motion.div>

          {/* 360 hint */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-14 text-center text-[10px] uppercase tracking-[0.35em] text-cream/40"
          >
            ✦ suspended in thought ✦
          </motion.p>
        </div>

        {/* Right: details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="md:col-span-4 md:pl-6"
        >
          <div className="space-y-5 text-cream/90">
            {DETAILS.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                className="flex items-baseline justify-between gap-4 border-b border-cream/15 pb-4"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-cream/50">
                  {row.label}
                </span>
                <span className="font-serif text-lg italic">{row.value}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-cream/50">
                Edition
              </p>
              <p className="mt-1 font-serif text-3xl italic text-cream">
                ₹ 8,400
              </p>
              <p className="text-xs text-cream/50">made to order · 14 days</p>
            </div>
            <a
              href="#contact"
              data-cursor-label="Reserve"
              className="group relative overflow-hidden border border-gold/50 bg-gold/10 px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-gold-soft transition-colors hover:bg-gold hover:text-maroon"
            >
              <span className="relative z-10">Reserve yours</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Vertical brush text */}
      <motion.div
        style={{ y: labelY }}
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 md:block"
      >
        <p className="font-serif text-xs uppercase tracking-[0.5em] text-cream/20 [writing-mode:vertical-rl]">
          RÀWA · N°07 · Meherbaan
        </p>
      </motion.div>
    </section>
  )
}
