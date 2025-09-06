"use client"

import { useState, useEffect, useRef } from "react"

export interface PathPosition {
  left: string
  top: string
  width: string
  height: string
}

export function useSimplePathMovement(waypoints: PathPosition[]) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const lastStepTimeRef = useRef(0)
  const SPEED_CAP_MS = 300 // Prevent rapid scrolling from breaking animations

  // How orbs move when scrolling down - each array maps orb index to waypoint position
  const downStepPatterns = [
    [0, 1, 2, 3], // Step 0: About→Pos1, Resume→Pos2, Portfolio→Pos3, Contact→Pos4
    [2, 3, 1, 0], // Step 1: About→Pos3, Resume→Pos4, Portfolio→Pos2, Contact→Pos1
    [1, 0, 3, 2], // Step 2: About→Pos2, Resume→Pos1, Portfolio→Pos4, Contact→Pos3
    [3, 2, 0, 1], // Step 3: About→Pos4, Resume→Pos3, Portfolio→Pos1, Contact→Pos2
  ]

  // How orbs move when scrolling up - reverse of down pattern
  const upStepPatterns = [
    [0, 1, 2, 3], // Step 0: About→Pos1, Resume→Pos2, Portfolio→Pos3, Contact→Pos4
    [3, 2, 0, 1], // Step 1: About→Pos4, Resume→Pos3, Portfolio→Pos1, Contact→Pos2
    [1, 0, 3, 2], // Step 2: About→Pos2, Resume→Pos1, Portfolio→Pos4, Contact→Pos3
    [2, 3, 1, 0], // Step 3: About→Pos3, Resume→Pos4, Portfolio→Pos2, Contact→Pos1
  ]

  // Remember which direction user last scrolled
  const [lastScrollDirection, setLastScrollDirection] = useState<1 | -1>(1)

  // Figure out where each orb should be positioned
  const getOrbPosition = (orbIndex: number): PathPosition => {
    if (!waypoints.length) {
      return { left: "50%", top: "50%", width: "12%", height: "21.2%" }
    }
    
    // Pick the right pattern based on scroll direction
    const stepPatterns = lastScrollDirection === 1 ? downStepPatterns : upStepPatterns
    const patternIndex = currentStep % stepPatterns.length
    const targetWaypointIndex = stepPatterns[patternIndex][orbIndex]
    
    return waypoints[targetWaypointIndex] || waypoints[0]
  }

  // Move to the next step in the pattern
  const advanceStep = (direction: 1 | -1 = 1) => {
    const currentTime = Date.now()
    
    // Don't allow steps too close together - prevents animation chaos
    if (isTransitioning || (currentTime - lastStepTimeRef.current) < SPEED_CAP_MS) {
      return
    }
    
    lastStepTimeRef.current = currentTime
    setIsTransitioning(true)
    
    // Remember direction so we use the right movement pattern
    setLastScrollDirection(direction)
    
    setCurrentStep(prev => {
      // Calculate next step with proper wrapping
      const stepPatterns = direction === 1 ? downStepPatterns : upStepPatterns
      const newStep = prev + direction
      return ((newStep % stepPatterns.length) + stepPatterns.length) % stepPatterns.length
    })
    
    // Animation takes 600ms, so reset transition flag after that
    setTimeout(() => {
      setIsTransitioning(false)
    }, 600)
  }

  useEffect(() => {
    // Listen for mouse wheel to trigger step changes
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      
      // Filter out tiny movements from trackpads
      if (Math.abs(event.deltaY) > 5) {
        // Down = forward, up = backward
        const direction = event.deltaY > 0 ? 1 : -1
        advanceStep(direction)
      }
    }

    // Use wheel instead of scroll for better control
    window.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      window.removeEventListener('wheel', handleWheel)
    }
  }, [waypoints.length])

  return {
    currentStep,
    isTransitioning,
    getOrbPosition,
    advanceStep,
    stepPatterns: lastScrollDirection === 1 ? downStepPatterns : upStepPatterns,
    downStepPatterns,
    upStepPatterns,
    lastScrollDirection,
    speedCapMs: SPEED_CAP_MS
  }
}
