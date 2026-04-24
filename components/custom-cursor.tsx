"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // Only enable on fine pointer (desktop)
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    if (!mq.matches) return
    setEnabled(true)
    document.documentElement.classList.add("has-custom-cursor")

    let rx = window.innerWidth / 2
    let ry = window.innerHeight / 2
    let dx = rx
    let dy = ry
    let raf = 0

    const onMove = (e: MouseEvent) => {
      dx = e.clientX
      dy = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`
      }
    }

    const tick = () => {
      rx += (dx - rx) * 0.18
      ry += (dy - ry) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest<HTMLElement>(
        "a, button, [role='button'], [data-cursor], input, textarea, select",
      )
      if (interactive) {
        setHovering(true)
        const l = interactive.getAttribute("data-cursor-label")
        setLabel(l)
      } else {
        setHovering(false)
        setLabel(null)
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("mouseover", onOver)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove("has-custom-cursor")
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-maroon transition-opacity duration-300"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border border-maroon/40 backdrop-blur-[1px] transition-[width,height,background-color,border-color] duration-300 ease-out ${
          hovering ? "h-16 w-16 border-maroon/20 bg-maroon/5" : "h-9 w-9"
        }`}
        style={{ willChange: "transform" }}
      >
        {label ? (
          <span className="font-serif text-[11px] uppercase tracking-[0.2em] text-maroon">{label}</span>
        ) : null}
      </div>
    </>
  )
}
