"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

type Chapter = {
  num: string
  title: string
  caption: string
  quote: string
  image: string
  reverse?: boolean
}

const CHAPTERS: Chapter[] = [
  {
    num: "I",
    title: "At the arch of morning",
    caption: "Block print · Chanderi · Bagru, 2026",
    quote:
      "She does not enter the room. The room opens for her — as if the walls remembered her grandmother.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0015-CHg5Q7BCfwe84kJVyQGgXgZtGyjGcm.jpg",
  },
  {
    num: "II",
    title: "In the language of cloth",
    caption: "Tiered flare · hand-stitched · 14 artisans",
    quote:
      "Every paisley is a small prayer. Forty-eight of them, printed by hand, before the cloth is allowed to sleep.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0013-lEiWXqcorKl1nZsE2WXD30a982WOri.jpg",
    reverse: true,
  },
  {
    num: "III",
    title: "A softer kind of evening",
    caption: "Ajrakh palette · madder & iron · sun-dried",
    quote:
      "The colour comes from earth. The shine comes from walking. And the silhouette — from the women before her.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0016-hcDf22fxuRwyFlHl2nQ3WgCVM80PDG.jpg",
  },
]

function Chapter({ chapter, index }: { chapter: Chapter; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"])
  const maskX = useTransform(scrollYProgress, [0, 0.4], ["100%", "0%"])
  const maskXReverse = useTransform(scrollYProgress, [0, 0.4], ["-100%", "0%"])

  return (
    <div
      ref={ref}
      className="relative grid min-h-[100svh] grid-cols-1 items-center gap-10 px-5 py-20 md:grid-cols-12 md:gap-14 md:px-10 md:py-32"
    >
      {/* Image side */}
      <div
        className={`relative md:col-span-7 ${
          chapter.reverse ? "md:order-2" : "md:order-1"
        }`}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-beige md:aspect-[5/6]">
          <motion.div style={{ y: imageY }} className="absolute inset-[-10%]">
            <img
              src={chapter.image || "/placeholder.svg"}
              alt={chapter.title}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </motion.div>

          {/* Mask reveal on scroll-in */}
          <motion.div
            style={{ x: chapter.reverse ? maskXReverse : maskX }}
            className="pointer-events-none absolute inset-0 bg-cream"
          />

          {/* Silk sweep */}
          <div className="silk-sweep" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-maroon/20 via-transparent to-transparent" />

          {/* Chapter number overlay */}
          <div className="absolute left-6 top-6 font-serif text-[11px] uppercase tracking-[0.4em] text-cream mix-blend-difference">
            Chapter {chapter.num}
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 font-serif text-[10px] uppercase tracking-[0.3em] text-cream mix-blend-difference">
            <span>{chapter.caption}</span>
            <span>RÀWA · {String(index + 1).padStart(2, "0")} / 03</span>
          </div>
        </div>
      </div>

      {/* Text side */}
      <motion.div
        style={{ y: textY }}
        className={`md:col-span-5 ${chapter.reverse ? "md:order-1" : "md:order-2"}`}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9 }}
          className="font-serif text-8xl italic font-light leading-none text-gold md:text-[12rem]"
        >
          {chapter.num}
        </motion.p>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-6 font-serif text-4xl font-light italic leading-tight text-maroon md:text-5xl lg:text-6xl"
        >
          {chapter.title}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-8 max-w-md border-l border-gold/50 pl-5 font-serif text-lg italic leading-relaxed text-maroon/80 md:text-xl"
        >
          &ldquo;{chapter.quote}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: "5rem" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-10 h-px bg-maroon/40"
        />
      </motion.div>
    </div>
  )
}

export function Lookbook() {
  return (
    <section
      id="lookbook"
      className="relative overflow-hidden bg-cream"
    >
      {/* Section heading */}
      <div className="mx-auto max-w-7xl px-5 pt-28 md:px-10 md:pt-40">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-[11px] uppercase tracking-[0.4em] text-maroon/60"
        >
          ✦ The Lookbook
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
          className="mt-4 max-w-5xl font-serif text-5xl font-light italic leading-[0.95] text-maroon md:text-7xl lg:text-8xl"
        >
          A film in three quiet chapters.
        </motion.h2>
      </div>

      {/* Chapters */}
      <div className="mx-auto max-w-7xl">
        {CHAPTERS.map((chapter, i) => (
          <Chapter key={chapter.num} chapter={chapter} index={i} />
        ))}
      </div>
    </section>
  )
}
