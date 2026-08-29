import { useRef, useState } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ScrollTakeover from './components/animation/ScrollTakeover.jsx'
import TakeoverSection from './sections/TakeoverSection.jsx'
import Footer from './components/layout/Footer.jsx'

function App() {
  const heroRef = useRef(null)
  const [footerReached, setFooterReached] = useState(false)

  return (
    <>
      <Navbar />
      <main className="bg-offblack">
        <HeroSection ref={heroRef} />
        {/* Spacer for the fixed hero — takes its place in the document flow */}
        <div className="h-[125vh]" aria-hidden="true" />
        <ScrollTakeover heroRef={heroRef} onFooterReached={setFooterReached}>
          <TakeoverSection />
        </ScrollTakeover>
        {/* Tambahan viewport height placeholder agar scroll mentok mengarah ke section belakang */}
        {!footerReached && (
          <div id="height-placeholder" className="h-screen w-full relative z-0" aria-hidden="true" />
        )}

        <Footer isRelative={footerReached} />
      </main>
    </>
  )
}

export default App
