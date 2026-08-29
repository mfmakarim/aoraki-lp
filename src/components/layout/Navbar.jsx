import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 0.9])

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (v) => {
      setScrolled(v > 50)
    })
    return unsubscribe
  }, [scrollY])

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50 px-6! md:px-12 py-6! flex items-center justify-between bg-white!"
      style={{
        backgroundColor: useTransform(bgOpacity, (v) => `rgba(10, 10, 10, ${v})`),
      }}
    >
      <a href="/" className="text-black font-black text-2xl tracking-tighter uppercase">
        Aoraki
      </a>

      <nav className="hidden md:flex items-center gap-8">
        {['Work', 'About', 'Thinking', 'Careers', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-black! text-sm font-medium tracking-wide uppercase hover:text-[var(--color-ultramarine)] transition-colors duration-300"
          >
            {item}
          </a>
        ))}
      </nav>

      <button
        className="md:hidden flex flex-col gap-1.5"
        aria-label="Toggle menu"
      >
        <span className="block w-6 h-[2px] bg-white" />
        <span className="block w-6 h-[2px] bg-white" />
      </button>
    </motion.header>
  )
}
