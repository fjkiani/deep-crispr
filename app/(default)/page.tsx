import HeroSection from '@/components/landing/HeroSection'
import DemoSection from '@/components/landing/DemoSection'
import FrameworkSection from '@/components/landing/FrameworkSection'
import MoatSection from '@/components/landing/MoatSection'
import Footer from '@/components/ui/footer'

export const metadata = {
  title: 'DeepCrispr.ai — Automated FDA Credibility Assessment for AI',
  description: 'The first automated execution engine for FDA Credibility Assessment Steps 4-7. Generate Model Analysis Plans, run adversarial tests, and produce regulatory-grade evidence.',
}

export default function Home() {
  return (
    <div className="bg-white text-gray-900 font-inter">
      <HeroSection />
      <DemoSection />
      <FrameworkSection />
      <MoatSection />
      <Footer />
    </div>
  )
}
