"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

// Logo sizes for different states
const LOGO_SIZES = {
  loading: { width: 320, height: 64 },
  transitioning: { width: 240, height: 48 },
  landed: { width: 240, height: 48 }
}

const ANIMATION_TIMING = {
  fadeIn: 0.5,
  transition: 0.8,
  glowDelay: 0.6
}

interface TransitionLogoProps {
  isLoading: boolean
  isTransitioning: boolean
}

export function TransitionLogo({ isLoading, isTransitioning }: TransitionLogoProps) {
  if (isLoading) {
    // Large centered logo for loading screen
    return (
      <motion.div
        layoutId="main-logo"
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: ANIMATION_TIMING.fadeIn,
          ease: "easeOut"
        }}
      >
        <div className="relative">
          {/* Blue glow that fades during transition */}
          <motion.div 
            className="absolute inset-0 blur-xl bg-blue-500/30 rounded-full"
            animate={{ 
              opacity: isTransitioning ? 0 : 1,
              scale: isTransitioning ? 1.2 : 1.5 
            }}
            transition={{ 
              duration: ANIMATION_TIMING.transition, 
              ease: [0.4, 0, 0.2, 1],
              delay: isTransitioning ? ANIMATION_TIMING.glowDelay : 0
            }}
          />
          <motion.div
            animate={{
              width: isTransitioning ? LOGO_SIZES.transitioning.width : LOGO_SIZES.loading.width,
              height: isTransitioning ? LOGO_SIZES.transitioning.height : LOGO_SIZES.loading.height
            }}
            transition={{ 
              duration: ANIMATION_TIMING.transition,
              ease: [0.4, 0, 0.2, 1]
            }}
          >
            <Image 
              src="/logo.png" 
              alt="Alexander Online" 
              width={LOGO_SIZES.loading.width} 
              height={LOGO_SIZES.loading.height}
              className="relative z-10 drop-shadow-2xl w-full h-full object-contain"
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    )
  }

  // Small logo in top-left corner
  return (
    <motion.div
      layoutId="main-logo"
      className="absolute z-40 top-12 left-4"
      transition={{ 
        duration: ANIMATION_TIMING.transition,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      <Link href="/">
        <Image 
          src="/logo.png" 
          alt="Alexander Online Logo" 
          width={LOGO_SIZES.landed.width} 
          height={LOGO_SIZES.landed.height} 
          priority 
          className="drop-shadow-lg"
        />
      </Link>
    </motion.div>
  )
}
