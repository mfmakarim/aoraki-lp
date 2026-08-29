import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion"

export default function ScrollTakeover({
  children,
  heroRef,
  onFooterReached,
  className = "",
}) {
  const spacerRef = useRef(null)
  const innerRef = useRef(null)
  const [innerOverflow, setInnerOverflow] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== "undefined" ? window.innerHeight : 1000
  )
  const [heroContentBottom, setHeroContentBottom] = useState(0)
  const [phase, setPhase] = useState("hidden")
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mql.matches)
    const handler = (e) => setPrefersReducedMotion(e.matches)
    mql.addEventListener("change", handler)
    return () => mql.removeEventListener("change", handler)
  }, [])

  useEffect(() => {
    function measure() {
      const vh = window.innerHeight
      setViewportHeight(vh)

      if (heroRef?.current) {
        const contentEl = heroRef.current.querySelector("[data-hero-content]")
        if (contentEl) {
          const rect = contentEl.getBoundingClientRect()
          setHeroContentBottom(rect.bottom)
        } else {
          setHeroContentBottom(heroRef.current.offsetHeight)
        }
      }

      if (innerRef.current) {
        setInnerOverflow(Math.max(0, innerRef.current.scrollHeight - vh))
      }
    }
    const raf = requestAnimationFrame(measure)
    window.addEventListener("resize", measure)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", measure)
    }
  }, [children, heroRef])

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start end", "end end"],
  })
  
  const { scrollY: globalScrollY } = useScroll()

  const freeTravel = Math.max(0, viewportHeight - heroContentBottom)
  const pushTravel = heroContentBottom
  const riseTravel = viewportHeight

  const totalPixels = riseTravel + innerOverflow
  const riseFraction = totalPixels > 0 ? riseTravel / totalPixels : 1
  const freeFraction = totalPixels > 0 ? freeTravel / totalPixels : 0
  const pushFraction = totalPixels > 0 ? pushTravel / totalPixels : 0

  const containerY = useTransform(scrollYProgress, (v) => {
    if (v >= riseFraction) return 0
    const progress = riseFraction > 0 ? v / riseFraction : 1
    return viewportHeight * (1 - progress)
  })
  
  const [spacerEnd, setSpacerEnd] = useState(0)
  
  useEffect(() => {
    function updateSpacerEnd() {
      if (spacerRef.current) {
        const absoluteBottom = spacerRef.current.getBoundingClientRect().bottom + window.scrollY
        setSpacerEnd(absoluteBottom - window.innerHeight)
      }
    }
    
    updateSpacerEnd()
    let timeout
    const handleResize = () => {
      clearTimeout(timeout)
      timeout = setTimeout(updateSpacerEnd, 100)
    }
    
    window.addEventListener("resize", handleResize)
    setTimeout(updateSpacerEnd, 500)
    
    return () => {
      window.removeEventListener("resize", handleResize)
      clearTimeout(timeout)
    }
  }, [totalPixels, viewportHeight])
  
  const releaseY = useTransform(globalScrollY, (v) => {
    if (spacerEnd === 0 || v <= spacerEnd) return 0
    return -(v - spacerEnd)
  })
  
  const finalContainerY = useTransform([containerY, releaseY], ([y1, y2]) => y1 + y2)

  const containerScale = useTransform(scrollYProgress, (v) => {
    if (v <= freeFraction) return 0.94
    if (v < riseFraction) {
      const progress = (v - freeFraction) / (riseFraction - freeFraction)
      return 0.94 + 0.06 * progress
    }
    return 1
  })

  // To create the "lifting off" effect again when scrolling past the spacer,
  // we combine scale with the global scroll.
  const finalScale = useTransform([containerScale, globalScrollY], ([scale1, scrollY]) => {
    if (spacerEnd > 0 && scrollY > spacerEnd) {
       // Scroll past spacer, scale down slightly up to 0.96 over 300px
       const overflow = Math.min(300, scrollY - spacerEnd)
       return 1 - (0.04 * (overflow / 300))
    }
    return scale1
  })

  const containerRadius = useTransform(scrollYProgress, (v) => {
    if (v <= freeFraction) return 24
    if (v < riseFraction) {
      const progress = (v - freeFraction) / (riseFraction - freeFraction)
      return 24 * (1 - progress)
    }
    return 0
  })

  // Re-apply border radius when lifting off at the end
  const finalRadius = useTransform([containerRadius, globalScrollY], ([rad1, scrollY]) => {
     if (spacerEnd > 0 && scrollY > spacerEnd) {
       const overflow = Math.min(300, scrollY - spacerEnd)
       return 24 * (overflow / 300)
     }
     return rad1
  })

  const heroPushY = useTransform(scrollYProgress, (v) => {
    if (v <= freeFraction) return 0
    if (v <= riseFraction) {
      const progress = pushFraction > 0 ? (v - freeFraction) / pushFraction : 1
      return -heroContentBottom * progress
    }
    const remaining = 1 - riseFraction
    const progress = remaining > 0 ? (v - riseFraction) / remaining : 1
    return -heroContentBottom - (viewportHeight - heroContentBottom) * progress
  })

  const finalHeroY = useTransform([heroPushY, releaseY], ([y1, y2]) => y1 + y2)

  useMotionValueEvent(finalHeroY, "change", (v) => {
    if (heroRef?.current) {
      heroRef.current.style.transform = `translateY(${v}px)`
    }
  })

  const innerY = useTransform(scrollYProgress, (v) => {
    if (v <= riseFraction) return 0
    const remaining = 1 - riseFraction
    const progress = remaining > 0 ? (v - riseFraction) / remaining : 1
    return -innerOverflow * Math.min(1, progress)
  })

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v <= 0.001) setPhase("hidden")
    else if (v < riseFraction) setPhase("revealing")
    else setPhase("pinned")
  })

  const [isReleasing, setIsReleasing] = useState(false)
  useMotionValueEvent(globalScrollY, "change", (v) => {
    if (spacerEnd > 0 && v > spacerEnd) {
      setIsReleasing(true)
      // Footer reached when floating container has scrolled fully off-screen
      if (v >= spacerEnd + viewportHeight) {
        onFooterReached?.(true)
      } else {
        onFooterReached?.(false)
      }
    } else {
      setIsReleasing(false)
      onFooterReached?.(false)
    }
  })

  useEffect(() => {
    return () => {
      if (heroRef?.current) {
        heroRef.current.style.transform = ""
      }
    }
  }, [heroRef])

  const spacerHeight = totalPixels

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <>
      <div
        ref={spacerRef}
        style={{ height: spacerHeight }}
        className="relative pointer-events-none overflow-visible"
        aria-hidden="true"
      />

      <motion.div
        style={{
          y: finalContainerY,
          scale: finalScale,
          borderRadius: finalRadius,
          boxShadow: (phase === "revealing" || isReleasing) ? "0 48px 100px 0px rgba(17, 12, 46, 0.45)" : "none"
        }}
        className={[
          "fixed inset-0 z-40 overflow-hidden origin-bottom",
          phase === "hidden" ? "pointer-events-none" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <motion.div
          ref={innerRef}
          style={{ 
             y: innerY 
          }}
          className="will-change-transform bg-white min-h-screen"
        >
          {children}
        </motion.div>
      </motion.div>
    </>
  )
}
