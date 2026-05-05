import { Outlet, createFileRoute } from '@tanstack/react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { useLenis } from '../hooks/use-lenis'

export const Route = createFileRoute('/_public')({
  component: PublicLayout,
})

function PublicLayout() {
  useLenis()

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
