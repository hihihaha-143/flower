import Header from './components/Header'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Offer from './components/Offer'
import Compositions from './components/Compositions'
import GiftCards from './components/GiftCards'
import Suppliers from './components/Suppliers'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Catalog />
        <Offer />
        <Compositions />
        <GiftCards />
        <Suppliers />
      </main>
      <Footer />
    </>
  )
}
