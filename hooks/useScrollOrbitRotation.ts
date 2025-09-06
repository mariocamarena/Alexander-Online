"use client"

import { useState, useEffect, useRef } from "react"
import { CENTRAL_ANCHOR } from "@/lib/config/layout"

export type OrbitAnimationType = 
  | "matrix_tunnel"     // PS2 Matrix-style tunneling effect
  | "loading_spinner"   // PSP UMD loading spinner
  | "xbox_rings"        // Xbox 360 ring of light
  | "plasma_storm"      // PS2 plasma/energy effect
  | "digital_clock"     // Digital clock/counter aesthetic

export interface OrbitState {
  rotation: number
  intensity: number
  glowLevel: number
}

export interface ScrollOrbitConfig {
  animationType: OrbitAnimationType
  scrollSensitivity: number
  snapThreshold: number
  dampening: number
  maxRotationSpeed: number
}

const DEFAULT_CONFIG: ScrollOrbitConfig = {
  animationType: "matrix_tunnel",
  scrollSensitivity: 0.5,
  snapThreshold: 45, // degrees
  dampening: 0.85,
  maxRotationSpeed: 8
}

export function useScrollOrbitRotation(config: Partial<ScrollOrbitConfig> = {}) {
  const fullConfig = { ...DEFAULT_CONFIG, ...config }
  const [orbitState, setOrbitState] = useState<OrbitState>({
    rotation: 0,
    intensity: 0,
    glowLevel: 0
  })
  
  const scrollVelocityRef = useRef(0)
  const lastScrollRef = useRef(0)
  const rotationRef = useRef(0)
  const animationFrameRef = useRef<number>()

  // Calculate orb positions based on rotation around central anchor
  const getOrbPosition = (basePosition: any, rotationDeg: number) => {
    const centerX = CENTRAL_ANCHOR.x * 100 // Convert to percentage
    const centerY = CENTRAL_ANCHOR.y * 100
    
    const basePosX = parseFloat(basePosition.left)
    const basePosY = parseFloat(basePosition.top)
    
    // Calculate distance from center
    const deltaX = basePosX - centerX
    const deltaY = basePosY - centerY
    const radius = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    const baseAngle = Math.atan2(deltaY, deltaX)
    
    // Apply rotation
    const newAngle = baseAngle + (rotationDeg * Math.PI / 180)
    const newX = centerX + radius * Math.cos(newAngle)
    const newY = centerY + radius * Math.sin(newAngle)
    
    return {
      ...basePosition,
      left: `${newX}%`,
      top: `${newY}%`
    }
  }

  // Calculate snap points (every 90 degrees)
  const getSnapRotation = (currentRotation: number) => {
    const snapInterval = 90
    const normalizedRotation = ((currentRotation % 360) + 360) % 360
    const nearestSnap = Math.round(normalizedRotation / snapInterval) * snapInterval
    return nearestSnap
  }

  // Animation variants based on gaming aesthetics
  const getAnimationVariant = (animationType: OrbitAnimationType, intensity: number) => {
    const clampedIntensity = Math.max(0, Math.min(1, intensity))
    
    switch (animationType) {
      case "matrix_tunnel":
        return {
          scale: 1 + clampedIntensity * 0.3,
          brightness: 1 + clampedIntensity * 0.8,
          saturate: 1 + clampedIntensity * 0.5,
          glowIntensity: clampedIntensity * 0.7,
          trailEffect: true,
          particleCount: Math.floor(clampedIntensity * 12)
        }
      
      case "loading_spinner":
        return {
          scale: 1 + Math.sin(intensity * Math.PI * 4) * 0.15,
          brightness: 1 + clampedIntensity * 0.4,
          hueRotate: clampedIntensity * 180,
          glowIntensity: clampedIntensity * 0.9,
          pulseRate: 2 + clampedIntensity * 3,
          ringEffect: true
        }
      
      case "xbox_rings":
        return {
          scale: 1 + clampedIntensity * 0.4,
          brightness: 1 + clampedIntensity * 1.2,
          contrast: 1 + clampedIntensity * 0.3,
          glowIntensity: clampedIntensity * 1.1,
          ringLayers: Math.min(4, Math.floor(clampedIntensity * 4) + 1),
          energyWave: true
        }
      
      case "plasma_storm":
        return {
          scale: 1 + Math.sin(intensity * Math.PI * 6) * 0.2,
          brightness: 1 + clampedIntensity * 0.6,
          saturate: 1 + clampedIntensity * 0.8,
          hueRotate: (intensity * 360) % 360,
          glowIntensity: clampedIntensity * 0.8,
          stormEffect: true,
          electricArcs: Math.floor(clampedIntensity * 8)
        }
      
      case "digital_clock":
        return {
          scale: 1,
          brightness: 1 + clampedIntensity * 0.3,
          contrast: 1 + clampedIntensity * 0.2,
          glowIntensity: clampedIntensity * 0.4,
          digitalGlitch: true,
          scanlines: true,
          pixelation: clampedIntensity * 0.1
        }
      
      default:
        return {
          scale: 1,
          brightness: 1,
          glowIntensity: 0
        }
    }
  }

  // Update animation loop
  const updateAnimation = () => {
    // Apply dampening to velocity
    scrollVelocityRef.current *= fullConfig.dampening
    
    // Update rotation
    rotationRef.current += scrollVelocityRef.current
    
    // Calculate intensity based on velocity
    const velocityMagnitude = Math.abs(scrollVelocityRef.current)
    const intensity = Math.min(1, velocityMagnitude / fullConfig.maxRotationSpeed)
    
    // Check for snap conditions
    const shouldSnap = velocityMagnitude < 0.1
    const targetRotation = shouldSnap ? getSnapRotation(rotationRef.current) : rotationRef.current
    
    // Smooth snap transition
    if (shouldSnap) {
      const rotationDiff = targetRotation - rotationRef.current
      if (Math.abs(rotationDiff) > 180) {
        // Handle wrap-around
        rotationRef.current += rotationDiff > 0 ? rotationDiff - 360 : rotationDiff + 360
      } else {
        rotationRef.current += rotationDiff * 0.15
      }
    }

    setOrbitState({
      rotation: rotationRef.current,
      intensity,
      glowLevel: intensity * 0.8
    })

    // Continue animation if there's still movement
    if (velocityMagnitude > 0.01 || shouldSnap) {
      animationFrameRef.current = requestAnimationFrame(updateAnimation)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY
      const scrollDelta = currentScroll - lastScrollRef.current
      
      // Calculate velocity with sensitivity
      const newVelocity = scrollDelta * fullConfig.scrollSensitivity
      scrollVelocityRef.current = Math.max(
        -fullConfig.maxRotationSpeed,
        Math.min(fullConfig.maxRotationSpeed, newVelocity)
      )
      
      lastScrollRef.current = currentScroll
      
      // Start animation if not already running
      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(updateAnimation)
      }
    }

    // Add scroll listener with throttling
    let scrollTimeout: NodeJS.Timeout
    const throttledScroll = () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(handleScroll, 16) // ~60fps
    }

    window.addEventListener('scroll', throttledScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', throttledScroll)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      clearTimeout(scrollTimeout)
    }
  }, [fullConfig])

  return {
    orbitState,
    getOrbPosition,
    getAnimationVariant: (intensity: number) => getAnimationVariant(fullConfig.animationType, intensity),
    updateConfig: (newConfig: Partial<ScrollOrbitConfig>) => {
      Object.assign(fullConfig, newConfig)
    }
  }
}
