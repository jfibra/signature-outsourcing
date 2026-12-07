import type { Metadata } from "next"
import HeroSection from "@/components/hero-section"
import RepeaterSection from "@/components/repeater-section"
import StaffingPositionsSection from "@/components/staffing-positions"
import HowItWorksSection from "@/components/how-it-works"
import BuildSection from "@/components/build-section"
import { buildNextMetadata } from "@/lib/mydailykit"

export async function generateMetadata(): Promise<Metadata> {
  return buildNextMetadata("/")
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* Hero Slider + 4-Column Hover-Reveal Core Values Strip */}
      <HeroSection />

      {/* 01 About Signature Outsourcing Bento + Hover-Reveal Value Pillars */}
      <RepeaterSection />

      {/* 02 Specialized Staffing Positions Showcase + Infinite Marquee */}
      <StaffingPositionsSection />

      {/* 03 How It Works (4 Hover-Reveal Steps) + 04 Diagonally Stepped Achievements */}
      <HowItWorksSection />

      {/* 05 Consultation CTA Banner + Working Contact Form + Giant Marquee */}
      <BuildSection />
    </main>
  )
}
