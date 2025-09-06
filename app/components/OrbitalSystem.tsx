"use client"

import { motion } from "framer-motion"
import { OrbSvg } from "./svg/orb"
import { Orb } from "./orb"
import { getCentralOrbMovement, getCentralOrbAnimation, getMovementPattern } from "../../lib/animations/movementPatterns"
import { generateCircularArcKeyframes } from "../../lib/utils/circularArc"
import { MOBILE_ORB_SCALE } from "../../lib/config/layout"
import { useDesktopScaling, getScaledBackdropSizes } from "../../hooks/useDesktopScaling"

interface OrbitalSystemProps {
  // Display state
  expanded: string | null
  showOrbitalBoundary: boolean
  isMobile: boolean
  
  // Orb data
  navItems: any[]
  centralOrb: any
  
  // Interaction state
  hovered: string | null
  selected: string | null
  setHovered: (id: string | null) => void
  handleOrbClick: (id: string) => void
  
  // Animation state
  isTransitioning: boolean
  currentStep: number
  lastScrollDirection: number
  downStepPatterns: number[][]
  upStepPatterns: number[][]
  getOrbPosition: (index: number) => any
  waypoints: any[]
  
  // Styling
  isDarkCircles: boolean
  currentStyle: any
  orbitalBoundary: { centerX: string; centerY: string; radius: string }
  orbitalControls: { strokeWidth: number }
  
  // Curve data
  perfectCurveDown: string[]
  perfectCurveUp: string[]
  curveSpeed: number
  curveEasing: readonly [number, number, number, number]
}

