import { PricingCards } from "@/components/pricing-cards"
import { HeroSection } from "@/components/hero-section"
import { DevicesCarousel } from "@/components/devices-carousel"
import { ContentAvailable } from "@/components/content-available"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="animated-gradient min-h-screen">
      <HeroSection />
      <ContentAvailable />
      <DevicesCarousel />
      <PricingCards />
      <Footer />
    </main>
  )
}
