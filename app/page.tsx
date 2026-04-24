import { CustomCursor } from "@/components/custom-cursor"
import { GrainOverlay } from "@/components/grain-overlay"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { MarqueeStrip } from "@/components/marquee-strip"
import { CollectionGrid } from "@/components/collection-grid"
import { FeaturedProduct } from "@/components/featured-product"
import { Lookbook } from "@/components/lookbook"
import { Heritage } from "@/components/heritage"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Page() {
  return (
    <main className="relative min-h-screen bg-cream text-ink">
      <GrainOverlay />
      <CustomCursor />
      <Navigation />

      <Hero />
      <MarqueeStrip />
      <CollectionGrid />
      <FeaturedProduct />
      <Lookbook />
      <Heritage />
      <Footer />

      <WhatsAppButton />
    </main>
  )
}
