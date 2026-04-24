"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Search, ShoppingBag } from "lucide-react"

const NAV_LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Featured", href: "#featured" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Heritage", href: "#heritage" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-cream/85 backdrop-blur-md shadow-[0_1px_0_rgba(90,40,20,0.08)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10 md:py-6">
          {/* Left: menu */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              data-cursor-label="Menu"
              className="group flex items-center gap-2 text-maroon/80 hover:text-maroon transition-colors md:gap-3"
            >
              <Menu className="h-5 w-5" strokeWidth={1.2} />
              <span className="hidden font-serif text-sm uppercase tracking-[0.3em] md:inline">Menu</span>
            </button>
          </div>

          {/* Center: logo */}
          <a
            href="#top"
            className="select-none"
            data-cursor-label="Home"
            aria-label="RÀWA Fashion home"
          >
            <span className="font-serif text-2xl font-light italic tracking-[0.15em] text-maroon md:text-[28px]">
              R<span className="not-italic">À</span>WA
            </span>
            <span className="mx-0.5 hidden text-xs font-light tracking-[0.4em] text-maroon/60 md:inline">
              · FASHION
            </span>
          </a>

          {/* Right: icons */}
          <div className="flex items-center gap-4 md:gap-6 text-maroon/80">
            <button
              aria-label="Search"
              data-cursor-label="Search"
              className="hover:text-maroon transition-colors"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.2} />
            </button>
            <button
              aria-label="Bag"
              data-cursor-label="Bag"
              className="relative hover:text-maroon transition-colors"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.2} />
              <span className="absolute -right-1.5 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-maroon text-[9px] font-medium text-cream">
                2
              </span>
            </button>
          </div>
        </div>

        {/* hairline */}
        <div
          aria-hidden
          className={`mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-maroon/20 to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.header>

      {/* Full screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-[60] bg-maroon text-cream"
          >
            <div className="absolute inset-0 grain" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between px-5 py-5 md:px-10 md:py-6">
                <span className="font-serif text-2xl italic tracking-[0.15em]">
                  R<span className="not-italic">À</span>WA
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  data-cursor-label="Close"
                  className="flex items-center gap-2 text-cream/80 hover:text-cream"
                >
                  <span className="hidden font-serif text-sm uppercase tracking-[0.3em] md:inline">Close</span>
                  <X className="h-5 w-5" strokeWidth={1.2} />
                </button>
              </div>

              <nav className="flex flex-1 flex-col items-center justify-center gap-6 px-6 md:gap-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                    className="font-serif text-5xl italic tracking-wide text-cream/90 hover:text-gold-soft transition-colors md:text-7xl"
                    data-cursor-label="View"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="flex flex-col items-center gap-2 px-6 pb-10 text-center text-xs uppercase tracking-[0.3em] text-cream/60 md:flex-row md:justify-between md:px-10">
                <span>Est. 2019 · Jaipur</span>
                <span>Heritage. Woven in Light.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
