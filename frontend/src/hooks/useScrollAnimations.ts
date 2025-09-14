import { useEffect, useState } from 'react'
import { useScroll, useTransform, MotionValue } from 'framer-motion'

export function useScrollAnimations(ref: React.RefObject<HTMLElement>) {
  const [isClient, setIsClient] = useState(false)
  
  useEffect(() => {
    setIsClient(true)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  // Multiple transform values for different elements
  const fadeInUp = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const slideFromLeft = useTransform(scrollYProgress, [0, 0.3], [-100, 0])
  const slideFromRight = useTransform(scrollYProgress, [0, 0.3], [100, 0])
  const scaleIn = useTransform(scrollYProgress, [0, 0.2], [0.8, 1])
  const rotateIn = useTransform(scrollYProgress, [0, 0.3], [-15, 0])
  const parallaxSlow = useTransform(scrollYProgress, [0, 1], [0, -50])
  const parallaxFast = useTransform(scrollYProgress, [0, 1], [0, -100])
  
  return {
    isClient,
    scrollProgress: scrollYProgress,
    fadeInUp,
    slideFromLeft,
    slideFromRight,
    scaleIn,
    rotateIn,
    parallaxSlow,
    parallaxFast
  }
}

export function useRevealAnimation(threshold = 0.3) {
  return {
    initial: { 
      opacity: 0, 
      y: 60,
      scale: 0.9,
      rotateX: 15
    },
    whileInView: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      rotateX: 0
    },
    transition: { 
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      type: "spring",
      stiffness: 100,
      damping: 20
    },
    viewport: { 
      once: true, 
      amount: threshold,
      margin: "-100px"
    }
  }
}

export function useStaggerAnimation() {
  return {
    container: {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.2
        }
      }
    },
    item: {
      hidden: { 
        opacity: 0, 
        y: 50,
        rotateY: -15,
        scale: 0.9
      },
      show: { 
        opacity: 1, 
        y: 0,
        rotateY: 0,
        scale: 1,
        transition: {
          type: "spring",
          stiffness: 100,
          damping: 15,
          duration: 0.6
        }
      }
    }
  }
}