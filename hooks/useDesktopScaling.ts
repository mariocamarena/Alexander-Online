"use client"

import { useState, useEffect } from "react"

// Target resolution for perfect 1:1 scaling (1920x1080 minus browser chrome)
const REFERENCE_WIDTH = 1920
const REFERENCE_HEIGHT = 911

interface DesktopScaling {
  backdropScale: number
  isDesktop: boolean
  viewportWidth: number
  viewportHeight: number
}

export function useDesktopScaling(): DesktopScaling {
  const [scaling, setScaling] = useState<DesktopScaling>({
    backdropScale: 1,
    isDesktop: true,
    viewportWidth: REFERENCE_WIDTH,
    viewportHeight: REFERENCE_HEIGHT
  })
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    // Prevent hydration mismatches between server and client
    setIsHydrated(true)
    
    const calculateScaling = () => {
      if (typeof window === 'undefined') return
      
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      
      // Desktop detection - accounting for smaller laptop screens
      const isDesktop = viewportWidth >= 1024 && viewportHeight >= 600
      
      if (!isDesktop) {
        // Mobile/tablet doesn't need backdrop scaling
        setScaling({
          backdropScale: 1,
          isDesktop: false,
          viewportWidth,
          viewportHeight
        })
        return
      }

      // Calculate how much smaller/larger the screen is vs our target size
      const widthScale = viewportWidth / REFERENCE_WIDTH
      const heightScale = viewportHeight / REFERENCE_HEIGHT
      
      // Use the smaller scale so everything fits properly
      let backdropScale = Math.min(widthScale, heightScale)
      
      // Smaller screens need more aggressive scaling to keep orbs proportional to backdrops
      if (backdropScale < 1.0) {
        const reductionFactor = backdropScale
        
         // Different scaling curves based on how small the screen is
         if (reductionFactor <= 0.75) {
           // Small screens get gentle scaling to keep things readable
           backdropScale = Math.pow(backdropScale, 0.9)
         } else if (reductionFactor <= 0.85) {
           // Medium-small screens get moderate scaling
           backdropScale = Math.pow(backdropScale, 1.3)
         } else {
           // Screens close to reference get light scaling
           backdropScale = Math.pow(backdropScale, 1.2)
         }
      }
      
      // Keep scaling within reasonable bounds
      let boundedScale = Math.max(0.5, Math.min(2.0, backdropScale))
      
      // Force perfect scaling for our target resolution
      if (Math.abs(viewportWidth - REFERENCE_WIDTH) <= 10 && Math.abs(viewportHeight - REFERENCE_HEIGHT) <= 10) {
        boundedScale = 1.0
      }

      setScaling({
        backdropScale: boundedScale,
        isDesktop: true,
        viewportWidth,
        viewportHeight
      })
    }

    // Run initial calculation
    calculateScaling()

    // Debounced resize handler to avoid excessive recalculations
    let timeoutId: NodeJS.Timeout
    const debouncedCalculate = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(calculateScaling, 100)
    }
    
    window.addEventListener('resize', debouncedCalculate)
    
    return () => {
      window.removeEventListener('resize', debouncedCalculate)
      clearTimeout(timeoutId)
    }
  }, [])

  // Prevent SSR mismatch by returning safe defaults until hydrated
  if (!isHydrated) {
    return {
      backdropScale: 1,
      isDesktop: true,
      viewportWidth: REFERENCE_WIDTH,
      viewportHeight: REFERENCE_HEIGHT
    }
  }

  return scaling
}

// Calculate backdrop sizes based on screen scaling
export function getScaledBackdropSizes(backdropScale: number, isDesktop: boolean, isMobile: boolean) {
  // Base sizes designed for 1920x1080 screens
  const ORIGINAL_CENTRAL_SIZE = 500
  const ORIGINAL_MAIN_SATELLITE_SIZE = 230
  const ORIGINAL_REGULAR_SATELLITE_SIZE = 190

  // Mobile uses fixed small sizes
  if (isMobile) {
    return {
      centralBackdrop: { width: '75px', height: '75px' },
      mainSatelliteBackdrop: { width: '75px', height: '75px' },
      regularSatelliteBackdrop: { width: '75px', height: '75px' }
    }
  }

  // No scaling needed for tablets or perfect resolution match
  if (!isDesktop || backdropScale === 1.0) {
    return {
      centralBackdrop: { width: `${ORIGINAL_CENTRAL_SIZE}px`, height: `${ORIGINAL_CENTRAL_SIZE}px` },
      mainSatelliteBackdrop: { width: `${ORIGINAL_MAIN_SATELLITE_SIZE}px`, height: `${ORIGINAL_MAIN_SATELLITE_SIZE}px` },
      regularSatelliteBackdrop: { width: `${ORIGINAL_REGULAR_SATELLITE_SIZE}px`, height: `${ORIGINAL_REGULAR_SATELLITE_SIZE}px` }
    }
  }

  // Apply scaling to desktop backdrop sizes
  const centralSize = Math.round(ORIGINAL_CENTRAL_SIZE * backdropScale)
  const mainSatelliteSize = Math.round(ORIGINAL_MAIN_SATELLITE_SIZE * backdropScale)
  const regularSatelliteSize = Math.round(ORIGINAL_REGULAR_SATELLITE_SIZE * backdropScale)

  return {
    centralBackdrop: { 
      width: `${centralSize}px`, 
      height: `${centralSize}px` 
    },
    mainSatelliteBackdrop: { 
      width: `${mainSatelliteSize}px`, 
      height: `${mainSatelliteSize}px` 
    },
    regularSatelliteBackdrop: { 
      width: `${regularSatelliteSize}px`, 
      height: `${regularSatelliteSize}px` 
    }
  }
}
