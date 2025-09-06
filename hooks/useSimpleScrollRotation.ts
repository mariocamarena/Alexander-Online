"use client"

import { useState, useEffect, useRef } from "react"
import { CENTRAL_ANCHOR } from "@/lib/config/layout"

export type AnimationType = 
  | "matrix_tunnel"     // PS2 Matrix-style tunneling effect
  | "umd_spinner"       // PSP UMD loading spinner
  | "xbox_rings"        // Xbox 360 ring of light
  | "plasma_storm"      // PS2 plasma/energy effect
  | "digital_clock"     // Digital clock/counter aesthetic

interface UseWheelRotationProps {
  animationType?: AnimationType
  snapThreshold?: number
  sensitivity?: number
}

export function useWheelRotation({ 
  animationType = "matrix_tunnel", 
  snapThreshold = 45,
  sensitivity = 0.8 
}: UseWheelRotationProps = {}) {
  const [rotation, setRotation] = useState(0)
  const [intensity, setIntensity] = useState(0)
  const rotationRef = useRef(0)
  const velocityRef = useRef(0)
  const animationFrameRef = useRef<number>()
  const lastUpdateTime = useRef(Date.now())

  // Calculate orb position based on rotation around central anchor
  const getRotatedPosition = (basePosition: any, rotationDeg: number) => {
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
    const snapInterval = snapThreshold
    const normalizedRotation = ((currentRotation % 360) + 360) % 360
    const nearestSnap = Math.round(normalizedRotation / snapInterval) * snapInterval
    return nearestSnap
  }

  // Gaming animation effects based on type and intensity
  const getAnimationEffects = (intensity: number) => {
    const clampedIntensity = Math.max(0, Math.min(1, intensity))
    
    switch (animationType) {
      case "matrix_tunnel":
        return {
          scale: 1 + clampedIntensity * 0.3,
          brightness: 1 + clampedIntensity * 0.8,
          saturate: 1 + clampedIntensity * 0.5,
          glowIntensity: clampedIntensity * 0.7,
          trailEffect: clampedIntensity > 0.2,
          particleCount: Math.floor(clampedIntensity * 8)
        }
      
      case "umd_spinner":
        return {
          scale: 1 + Math.sin(intensity * Math.PI * 4) * 0.15,
          brightness: 1 + clampedIntensity * 0.4,
          hueRotate: clampedIntensity * 180,
          glowIntensity: clampedIntensity * 0.9,
          pulseRate: 2 + clampedIntensity * 3,
          ringEffect: clampedIntensity > 0.1
        }
      
      case "xbox_rings":
        return {
          scale: 1 + clampedIntensity * 0.4,
          brightness: 1 + clampedIntensity * 1.2,
          contrast: 1 + clampedIntensity * 0.3,
          glowIntensity: clampedIntensity * 1.1,
          ringLayers: Math.min(4, Math.floor(clampedIntensity * 4) + 1),
          energyWave: clampedIntensity > 0.3
        }
      
      case "plasma_storm":
        return {
          scale: 1 + Math.sin(intensity * Math.PI * 6) * 0.2,
          brightness: 1 + clampedIntensity * 0.6,
          saturate: 1 + clampedIntensity * 0.8,
          hueRotate: (intensity * 360) % 360,
          glowIntensity: clampedIntensity * 0.8,
          stormEffect: clampedIntensity > 0.2,
          electricArcs: Math.floor(clampedIntensity * 6)
        }
      
      case "digital_clock":
        return {
          scale: 1,
          brightness: 1 + clampedIntensity * 0.3,
          contrast: 1 + clampedIntensity * 0.2,
          glowIntensity: clampedIntensity * 0.4,
          digitalGlitch: clampedIntensity > 0.1,
          scanlines: true,
          pixelation: clampedIntensity * 0.1
        }
      
      default:
        return { scale: 1, brightness: 1, glowIntensity: 0 }
    }
  }

  // Animation loop for intensity decay and snap-to-position
  const updateAnimation = () => {
    const now = Date.now()
    const deltaTime = now - lastUpdateTime.current
    
    // Decay velocity and intensity
    velocityRef.current *= 0.92
    const newIntensity = Math.abs(velocityRef.current) / 50 // Adjust max intensity
    setIntensity(newIntensity)
    
    // Snap to position when velocity is low
    if (Math.abs(velocityRef.current) < 0.1) {
      const targetRotation = getSnapRotation(rotationRef.current)
      const rotationDiff = targetRotation - rotationRef.current
      
      // Handle wrap-around
      let adjustedDiff = rotationDiff
      if (Math.abs(rotationDiff) > 180) {
        adjustedDiff = rotationDiff > 0 ? rotationDiff - 360 : rotationDiff + 360
      }
      
      // Smooth snap
      if (Math.abs(adjustedDiff) > 1) {
        rotationRef.current += adjustedDiff * 0.15
        setRotation(rotationRef.current)
      } else {
        rotationRef.current = targetRotation
        setRotation(targetRotation)
      }
    }
    
    lastUpdateTime.current = now
    
    // Continue animation if there's movement or snapping
    if (Math.abs(velocityRef.current) > 0.01 || newIntensity > 0.01) {
      animationFrameRef.current = requestAnimationFrame(updateAnimation)
    }
  }

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      // Prevent default scroll behavior
      event.preventDefault()
      
      // Calculate velocity from wheel delta
      const wheelDelta = event.deltaY
      velocityRef.current = wheelDelta * sensitivity * 0.1
      
      // Update rotation
      rotationRef.current += velocityRef.current
      setRotation(rotationRef.current)
      
      // Start animation loop if not already running
      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(updateAnimation)
      }
    }

    // Add wheel listener to document to capture all scroll attempts
    document.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      document.removeEventListener('wheel', handleWheel)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [sensitivity, snapThreshold])

  return {
    rotation,
    intensity,
    animationType,
    getRotatedPosition,
    getAnimationEffects
  }
}
