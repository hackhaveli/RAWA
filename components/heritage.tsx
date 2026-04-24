"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const NUMBERS = [
  { value: "48", label: "Pieces per collection" },
  { value: "14", label: "Artisan hands per kurti" },
  { value: "2019", label: "Since the first print" },
  { value: "100%", label: "Handloom & hand-block" },
]

export function Heritage() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"])

  return (
    <section
      id="heritage"
      ref={ref}
      className="relative overflow-hidden bg-beige px-5 py-28 md:px-10 md:py-40"
    >
      <div aria-hidden className="grain" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 md:grid-cols-12 md:gap-10">
        <motion.div
          style={{ y: textY }}
          className="md:col-span-7"
        >
          <p className="text-[11px] uppercase tracking-[0.4em] text-maroon/60">
            ✦ The House
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-6 font-serif text-5xl font-light italic leading-[0.95] text-maroon md:text-7xl lg:text-[6.5rem]"
          >
            We do not chase
            <br />
            <span className="text-maroon/50">the season.</span>
            <br />
            We answer to
            <br />
            <span className="gold-shimmer">the thread.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 max-w-xl space-y-5 text-sm leading-relaxed text-maroon/75 md:text-base"
          >
            <p>
              RÀWA began in a small courtyard in Jaipur, where three sisters
              began printing cloth for their own weddings. The neighbourhood
              started asking. Then the city. Then the quiet kind of women who
              know that the best things are never in a hurry.
            </p>
            <p>
              Today, every piece is still printed on a wooden block, cooked in
              a copper pot of madder and iron, and dried in the same sun that
              warmed the Aravalli for ten thousand years.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex items-center gap-4 font-serif text-sm italic text-maroon/70"
          >
            <span className="h-px w-10 bg-gold" />
            With quiet hands, Priya · Anya · Saanvi
          </motion.div>
        </motion.div>

        {/* Right: stats */}
        <div className="md:col-span-5">
          <div className="grid grid-cols-2 gap-px bg-maroon/15">
            {NUMBERS.map((n, i) => (
              <motion.div
                key={n.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.1 }}
                className="flex flex-col gap-3 bg-beige p-8 md:p-10"
              >
                <span className="font-serif text-6xl font-light italic text-maroon md:text-7xl">
                  {n.value}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-maroon/60">
                  {n.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="mt-10 border-l border-gold/60 pl-5 font-serif text-xl italic leading-relaxed text-maroon/80 md:text-2xl"
          >
            &ldquo;A RÀWA kurti is not a purchase. It is a letter from the
            women who made it — folded, ironed, tied in thread, and left at
            your door.&rdquo;
            <footer className="mt-5 text-xs uppercase not-italic tracking-[0.3em] text-maroon/50">
              — Vogue India, 2026
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  )
}
