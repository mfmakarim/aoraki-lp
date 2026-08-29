import useEmblaCarousel from 'embla-carousel-react'
import Fade from 'embla-carousel-fade'
import Autoplay from 'embla-carousel-autoplay'
import { useCallback, useEffect, useState } from 'react'

const WORK_ITEMS = [
  {
    title: 'BANCOMAT',
    subtitle: 'BANCOMAT',
    description: 'Taking off',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
  },
  {
    title: 'NEXI',
    subtitle: 'NEXI',
    description: 'Everyday pay',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'BPER',
    subtitle: 'BPER',
    description: 'Beyond banking',
    image: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'ILLIMITY',
    subtitle: 'ILLIMITY',
    description: 'A new paradigm',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'WIDIFIQ',
    subtitle: 'WIDIFIQ',
    description: 'Digital wealth',
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2074&auto=format&fit=crop',
  },
]

/**
 * TakeoverSection — demo content that lives inside the ScrollTakeover.
 * Styled as a contrasting panel that visually "replaces" the main content.
 */
export default function TakeoverSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 40 },
    [Fade(), Autoplay({ delay: 3000, stopOnInteraction: false })]
  )
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onSelect(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  return (
    <div className="min-h-screen bg-white p-4! rounded-2xl gap-6">
      {/* First screen — Project Reels */}
      <div className="h-screen flex flex-col justify-center items-center px-6 md:px-12 relative overflow-hidden">
        {/* Video Player */}
        <div className="inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="w-full aspect-video bg-white relative rounded-lg! overflow-hidden! pointer-events-auto">
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_192508_4eecde4c-f835-4f4b-b255-eafd1156da99.mp4"
            />
          </div>
        </div>
      </div>

      {/* Second screen — Our Work Slider */}
      <div className="min-h-screen relative overflow-hidden flex flex-col justify-center rounded-xl">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10">
          <button className="bg-blue-600 text-white rounded-full px-6 py-2 text-sm font-bold uppercase tracking-wider">
            Our work
          </button>
        </div>

        {/* Top Progress/Navigation Bar */}
        <div className="absolute top-6 left-6 right-6 flex gap-2 z-10">
           {WORK_ITEMS.map((_, index) => (
             <button
               key={index}
               onClick={() => emblaApi?.scrollTo(index)}
               className={`h-1 flex-1 transition-colors duration-300 ${
                 index === selectedIndex ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
               }`}
             />
           ))}
        </div>

        <div className="overflow-hidden h-screen" ref={emblaRef}>
          <div className="flex h-full">
            {WORK_ITEMS.map((item, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0 relative h-full">
                {/* Background Image Placeholder */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out"
                  style={{ backgroundImage: `url("${item.image}")` }}
                >
                   <div className="absolute inset-0 bg-black/20"></div>
                </div>

                <div className="h-full flex flex-col justify-center items-center px-6 md:px-12 relative z-10">
                   <h2 className="text-6xl sm:text-8xl md:text-[10vw] font-black uppercase tracking-tighter leading-none italic shadow-black/50 drop-shadow-2xl">
                      {item.title}
                   </h2>

                   <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">
                     <p className="text-xs uppercase tracking-[0.2em] font-bold mb-1">{item.subtitle}</p>
                     <p className="text-xl md:text-2xl font-medium">{item.description}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third screen — closing statement */}
      {/* <div className="h-screen flex flex-col justify-center items-center px-6 md:px-12 text-center">
        <h3 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] max-w-4xl">
          Ready to build something that lasts?
        </h3>
        <a
          href="#contact"
          className="mt-12 inline-block border border-white px-10 py-4 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-[var(--color-ultramarine)] transition-colors duration-500"
        >
          Start a conversation
        </a>
      </div> */}
    </div>
  )
}
