import { useEffect } from 'react'
import { useLenis } from './hooks/useLenis'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Menu from './sections/Menu'
import Services from './sections/Services'
import WhyChooseUs from './sections/WhyChooseUs'
import Testimonials from './sections/Testimonials'
import Gallery from './sections/Gallery'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  useLenis()

  useEffect(() => {
    // Refresh scroll on load
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white">
      <Navigation />
      <Hero />
      <About />
      <Menu />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}
