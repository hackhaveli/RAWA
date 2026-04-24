"use client"

import { motion } from "framer-motion"
import { ProductCard, type Product } from "./product-card"

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Meherbaan Kurti",
    sanskritName: "मेहरबान",
    price: "₹ 4,680",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0015-CHg5Q7BCfwe84kJVyQGgXgZtGyjGcm.jpg",
    fabric: "Chanderi Silk",
    detail: "Tiered flare · hand-blocked paisley · ivory buti detail",
  },
  {
    id: "p2",
    name: "Noor Set",
    sanskritName: "नूर",
    price: "₹ 5,240",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0016-hcDf22fxuRwyFlHl2nQ3WgCVM80PDG.jpg",
    fabric: "Ajrakh Cotton",
    detail: "Front-pleat flow · paisley block · straight palazzo pair",
  },
  {
    id: "p3",
    name: "Saanjh Ensemble",
    sanskritName: "सांझ",
    price: "₹ 5,980",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20260424-WA0013-lEiWXqcorKl1nZsE2WXD30a982WOri.jpg",
    fabric: "Mulmul Silk",
    detail: "Anarkali silhouette · hand-printed dupatta · bootie hem",
  },
]

export function CollectionGrid() {
  return (
    <section
      id="collection"
      className="relative overflow-hidden bg-cream px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[11px] uppercase tracking-[0.4em] text-maroon/60"
            >
              ✦ The Collection
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
              className="mt-4 font-serif text-5xl font-light italic leading-[0.95] text-maroon md:text-7xl lg:text-8xl"
            >
              Three silhouettes.
              <br />
              <span className="text-maroon/60">Infinite hours of making.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="max-w-xs text-sm leading-relaxed text-maroon/70"
          >
            Every piece is an act of remembering. Printed by hand on handloom
            cloth, finished with jasmine-scented ironing — the way our
            grandmothers did.
          </motion.p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* View all */}
        <div className="mt-20 flex justify-center">
          <a
            href="#lookbook"
            data-cursor-label="View"
            className="group relative inline-flex items-center gap-3 border border-maroon/30 px-10 py-4 text-xs uppercase tracking-[0.35em] text-maroon transition-colors hover:bg-maroon hover:text-cream"
          >
            <span className="relative z-10">View Full Archive</span>
            <svg
              width="20"
              height="8"
              viewBox="0 0 20 8"
              fill="none"
              className="relative z-10 transition-transform group-hover:translate-x-1"
            >
              <path
                d="M0 4 L18 4 M14 1 L18 4 L14 7"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
