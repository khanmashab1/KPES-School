import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import AboutSection from '../components/AboutSection'
import Admissions from '../components/Admissions'
import WhyKPES from '../components/WhyKPES'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <AboutSection />
      <Admissions />
      <WhyKPES />
      <Gallery />
      <Contact />
      <Footer />
    </>
  )
}
