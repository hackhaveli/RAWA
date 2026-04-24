"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-maroon text-cream"
    >
      <div aria-hidden className="grain" />

      {/* Giant wordmark */}
      <div className="relative border-b border-cream/10 px-5 pt-20 pb-10 md:px-10 md:pt-32 md:pb-14">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="mx-auto max-w-7xl font-serif text-[22vw] font-light italic leading-[0.85] tracking-tight md:text-[15vw]"
        >
          R<span className="not-italic">À</span>WA
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mx-auto mt-2 max-w-7xl text-right font-serif text-lg italic text-cream/50 md:text-2xl"
        >
          — Heritage. Woven in Light.
        </motion.p>
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-10 px-5 py-14 md:grid-cols-4 md:px-10 md:py-20">
        <div className="col-span-2 md:col-span-1">
          <p className="text-[10px] uppercase tracking-[0.35em] text-cream/50">
            Atelier
          </p>
          <address className="mt-4 not-italic font-serif text-lg italic leading-relaxed text-cream/90">
            28, Old City Lane
            <br />
            Johari Bazaar, Jaipur
            <br />
            Rajasthan 302003
          </address>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-cream/50">
            Visit
          </p>
          <ul className="mt-4 space-y-2 font-serif text-base italic text-cream/80">
            <li>
              <a href="#collection" data-cursor-label="View" className="hover:text-gold-soft">
                Collection
              </a>
            </li>
            <li>
              <a href="#featured" data-cursor-label="View" className="hover:text-gold-soft">
                Featured
              </a>
            </li>
            <li>
              <a href="#lookbook" data-cursor-label="View" className="hover:text-gold-soft">
                Lookbook
              </a>
            </li>
            <li>
              <a href="#heritage" data-cursor-label="View" className="hover:text-gold-soft">
                Heritage
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-cream/50">
            Whisper
          </p>
          <ul className="mt-4 space-y-2 font-serif text-base italic text-cream/80">
            <li>
              <a href="#" data-cursor-label="Instagram" className="hover:text-gold-soft">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" data-cursor-label="Pinterest" className="hover:text-gold-soft">
                Pinterest
              </a>
            </li>
            <li>
              <a href="#" data-cursor-label="Email" className="hover:text-gold-soft">
                hello@rawafashion.in
              </a>
            </li>
            <li>
              <a href="#" data-cursor-label="Call" className="hover:text-gold-soft">
                +91 90000 00000
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className="text-[10px] uppercase tracking-[0.35em] text-cream/50">
            Letters from the loom
          </p>
          <p className="mt-4 font-serif text-base italic leading-relaxed text-cream/80">
            A slow monthly note — new pieces, quiet stories, rare cloth.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex items-center border-b border-cream/30 focus-within:border-gold"
          >
            <input
              type="email"
              required
              placeholder="your email"
              className="flex-1 bg-transparent py-3 font-serif text-base italic text-cream placeholder:text-cream/40 focus:outline-none"
            />
            <button
              type="submit"
              data-cursor-label="Subscribe"
              className="py-3 text-[10px] uppercase tracking-[0.3em] text-gold-soft hover:text-gold"
            >
              Join →
            </button>
          </form>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 border-t border-cream/10 px-5 py-6 text-[10px] uppercase tracking-[0.3em] text-cream/40 md:flex-row md:items-center md:px-10">
        <span>© 2026 RÀWA Fashion Pvt. Ltd.</span>
        <span className="font-serif text-xs italic text-cream/50">
          ✦ Hand-printed in Bagru · Woven in Kanchipuram ✦
        </span>
        <span>Privacy · Terms · Care</span>
      </div>
    </footer>
  )
}
