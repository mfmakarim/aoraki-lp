import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const PARALLAX_IMAGE = '/map-bg.webp'

export default function Footer({ isRelative = false }) {
  const parallaxRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  })

  // Image moves slower than scroll — classic parallax
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])

  return (
    <footer className={`${isRelative ? 'relative' : 'fixed top-0'} left-0 right-0 z-0 bg-ultramarine text-white`}>
      <div className="min-h-screen w-full flex flex-col justify-start overflow-hidden">
        <div className="w-full mx-auto flex flex-col items-center gap-12 pt-16 md:pt-40!">

          <h2 className="text-[14vw] md:text-[11vw] font-black uppercase tracking-tighter leading-[0.85] text-center mb-16 md:mb-24 w-full">
            BRANDS DESIGNED<br />
            TO TRANSFORM
          </h2>

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-24 max-w-5xl mx-auto">

            <div className="bg-blue-600/30 rounded-xl p-8 md:p-10! flex flex-col items-center text-center gap-4">
              <h3 className="text-lg md:text-xl font-bold uppercase mb-4">Consulting</h3>
              <p className="text-sm md:text-base font-medium leading-relaxed">
                Informed by insight and powered by data and analytics, we connect business strategy to brand.
              </p>
            </div>

            <div className="bg-blue-600/30 rounded-xl p-8 md:p-10! flex flex-col items-center text-center gap-4">
              <h3 className="text-lg md:text-xl font-bold uppercase mb-4">Design</h3>
              <p className="text-sm md:text-base font-medium leading-relaxed">
                We bring every facet of your brand to life using visual, verbal, sonic and motion design.
              </p>
            </div>

            <div className="bg-blue-600/30 rounded-xl p-8 md:p-10! flex flex-col items-center text-center gap-4">
              <h3 className="text-lg md:text-xl font-bold uppercase mb-4">Experience</h3>
              <p className="text-sm md:text-base font-medium leading-relaxed">
                We create brand-led customer and employee experiences, encompassing physical, digital and behavioural.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* ── Parallax background image + overlapping text ── */}
      <section
        ref={parallaxRef}
        className="relative w-full min-h-[75vh] md:min-h-[80vh] overflow-hidden flex items-center justify-center bg-ultramarine"
      >
        {/* Parallax image layer — moves slower via Framer Motion */}
        <motion.div
          className="absolute inset-0 w-full h-[130%] -top-[15%]"
          style={{ y: imageY }}
        >
          <img
            src={PARALLAX_IMAGE}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain object-center"
          />
        </motion.div>

        {/* Dark overlay for text readability */}
        {/* <div className="absolute inset-0 bg-black/50" /> */}

        {/* Centered text content — overlaps the background */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 md:px-12 max-w-4xl mx-auto gap-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/70 mb-6"
          >
            Our Vision
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[10vw] md:text-[5vw] lg:text-[6vw] font-black uppercase tracking-tight leading-[0.9] mb-6"
          >
            Where Strategy<br />
            Meets Craft
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base md:text-lg font-medium leading-relaxed text-white/80 max-w-2xl"
          >
            We believe extraordinary brands are built at the intersection of rigorous thinking and fearless creativity.
          </motion.p>
        </div>
      </section>

      {/* ── Bottom Section: Links & Legal ── */}
      <div className="relative z-10 bg-linear-to-b from-ultramarine to-white text-black pt-32! pb-16! px-6 md:px-12! w-full flex flex-col items-center justify-center gap-12">

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 mb-8 mt-12">
          <a href="#contact" className="bg-[#e4fc14] text-black px-12! py-5! rounded-full font-bold text-xl md:text-2xl hover:bg-[#d0e512] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
            Contact us
          </a>
          <a href="#join" className="bg-[#e4fc14] text-black px-12! py-5! rounded-full font-bold text-xl md:text-2xl hover:bg-[#d0e512] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
            Join us
          </a>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-4 text-lg md:text-xl font-medium mb-16 text-black">
          <a href="#" className="border-b-2 border-black/80 hover:text-black/60 hover:border-black/60 transition-colors">LinkedIn</a>,
          <a href="#" className="border-b-2 border-black/80 hover:text-black/60 hover:border-black/60 transition-colors">Instagram</a>,
          <a href="#" className="border-b-2 border-black/80 hover:text-black/60 hover:border-black/60 transition-colors">X</a>,
          <a href="#" className="border-b-2 border-black/80 hover:text-black/60 hover:border-black/60 transition-colors">Facebook</a> or
          <a href="#" className="border-b-2 border-black/80 hover:text-black/60 hover:border-black/60 transition-colors ml-1">Glassdoor</a>
        </div>

        {/* Big Ship Logo */}
        <div className="mb-24 w-64 md:w-80 opacity-90 mix-blend-multiply" style={{ filter: 'brightness(0) saturate(100%) invert(18%) sepia(97%) saturate(5833%) hue-rotate(239deg) brightness(97%) contrast(106%)' }}>
            <svg width="100%" viewBox="0 0 1080 322" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M52.9929 274H16.7375L98.2018 47.6243H137.663L219.127 274H182.872L118.872 88.7433H117.103L52.9929 274ZM59.0724 185.351H176.682V214.09H59.0724V185.351ZM419.145 160.812C419.145 184.982 414.723 205.763 405.88 223.154C397.038 240.471 384.916 253.809 369.514 263.168C354.187 272.453 336.759 277.095 317.231 277.095C297.63 277.095 280.128 272.453 264.727 263.168C249.4 253.809 237.315 240.434 228.472 223.043C219.629 205.653 215.208 184.909 215.208 160.812C215.208 136.642 219.629 115.898 228.472 98.5809C237.315 81.1901 249.4 67.8522 264.727 58.5672C280.128 49.2086 297.63 44.5293 317.231 44.5293C336.759 44.5293 354.187 49.2086 369.514 58.5672C384.916 67.8522 397.038 81.1901 405.88 98.5809C414.723 115.898 419.145 136.642 419.145 160.812ZM385.321 160.812C385.321 142.39 382.336 126.878 376.368 114.277C370.472 101.602 362.366 92.0225 352.05 85.5378C341.807 78.9794 330.201 75.7002 317.231 75.7002C304.188 75.7002 292.545 78.9794 282.302 85.5378C272.059 92.0225 263.953 101.602 257.985 114.277C252.089 126.878 249.142 142.39 249.142 160.812C249.142 179.235 252.089 194.783 257.985 207.458C263.953 220.059 272.059 229.639 282.302 236.197C292.545 242.682 304.188 245.924 317.231 245.924C330.201 245.924 341.807 242.682 352.05 236.197C362.366 229.639 370.472 220.059 376.368 207.458C382.336 194.783 385.321 179.235 385.321 160.812ZM443.052 274V47.6243H523.743C541.281 47.6243 555.835 50.6456 567.404 56.6881C579.047 62.7307 587.743 71.0945 593.49 81.7796C599.238 92.391 602.112 104.66 602.112 118.588C602.112 132.441 599.201 144.637 593.38 155.175C587.632 165.639 578.937 173.782 567.294 179.603C555.724 185.425 541.171 188.335 523.632 188.335H462.506V158.933H520.537C531.591 158.933 540.581 157.349 547.508 154.18C554.508 151.011 559.63 146.406 562.872 140.363C566.115 134.321 567.736 127.062 567.736 118.588C567.736 110.04 566.078 102.634 562.762 96.3702C559.519 90.1066 554.398 85.3167 547.397 82.0007C540.47 78.6109 531.37 76.916 520.095 76.916H477.208V274H443.052ZM554.803 171.866L610.734 274H571.826L517 171.866H554.803ZM644.12 274H607.864L689.329 47.6243H728.79L810.254 274H773.999L709.999 88.7433H708.23L644.12 274ZM650.199 185.351H767.809V214.09H650.199V185.351ZM824.269 274V47.6243H858.424V155.728H861.187L956.137 47.6243H999.135L907.833 149.538L999.467 274H958.348L885.174 172.86L858.424 203.589V274H824.269ZM1046.45 47.6243V274H1012.29V47.6243H1046.45Z" fill="white"/>
            </svg>
        </div>

        {/* Legal Text / Three Columns */}
        <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center md:items-end text-[10px] md:text-xs text-black/70 gap-8 md:gap-0 font-bold mt-12">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <a href="#" className="hover:text-black transition-colors">Privacy policy</a>
            <a href="#" className="hover:text-black transition-colors">Cookie Policy</a>
            <button className="hover:text-black transition-colors text-left cursor-pointer">Cookie Settings</button>
          </div>

          <div className="flex flex-col items-center gap-1 font-bold text-black/90">
            <span>© 1941—2026 AORAKI</span>
            <span>All rights reserved</span>
          </div>

          <div className="flex flex-col gap-2 items-center md:items-end text-center md:text-right">
            <a href="#" className="hover:text-black transition-colors">Modern Slavery Act</a>
            <a href="#" className="hover:text-black transition-colors">Terms of use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
