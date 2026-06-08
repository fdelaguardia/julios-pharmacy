import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import TwoSplit from './components/TwoSplit'
import AboutUs from './components/AboutUs'
import FindAndCall from './components/FindAndCall'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-outfit overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TwoSplit />
        <AboutUs />
        <FindAndCall />
      </main>
      <Footer />
    </div>
  )
}
