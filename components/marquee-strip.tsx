"use client"

const ITEMS = [
  "Heritage. Woven in Light.",
  "Hand-block printed",
  "Limited to 48 pieces",
  "Made in Jaipur",
  "Since 2019",
  "Heirloom couture",
]

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-maroon/15 bg-cream py-4">
      <div className="flex animate-[marquee_38s_linear_infinite] whitespace-nowrap">
        {[...Array(3)].map((_, k) => (
          <div key={k} className="flex shrink-0 items-center">
            {ITEMS.map((item, i) => (
              <span
                key={`${k}-${i}`}
                className="mx-8 flex items-center gap-8 font-serif text-lg italic text-maroon/70 md:text-xl"
              >
                {item}
                <span aria-hidden className="text-gold text-base">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </div>
  )
}
