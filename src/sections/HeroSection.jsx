import { forwardRef, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Hls from 'hls.js'
import RevealSvg from '../components/animation/RevealSvg.jsx'

const HLS_SRC = 'https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8'

const HeroSection = forwardRef(function HeroSection(props, ref) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls = null

    // Use hls.js for all browsers that support MSE (Chrome, Firefox, Desktop Safari, Edge)
    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
      })
      hls.loadSource(HLS_SRC)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((e) => console.warn('HLS.js play failed:', e))
      })
      hls.on(Hls.Events.ERROR, (event, data) => {
        console.warn('HLS error:', data.type, data.details)
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            hls.startLoad()
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError()
          }
        }
      })
    }
    // Fallback for iOS Safari which doesn't support MSE but has native HLS
    else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_SRC

      const onLoadedMetadata = () => {
        video.play().catch((e) => console.warn('Native play failed:', e))
      }

      video.addEventListener('loadedmetadata', onLoadedMetadata)

      return () => {
        video.removeEventListener('loadedmetadata', onLoadedMetadata)
        video.pause()
        video.removeAttribute('src')
        video.load()
      }
    }

    return () => {
      if (hls) {
        hls.destroy()
        hls = null
      }
    }
  }, [])

  return (
    <section
      ref={ref}
      className="h-screen flex flex-col justify-start px-6 md:px-12 pt-28 md:pt-20! overflow-hidden fixed inset-0 z-10 bg-offblack"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
        poster="https://image.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g/thumbnail.webp?time=0"
        aria-hidden="true"
      />
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-offblack/50" />

      {/* Content block — its bottom edge is where the floating container meets */}
      <div data-hero-content className="relative z-10 w-full flex justify-center mt-20 md:mt-32">
        <RevealSvg className="max-w-[90%]" />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="absolute bottom-8 right-6 md:right-12 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-white/40"
        />
      </motion.div>
      <div className="bg-offblack h-125 w-screen" />
    </section>
  )
})

export default HeroSection
