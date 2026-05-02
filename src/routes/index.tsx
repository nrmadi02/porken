import { createFileRoute } from '@tanstack/react-router'
import FeaturesSection from '../components/landing/FeaturesSection'
import FinalCTASection from '../components/landing/FinalCTASection'
import HeroSection from '../components/landing/HeroSection'
import HowItWorksSection from '../components/landing/HowItWorksSection'
import PricingSection from '../components/landing/PricingSection'
import TechStackSection from '../components/landing/TechStackSection'
import TestimonialsSection from '../components/landing/TestimonialsSection'

export const Route = createFileRoute('/')({
  component: App,
  head: () => ({
    meta: [
      {
        title: 'Porken - Laporan Keuangan Otomatis | Accurate & Real-time',
      },
      {
        name: 'description',
        content:
          'Porken mengubah pencatatan transaksi menjadi laporan Laba/Rugi, Neraca, dan Arus Kas yang akurat secara otomatis. Coba gratis 14 hari!',
      },
      {
        property: 'og:title',
        content: 'Porken - Laporan Keuangan Otomatis',
      },
      {
        property: 'og:description',
        content:
          'Laporan keuangan otomatis, akurat, dan real-time dalam hitungan detik. Tanpa keahlian akuntansi.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:locale',
        content: 'id_ID',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'Porken - Laporan Keuangan Otomatis',
      },
      {
        name: 'twitter:description',
        content: 'Laporan keuangan otomatis, akurat, dan real-time dalam hitungan detik.',
      },
    ],
  }),
})

function App() {
  return (
    <main>
      <HeroSection />
      <div id="features">
        <FeaturesSection />
      </div>
      <div id="how-it-works">
        <HowItWorksSection />
      </div>
      <div id="pricing">
        <PricingSection />
      </div>
      <TestimonialsSection />
      <div id="tech-stack">
        <TechStackSection />
      </div>
      <FinalCTASection />
    </main>
  )
}
