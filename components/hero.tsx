"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion"

const HERO_IMAGE =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0015-CHg5Q7BCfwe84kJVyQGgXgZtGyjGcm.jpg"

// Reveal words letter-by-letter with a masked slide
function RevealWord({
  children,
  delay = 0,
  className = "",
}: {
  children: string
  delay?: number
  className?: string
}) {
  return (
    <span className={`inline-block overflow-hidden align-baseline ${className}`}>
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease: [0.2, 0.8, 0.2, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  )
}

// Fine dust motes — deterministic positions to avoid hydration mismatch
function DustMotes() {
  const seeds = Array.from({ length: 14 }, (_, i) => ({
    left: (i * 53 + 7) % 100,
    top: (i * 37 + 13) % 100,
    size: 1.5 + ((i * 7) % 3),
    delay: (i % 6) * 0.5,
    duration: 9 + (i % 5),
    i,
  }))
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {seeds.map(({ left, top, size, delay, duration, i }) => (
        <motion.span
          key={i}
          className="absolute block rounded-full bg-gold-soft/50"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            filter: "blur(0.6px)",
            boxShadow: "0 0 10px rgba(232, 200, 130, 0.55)",
          }}
          animate={{
            y: [-8, 12, -8],
            x: [0, 6, 0],
            opacity: [0.1, 0.65, 0.1],
          }}
          transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}

// Live clock in IST — tiny cinematic detail
function LiveTime() {
  const [t, setT] = useState("")
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const opts: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }
      setT(new Intl.DateTimeFormat("en-GB", opts).format(now))
    }
    tick()
    const id = setInterval(tick, 1000 * 30)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{t || "— — : — —"} IST</span>
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Scroll-bound parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const frameY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"])
  const modelY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"])
  const modelScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // Mouse parallax (desktop only)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.6 })
  const smy = useSpring(my, { stiffness: 50, damping: 20, mass: 0.6 })
  const tiltBgX = useTransform(smx, (v) => v * -10)
  const tiltBgY = useTransform(smy, (v) => v * -10)
  const tiltFrameX = useTransform(smx, (v) => v * -22)
  const tiltFrameY = useTransform(smy, (v) => v * -14)
  const tiltModelX = useTransform(smx, (v) => v * -30)
  const tiltModelY = useTransform(smy, (v) => v * -20)
  const tiltTextX = useTransform(smx, (v) => v * 14)
  const tiltTextY = useTransform(smy, (v) => v * 8)

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    if (!mq.matches) return
    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      mx.set((e.clientX / innerWidth - 0.5) * 2)
      my.set((e.clientY / innerHeight - 0.5) * 2)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [mx, my])

  // Cinema curtain reveal on mount
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 200)
    return () => clearTimeout(id)
  }, [])

  return (
    <motion.section
      id="top"
      ref={ref}
      style={{ opacity: heroOpacity }}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden"
    >
      {/* ───────────── BACKGROUND WASH ───────────── */}
      <motion.div
        style={{ y: bgY, x: tiltBgX, translateY: tiltBgY }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute inset-0 bg-[#f5e6d0]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(255,205,150,0.65),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_90%,rgba(139,62,42,0.35),transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.07] mix-blend-multiply bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
      </motion.div>

      <DustMotes />

      {/* ───────────── CINEMA LETTERBOX (entrance) ───────────── */}
      <AnimatePresence>
        {!ready && (
          <>
            <motion.div
              key="top-bar"
              initial={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
              className="absolute inset-x-0 top-0 z-50 h-1/2 bg-maroon"
            />
            <motion.div
              key="bot-bar"
              initial={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
              className="absolute inset-x-0 bottom-0 z-50 h-1/2 bg-maroon"
            />
          </>
        )}
      </AnimatePresence>

      {/* ───────────── EDITORIAL FRAME (gold hairlines) ───────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="pointer-events-none absolute inset-4 z-30 hidden md:block md:inset-6"
      >
        {/* corners */}
        <span className="absolute left-0 top-0 h-6 w-6 border-l border-t border-gold/50" />
        <span className="absolute right-0 top-0 h-6 w-6 border-r border-t border-gold/50" />
        <span className="absolute left-0 bottom-0 h-6 w-6 border-l border-b border-gold/50" />
        <span className="absolute right-0 bottom-0 h-6 w-6 border-r border-b border-gold/50" />
      </motion.div>

      {/* ───────────── TOP META BAR ───────────── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : -10 }}
        transition={{ duration: 1, delay: 1.0 }}
        className="absolute inset-x-0 top-20 z-20 flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.35em] text-maroon/70 md:top-24 md:px-12"
      >
        <span className="hidden md:inline">N° 07 — Meherbaan</span>
        <span className="flex items-center gap-3">
          <span className="inline-block h-px w-6 bg-gold/60" />
          Spring / Summer · MMXXVI
          <span className="inline-block h-px w-6 bg-gold/60" />
        </span>
        <span className="hidden md:inline">
          <LiveTime />
        </span>
      </motion.div>

      {/* ───────────── MAIN LAYOUT (Editorial 12-col) ───────────── */}
      <div className="absolute inset-0 z-10 grid h-full grid-cols-12 grid-rows-6 px-6 pt-32 pb-24 md:px-12 md:pt-40 md:pb-28">

        {/* ── LEFT : Typography ── */}
        <motion.div
          style={{ y: textY, x: tiltTextX, translateY: tiltTextY }}
          className="col-span-12 row-span-4 flex flex-col justify-center md:col-span-7 md:row-span-6 md:pr-6"
        >
          {/* tiny eyebrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.45em] text-rust/70 md:mb-10"
          >
            <span className="inline-block h-px w-8 bg-rust/50" />
            A Heritage Film
          </motion.div>

          {/* Giant display headline */}
          <h1 className="font-serif font-light text-maroon leading-[0.82]">
            <div className="text-[16vw] md:text-[9vw] lg:text-[10.5rem]">
              <RevealWord delay={1.4}>Woven</RevealWord>
            </div>
            <div className="text-[16vw] md:text-[9vw] lg:text-[10.5rem] pl-[0.4em]">
              <RevealWord delay={1.6} className="italic">
                in quiet
              </RevealWord>
            </div>
            <div className="text-[16vw] md:text-[9vw] lg:text-[10.5rem] flex items-baseline gap-[0.25em]">
              <RevealWord delay={1.85}>light</RevealWord>
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: ready ? 1 : 0, opacity: ready ? 1 : 0 }}
                transition={{ duration: 0.9, delay: 2.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="inline-block h-2 w-2 translate-y-[-0.3em] rounded-full bg-gold md:h-3 md:w-3"
                aria-hidden
              />
            </div>
          </h1>

          {/* Sub paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
            transition={{ duration: 1.1, delay: 2.3 }}
            className="mt-8 max-w-md text-pretty text-sm leading-[1.7] text-maroon/70 md:mt-12 md:text-base"
          >
            Block-printed in the sun-worn courtyards of Bagru — every kurti is
            a slow confession of cotton, madder-root, and patient hands.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
            transition={{ duration: 1.1, delay: 2.55 }}
            className="mt-8 flex items-center gap-5 md:mt-12"
          >
            <a
              href="#collection"
              data-cursor-label="Shop"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-maroon/30 bg-maroon px-7 py-3.5 text-[11px] uppercase tracking-[0.3em] text-cream transition-colors hover:bg-rust-deep"
            >
              <span className="relative z-10">Discover the collection</span>
              <svg
                className="relative z-10 h-3 w-3 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" />
              </svg>
              {/* shimmer */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#lookbook"
              data-cursor-label="Watch"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-maroon/80 transition-colors hover:text-maroon"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-maroon/30">
                <svg className="h-3 w-3 translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              The Film
            </a>
          </motion.div>
        </motion.div>

        {/* ── RIGHT : Portrait Window ── */}
        <motion.div
          style={{ y: frameY, x: tiltFrameX, translateY: tiltFrameY }}
          className="relative col-span-12 row-span-2 md:col-span-5 md:row-span-6"
        >
          <div className="relative mx-auto h-full w-full max-w-[560px]">
            {/* soft glow aura */}
            <motion.div
              style={{ x: tiltModelX, translateY: tiltModelY }}
              className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,215,160,0.55),transparent_65%)] blur-2xl"
              aria-hidden
            />

            {/* frame */}
            <motion.div
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: ready ? 1 : 1.15, opacity: ready ? 1 : 0 }}
              transition={{ duration: 1.8, delay: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative h-full w-full"
            >
              {/* arch portrait */}
              <div
                className="relative h-full w-full overflow-hidden bg-[#d99060]"
                style={{
                  borderTopLeftRadius: "50% 25%",
                  borderTopRightRadius: "50% 25%",
                  borderBottomLeftRadius: "0.5rem",
                  borderBottomRightRadius: "0.5rem",
                }}
              >
                {/* inner mask reveal on entrance */}
                <motion.div
                  initial={{ y: "0%" }}
                  animate={{ y: ready ? "100%" : "0%" }}
                  transition={{ duration: 1.4, delay: 1.5, ease: [0.7, 0, 0.2, 1] }}
                  className="absolute inset-0 z-20 bg-maroon"
                />

                {/* image */}
                <motion.img
                  src={HERO_IMAGE || "/placeholder.svg"}
                  alt="RÀWA model wearing maroon block-print kurti"
                  style={{ y: modelY, scale: modelScale, x: tiltModelX, translateY: tiltModelY }}
                  className="absolute inset-0 h-full w-full object-cover object-top select-none will-change-transform"
                  draggable={false}
                />

                {/* soft vignette inside frame */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(40,15,10,0.45)_100%)]" />

                {/* silk sheen sweep */}
                <div className="silk-sweep" />

                {/* inner gold hairline */}
                <div
                  className="pointer-events-none absolute inset-[6px] border border-gold/35"
                  style={{
                    borderTopLeftRadius: "50% 25%",
                    borderTopRightRadius: "50% 25%",
                    borderBottomLeftRadius: "0.25rem",
                    borderBottomRightRadius: "0.25rem",
                  }}
                />
              </div>

              {/* caption tag (bottom-right) */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
                transition={{ duration: 1, delay: 2.6 }}
                className="absolute -bottom-4 -right-2 z-30 bg-cream px-3 py-2 text-[9px] uppercase tracking-[0.3em] text-maroon shadow-[0_8px_24px_-12px_rgba(70,20,10,0.35)] md:-right-4 md:-bottom-5"
              >
                Fig. 01 · Aarohi
              </motion.div>

              {/* corner dot marker (top-left) */}
              <span className="absolute -top-2 -left-2 z-30 h-3 w-3 rounded-full border border-gold bg-cream" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ───────────── LEFT VERTICAL TAG ───────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1, delay: 2.8 }}
        className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-maroon/50">
          Rajasthan ·  26.9124° N
        </span>
      </motion.div>

      {/* ───────────── RIGHT VERTICAL TAG ───────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1, delay: 2.9 }}
        className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 md:block"
        style={{ writingMode: "vertical-rl" }}
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-maroon/50">
          Edition of 48 · Handprinted
        </span>
      </motion.div>

      {/* ───────────── BOTTOM ROW : scroll cue + price ───────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 12 }}
        transition={{ duration: 1.2, delay: 2.9 }}
        className="absolute inset-x-0 bottom-6 z-20 flex items-end justify-between px-6 md:bottom-10 md:px-12"
      >
        <div className="hidden text-[10px] uppercase leading-relaxed tracking-[0.3em] text-maroon/60 md:block">
          Block-print · Chanderi silk
          <br />
          Handloomed dupatta
        </div>

        <a
          href="#collection"
          data-cursor-label="Scroll"
          className="group flex flex-col items-center gap-2"
        >
          <span className="font-serif text-[10px] uppercase tracking-[0.4em] text-maroon/70 transition-colors group-hover:text-maroon">
            Scroll
          </span>
          <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-maroon/20">
            <span className="absolute inset-x-0 top-0 block h-3 animate-[scrollLine_2.4s_ease-in-out_infinite] bg-maroon" />
          </span>
        </a>

        <div className="hidden text-right text-[10px] uppercase leading-relaxed tracking-[0.3em] text-maroon/60 md:block">
          From ₹ 4,200
          <br />
          Free shipping · India
        </div>
      </motion.div>

      {/* vignette */}
      <div className="vignette z-[5]" />

      <style jsx>{`
        @keyframes scrollLine {
          0% {
            transform: translateY(-100%);
          }
          60% {
            transform: translateY(200%);
          }
          100% {
            transform: translateY(200%);
          }
        }
      `}</style>
    </motion.section>
  )
}
