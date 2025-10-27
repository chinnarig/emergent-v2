import Navbar from '@/components/Navbar'
import Pricing from '@/components/Pricing'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Pricing - Zlavox AI Voice Agents',
  description: 'Choose the perfect plan for your business. Simple, transparent pricing with no hidden fees.',
}

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <Pricing />
      </main>
      <CTA />
      <Footer />
    </div>
  )
}
