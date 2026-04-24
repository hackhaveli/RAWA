"use client"

import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

export type Product = {
  id: string
  name: string
  sanskritName: string
  price: string
  image: string
  fabric: string
  detail: string
}

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  // Mouse-based 3D tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.5 })
  const smy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.5 })

  const rotateX = useTransform(smy, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(smx, [-0.5, 0.5], [-8, 8])

  // Shadow shifts with tilt
  const shadowX = useTransform(smx, [-0.5, 0.5], [20, -20])
  const shadowY = useTransform(smy, [-0.5, 0.5], [-10, 30])
  const shadow = useTransform(
    [shadowX, shadowY] as any,
    ([x, y]: number[]) =>
      `${x}px ${y + 20}px 50px -10px rgba(80, 30, 20, 0.35), ${-x / 3}px ${-y / 3}px 30px -10px rgba(201, 169, 97, 0.15)`,
  )

  // Inner image parallax
  const innerX = useTransform(smx, [-0.5, 0.5], [8, -8])
  const innerY = useTransform(smy, [-0.5, 0.5], [8, -8])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(x)
    my.set(y)
  }

  const onLeave = () => {
    mx.set(0)
    my.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: index * 0.12 }}
      className="group relative"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        style={{
          rotateX,
          rotateY,
          boxShadow: shadow,
          transformStyle: "preserve-3d",
        }}
        className="relative aspect-[3/4] overflow-hidden rounded-sm bg-beige"
        data-cursor-label="View"
      >
        {/* Image */}
        <motion.div
          style={{ x: innerX, y: innerY, scale: 1.08 }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </motion.div>

        {/* Soft edge glow */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0 rounded-sm"
          style={{
            boxShadow:
              "inset 0 0 60px 10px rgba(255, 220, 170, 0.25), inset 0 0 0 1px rgba(201, 169, 97, 0.35)",
          }}
        />

        {/* Silk sweep on hover */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ x: hovered ? "140%" : "-40%" }}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,240,200,0.35), transparent)",
          }}
        />

        {/* Bottom gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent" />

        {/* Overlay content */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-cream md:p-6">
          <div>
            <p className="font-serif text-[10px] uppercase tracking-[0.3em] text-gold-soft/90">
              {product.fabric}
            </p>
            <h3 className="mt-1 font-serif text-2xl italic leading-tight md:text-3xl">
              {product.name}
            </h3>
            <p className="mt-1 font-serif text-sm italic text-cream/70">
              — {product.sanskritName}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-serif text-lg md:text-xl">{product.price}</p>
            <motion.span
              animate={{ width: hovered ? "100%" : "40%" }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              className="ml-auto mt-1 block h-px bg-gold-soft/70"
            />
          </div>
        </div>

        {/* Top corner index */}
        <div className="absolute left-5 top-5 z-10 font-serif text-xs tracking-[0.3em] text-cream/90 md:left-6 md:top-6">
          {String(index + 1).padStart(2, "0")}
        </div>
      </motion.div>

      {/* Caption below */}
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <p className="max-w-[70%] text-[11px] uppercase tracking-[0.25em] text-maroon/60">
          {product.detail}
        </p>
        <button
          className="font-serif text-xs italic text-maroon underline-offset-4 hover:underline"
          data-cursor-label="Add"
        >
          Add to bag
        </button>
      </div>
    </motion.div>
  )
}
