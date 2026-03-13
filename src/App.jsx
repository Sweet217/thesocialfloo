import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import ServiceDetail from './components/ServiceDetail'
import About from './components/About'
import WhyUs from './components/WhyUs'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activePackage, setActivePackage] = useState(null)

  useEffect(() => {
    if (activePackage) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [activePackage])

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Services onSelect={setActivePackage} />
      <About />
      <WhyUs />
      <Footer />
      {activePackage && (
        <ServiceDetail
          packageId={activePackage}
          onClose={() => setActivePackage(null)}
        />
      )}
    </div>
  )
}

export default App
