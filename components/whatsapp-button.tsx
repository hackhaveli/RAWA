"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const WHATSAPP_URL = "https://wa.me/919000000000?text=Namaste%20RÀWA%2C%20I%27d%20love%20to%20know%20more."

export function WhatsAppButton() {
  const [expanded, setExpanded] = useState(false)
  const [clicking, setClicking] = useState(false)

  const handleClick = () => {
    setClicking(true)
    setExpanded(true)
    setTimeout(() => {
      window.open(WHATSAPP_URL, "_blank", "noopener")
      setClicking(false)
    }, 650)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 3, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8"
    >
      <motion.button
        onClick={handleClick}
        onHoverStart={() => setExpanded(true)}
        onHoverEnd={() => !clicking && setExpanded(false)}
        data-cursor-label="Chat"
        aria-label="Chat on WhatsApp"
        whileTap={{ scale: 0.92 }}
        className="breathe relative flex h-14 items-center overflow-hidden rounded-full bg-[#25D366] pl-[18px] text-cream shadow-[0_10px_40px_-10px_rgba(0,0,0,0.35)]"
        style={{ willChange: "transform" }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="shrink-0"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.47-.148-.669.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.span
              initial={{ width: 0, opacity: 0, marginLeft: 0, marginRight: 0 }}
              animate={{ width: "auto", opacity: 1, marginLeft: 10, marginRight: 18 }}
              exit={{ width: 0, opacity: 0, marginLeft: 0, marginRight: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden whitespace-nowrap font-serif text-sm italic"
            >
              Namaste, chat with us
            </motion.span>
          )}
        </AnimatePresence>

        {!expanded && <span className="pr-[18px]" />}

        {/* Ripple */}
        <AnimatePresence>
          {clicking && (
            <motion.span
              key="ripple"
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 5, opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            />
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}
