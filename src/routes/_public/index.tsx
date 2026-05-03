import { createFileRoute } from '@tanstack/react-router'
import FeaturesSection from '../../components/landing/FeaturesSection'
import HeroSection from '../../components/landing/HeroSection'
import HowItWorksSection from '../../components/landing/HowItWorksSection'
import TechStackSection from '../../components/landing/TechStackSection'

export const Route = createFileRoute('/_public/')({
  component: App,
  head: () => ({
    meta: [
      {
        title: 'Porken - Sistem Keuangan Internal',
      },
      {
        name: 'description',
        content:
          'Sistem keuangan internal untuk pencatatan transaksi dan laporan Laba/Rugi, Neraca, dan Arus Kas.',
      },
      {
        property: 'og:title',
        content: 'Porken - Sistem Keuangan Internal',
      },
      {
        property: 'og:description',
        content:
          'Sistem keuangan internal untuk pencatatan transaksi dan laporan Laba/Rugi, Neraca, dan Arus Kas.',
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
        content: 'Porken - Sistem Keuangan Internal',
      },
      {
        name: 'twitter:description',
        content: 'Sistem keuangan internal untuk pencatatan transaksi dan pelaporan.',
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
      <div id="tech-stack">
        <TechStackSection />
      </div>
    </main>
  )
}