export function OrbitalSystem({
  expanded,
  showOrbitalBoundary,
  isMobile,
  navItems,
  centralOrb,
  hovered,
  selected,
  setHovered,
  handleOrbClick,
  isTransitioning,
  currentStep,
  lastScrollDirection,
  downStepPatterns,
  upStepPatterns,
  getOrbPosition,
  waypoints,
  isDarkCircles,
  currentStyle,
  orbitalBoundary,
  orbitalControls,
  perfectCurveDown,
  perfectCurveUp,
  curveSpeed,
  curveEasing
}: OrbitalSystemProps) {
  // Responsive scaling for desktop monitors with safety fallback
  const { backdropScale, isDesktop } = useDesktopScaling()
  const scaledSizes = getScaledBackdropSizes(backdropScale, isDesktop, isMobile)
  
  // Safety fallback: if scaling system fails, use original desktop sizes
  const safeScaledSizes = {
    centralBackdrop: scaledSizes.centralBackdrop || { width: isMobile ? '75px' : '500px', height: isMobile ? '75px' : '500px' },
    mainSatelliteBackdrop: scaledSizes.mainSatelliteBackdrop || { width: isMobile ? '75px' : '230px', height: isMobile ? '75px' : '230px' },
    regularSatelliteBackdrop: scaledSizes.regularSatelliteBackdrop || { width: isMobile ? '75px' : '190px', height: isMobile ? '75px' : '190px' }
  }

  // Determine which orb is currently in the main/hero position
  const getMainOrbId = () => {
    const currentPatterns = lastScrollDirection === 1 ? downStepPatterns : upStepPatterns
    const currentPattern = currentPatterns[currentStep]
    const mainOrbIndex = currentPattern.indexOf(2) // Find orb at waypoint 2 (Position #3)
    return mainOrbIndex !== -1 && navItems[mainOrbIndex] ? navItems[mainOrbIndex].id : null
  }

  const mainOrbId = getMainOrbId()

  return (
    <div className="relative w-full h-full">
      {/* Blended backdrop layer for connected appearance */}
      {!expanded && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ 
            zIndex: -2,
            mixBlendMode: 'multiply',
            opacity: 0.8
          }}
        >
          {/* Base layer for all backdrops to blend with */}
          <div 
            className="absolute inset-0"
            style={{
              background: currentStyle.baseLayer,
              filter: 'blur(20px)',
              transition: 'background 0.3s ease'
            }}
          />
        </div>
      )}

      {/* Orbital Boundary Circle */}
      {!expanded && showOrbitalBoundary && (
        <svg 
          className="absolute inset-0 pointer-events-none"
          style={{ 
            zIndex: -1,
            width: '100%',
            height: '100%'
          }}
        >
          <defs>
            {/* Enhanced orbital glow filter to match backdrop styling */}
            <filter id="orbitalGlow" x="-50%" y="-50%" width="200%" height="200%">
              {/* Outer glow matching backdrop external shadow */}
              <feGaussianBlur stdDeviation="15" result="outerGlow"/>
              <feFlood floodColor={isDarkCircles ? "rgba(163,186,204,0.7)" : "rgba(163,186,204,0.4)"} result="glowColor"/>
              <feComposite in="glowColor" in2="outerGlow" operator="in" result="coloredGlow"/>
              
              {/* Inner highlight matching backdrop inset lighting */}
              <feGaussianBlur stdDeviation="10" in="SourceGraphic" result="innerGlow"/>
              <feFlood floodColor={isDarkCircles ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)"} result="innerColor"/>
              <feComposite in="innerColor" in2="innerGlow" operator="in" result="innerHighlight"/>
              
              {/* Combine all effects */}
              <feMerge>
                <feMergeNode in="coloredGlow"/>
                <feMergeNode in="innerHighlight"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Orbital boundary circle with enhanced styling */}
          <circle
            cx={orbitalBoundary.centerX}
            cy={orbitalBoundary.centerY}
            r={orbitalBoundary.radius}
            fill="none"
            stroke={isDarkCircles ? "rgba(163,186,204,0.5)" : "rgba(163,186,204,0.3)"}
            strokeWidth={orbitalControls.strokeWidth}
            style={{
              filter: `url(#orbitalGlow) blur(1px)`,
              transition: 'stroke 0.3s ease, filter 0.3s ease',
              mixBlendMode: 'normal'
            }}
          />
        </svg>
      )}

      {/* Central Orb */}
      {!expanded && (
        <div
          className="absolute z-10 cursor-pointer group"
          style={{
            left: centralOrb.position.left,
            top: centralOrb.position.top,
            width: centralOrb.position.width,
            height: centralOrb.position.height,
            transform: "translate(-50%, -50%)",
          }}
          onMouseEnter={(e) => {
            e.stopPropagation()
            setHovered(centralOrb.id)
          }}
          onMouseLeave={(e) => {
            e.stopPropagation()
            // Keep hovered state persistent
          }}
          onClick={(e) => {
            e.stopPropagation()
            e.preventDefault()
            handleOrbClick(centralOrb.id)
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{
              ...getCentralOrbMovement(),
              transition: getCentralOrbAnimation()
            }}
            transition={{ duration: 0.5 }}
            className={`relative w-full h-full ${
              selected === centralOrb.id
                ? "ring-4 ring-brand-sky-light ring-offset-4 ring-offset-transparent rounded-full"
                : ""
            }`}
          >
            {/* Circular backdrop behind main orb */}
            <div 
              className="absolute rounded-full"
              style={{
                background: currentStyle.gradient,
                width: safeScaledSizes.centralBackdrop.width,
                height: safeScaledSizes.centralBackdrop.height,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: -1,
                pointerEvents: 'none',
                boxShadow: currentStyle.mainShadow,
                border: currentStyle.border,
                backdropFilter: 'blur(2px)',
                mixBlendMode: 'normal',
                filter: 'blur(1px)',
                transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease, width 0.3s ease, height 0.3s ease'
              }}
            />

            {/* Central Orb - Simplified Ultimate Orb Style */}
            <OrbSvg 
              size={200} 
              className={`absolute inset-0 w-full h-full ${isMobile ? '' : 'animate-pulse-glow animate-float'}`}
            />
            
            {/* Logo with Simplified Ultimate Orb hover effects */}
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-400 ease-out z-20 ${
              hovered === centralOrb.id 
                ? 'scale-125 brightness-125' 
                : 'group-hover:scale-125 group-hover:brightness-125'
            }`}>
              <img 
                src="/AlexanderLogo-01.svg" 
                alt="Alexander Logo" 
                className={`${isMobile ? '' : 'animate-float-glow-sync'} object-contain drop-shadow-lg`}
                style={{ width: isMobile ? `${180 * MOBILE_ORB_SCALE}px` : '180px', height: isMobile ? `${180 * MOBILE_ORB_SCALE}px` : '180px' }}
              />
            </div>
            
            {/* Single Ripple Effect - persistent when hovered, temporary on hover */}
            <div className={`absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 transition-all duration-700 ease-out z-10 pointer-events-none ${
              hovered === centralOrb.id 
                ? 'scale-125 opacity-100 border-brand-periwinkle/10'
                : 'scale-100 opacity-0 group-hover:scale-125 group-hover:opacity-100 group-hover:border-brand-periwinkle/10'
            }`}></div>
          </motion.div>
        </div>
      )}

      {/* Satellite Orbs - Simple path movement */}
      {!expanded && navItems.map((item, index) => {
        // Get position based on simple path system
        const orbPosition = getOrbPosition(index)
        
        // Detect if this is a position 4 ↔ position 1 transition that needs curving
        const getCurvedPathInfo = () => {
          if (!isTransitioning) return { usesCurved: false, prevPosition: null }
          
          // Use current step patterns based on scroll direction
          const currentPatterns = lastScrollDirection === 1 ? downStepPatterns : upStepPatterns
          
          // Get previous position to detect transition type
          const prevStep = currentStep === 0 ? currentPatterns.length - 1 : currentStep - 1
          
          const currentPos = currentPatterns[currentStep][index]
          const prevPos = currentPatterns[prevStep][index]
          
          // Get previous waypoint position
          const prevPosition = waypoints[prevPos]
          
          // Check if transitioning between position 4 (index 3) and position 1 (index 0)
          const usesCurved = (currentPos === 0 && prevPos === 3) || (currentPos === 3 && prevPos === 0)
          
          return { usesCurved, prevPosition }
        }
        
        const { usesCurved: usesCurvedTransition, prevPosition } = getCurvedPathInfo()
        
        // Generate arc keyframes if this is a curved transition
        const getAnimationKeyframes = () => {
          if (usesCurvedTransition && prevPosition) {
            // Choose the appropriate curve based on scroll direction
            const curvePoints = lastScrollDirection === -1 ? perfectCurveUp : perfectCurveDown
            
            const arcKeyframes = generateCircularArcKeyframes(
              prevPosition,
              orbPosition,
              centralOrb.position,
              0.4,
              true,
              curvePoints
            )
            
            return {
              left: arcKeyframes.map(pos => pos.left),
              top: arcKeyframes.map(pos => pos.top)
              // Let Framer Motion handle timing distribution naturally for smoothest motion
            }
          } else {
            return {
              left: orbPosition.left,
              top: orbPosition.top
            }
          }
        }

        return (
          <motion.div
            key={item.id}
            animate={getAnimationKeyframes()}
            transition={usesCurvedTransition ? { 
              duration: isTransitioning ? curveSpeed : 0, // 0.6s perfect duration
              ease: curveEasing, // Linear for consistent speed
              type: "tween"
            } : {
              duration: isTransitioning ? 0.6 : 0,
              ease: [0.25, 0.8, 0.25, 1]
            }}
            className="absolute z-30 cursor-pointer"
            style={{
              width: orbPosition.width,
              height: orbPosition.height,
              transform: "translate(-50%, -50%)",
              // Performance optimizations for smoother animation
              willChange: isTransitioning ? 'transform' : 'auto',
              backfaceVisibility: 'hidden',
              perspective: 1000,
              // Ensure smooth landing without bounce
              transformStyle: 'preserve-3d',
              isolation: 'isolate'
            }}
            onMouseEnter={(e) => {
              e.stopPropagation()
              setHovered(item.id)
            }}
            onMouseLeave={(e) => {
              e.stopPropagation()
              // Keep hovered state persistent
            }}
            onClick={(e) => {
              e.stopPropagation()
              e.preventDefault()
              handleOrbClick(item.id)
            }}
          >
            {/* Circular backdrop behind orb */}
            <div 
              className="absolute rounded-full"
              style={{
                background: currentStyle.gradient,
                width: item.id === mainOrbId ? safeScaledSizes.mainSatelliteBackdrop.width : safeScaledSizes.regularSatelliteBackdrop.width,
                height: item.id === mainOrbId ? safeScaledSizes.mainSatelliteBackdrop.height : safeScaledSizes.regularSatelliteBackdrop.height,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: -1,
                pointerEvents: 'none',
                boxShadow: currentStyle.satelliteShadow,
                border: currentStyle.border,
                backdropFilter: 'blur(2px)',
                mixBlendMode: 'normal',
                filter: 'blur(1px)',
                transition: 'width 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease'
              }}
            />

            <div style={{ pointerEvents: 'none' }}>
              <Orb
                name={item.name}
                iconType={item.iconType}
                iconSize={item.iconSize}
                position={{ left: "50%", top: "50%", width: "100%", height: "100%" }}
                animationClasses={isMobile ? "" : item.animationClasses}
                isSelected={selected === item.id}
                isHovered={hovered === item.id}
                hoverMovement={getMovementPattern(item.id)}
                onMouseEnter={() => {}} // Handled by wrapper
                onMouseLeave={() => {}} // Handled by wrapper
                onClick={() => {}} // Handled by wrapper
              />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}


