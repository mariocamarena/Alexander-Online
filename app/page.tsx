"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Types
import type { PreviewAnimationType, CanvasTranslate } from "../lib/types"

// Hooks
import { useSimplePathMovement } from "@/hooks/useSimplePathMovement"
import { useMobileDetection } from "../hooks/useMobileDetection"
import { useCanvasScaling } from "../hooks/useCanvasScaling"
import { useAutoHidePreview } from "../hooks/useAutoHidePreview"

// Configuration
import { BASE_CANVAS } from "../lib/config/layout"
import { thumbnails } from "../lib/config/navigation"

// Navigation utilities
import { getNavItems } from "../lib/navigation/navItems"
import { getCentralOrb } from "../lib/navigation/centralOrb"
import { getActivePreview, getHoveredPreview } from "../lib/navigation/helpers"

// Components
import { LoadingScreen } from "./components/LoadingScreen"
import { OrbitalSystem } from "./components/OrbitalSystem"
import { DebugControls } from "./components/DebugControls"
import { PreviewSystem } from "./components/PreviewSystem"
import { ExpandedSectionView } from "../components/ExpandedSectionView"
import { BackgroundLayer } from "../components/BackgroundLayer"
import { TopBar } from "../components/TopBar"
import { BottomBar } from "../components/BottomBar"
import { CornerText } from "../components/CornerText"
import { TransitionLogo } from "../components/TransitionLogo"

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Loading and transition states
  const [isLoading, setIsLoading] = useState(true)
  const [isLogoTransitioning, setIsLogoTransitioning] = useState(false)
  
  // Orb interaction states
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  
  // Visual style controls
  const [previewAnimation, setPreviewAnimation] = useState<PreviewAnimationType>("ps2")
  const [orbitAnimationType, setOrbitAnimationType] = useState("matrix_tunnel")
  const [isDarkCircles, setIsDarkCircles] = useState(true)
  const [showOrbitalBoundary, setShowOrbitalBoundary] = useState(true)
  
  // Orbital boundary controls for debugging
  const [orbitalControls, setOrbitalControls] = useState({
    centerX: 23,
    centerY: 55,  
    radius: 22,
    strokeWidth: 2
  })
  
  // Light vs dark theme styles for the backdrop circles
  const circleStyles = {
    dark: {
      gradient: 'radial-gradient(circle, rgba(163,186,204,1) 0%, rgba(163,186,204,0.85) 60%, rgba(163,186,204,0.6) 100%)',
      mainShadow: '0 0 30px rgba(163,186,204,0.7), inset 0 0 20px rgba(255,255,255,0.12)',
      satelliteShadow: '0 0 20px rgba(163,186,204,0.7), inset 0 0 15px rgba(255,255,255,0.12)',
      border: '1px solid rgba(163,186,204,0.5)',
      baseLayer: 'radial-gradient(circle at 50% 50%, rgba(163,186,204,0.6) 0%, rgba(163,186,204,0.35) 40%, rgba(163,186,204,0.15) 60%)'
    },
    light: {
      gradient: 'radial-gradient(circle, rgba(163,186,204,0.9) 0%, rgba(163,186,204,0.6) 60%, rgba(163,186,204,0.2) 100%)',
      mainShadow: '0 0 30px rgba(163,186,204,0.4), inset 0 0 20px rgba(255,255,255,0.08)',
      satelliteShadow: '0 0 20px rgba(163,186,204,0.4), inset 0 0 15px rgba(255,255,255,0.08)',
      border: '1px solid rgba(163,186,204,0.3)',
      baseLayer: 'radial-gradient(circle at 50% 50%, rgba(163,186,204,0.3) 0%, rgba(163,186,204,0.1) 40%, transparent 60%)'
    }
  }
  
  const currentStyle = isDarkCircles ? circleStyles.dark : circleStyles.light
  
  // Calculate how big the orbital boundary circle needs to be to contain all orbs
  const getOrbitalBoundary = () => {
    const centralX = parseFloat(centralOrb.position.left) || 50
    const centralY = parseFloat(centralOrb.position.top) || 50
    
    // Find the satellite orb that's furthest from center
    let maxDistance = 0
    navItems.forEach(item => {
      const orbX = parseFloat(item.position.left) || 0
      const orbY = parseFloat(item.position.top) || 0
      const distance = Math.sqrt(Math.pow(orbX - centralX, 2) + Math.pow(orbY - centralY, 2))
      maxDistance = Math.max(maxDistance, distance)
    })
    
    // Add some breathing room so orbs aren't right on the edge
    const padding = isMobile ? 8 : 12
    const radius = Math.max(maxDistance + padding, 20)
    
    return {
      centerX: `${centralX}%`,
      centerY: `${centralY}%`,
      radius: `${radius}%`
    }
  }
  
  // Smooth curve path for downward scrolling
  const perfectCurveDown = [
    "15.8%,90.1%",  // Start at bottom
    "14.0%,86.6%",  
    "11.7%,81.8%",  
    "8.7%,74.4%",   // Swing left
    "6.5%,68.5%",   
    "4.8%,61.7%",   
    "3.3%,48.5%",   // Deepest point
    "3.8%,42.3%",   
    "5.6%,32.9%",   // Start coming back
    "8.4%,25.8%",   
    "16.1%,18.2%",  
    "28.0%,18.0%"   // End at top
  ]

  // Smooth curve path for upward scrolling  
  const perfectCurveUp = [
    "28.0%,18.0%",  // Start at top
    "25.0%,22.0%",  
    "20.0%,28.0%",  
    "15.0%,35.0%",  // Swing left
    "10.0%,43.0%",  
    "6.0%,52.0%",   
    "3.5%,62.0%",   // Deepest point
    "4.0%,70.0%",   
    "6.0%,76.0%",   // Start coming back
    "9.0%,82.0%",   
    "13.0%,87.0%",  
    "15.8%,90.1%"   // End at bottom
  ]

  // Animation timing for the curves
  const curveSpeed = 0.6 // How long transitions take
  const curveEasing = [0.25, 0.46, 0.45, 0.94] as const // Smooth acceleration curve

  // Set up responsive behavior and positioning
  const isMobile = useMobileDetection()
  const { canvasScale, canvasTranslate } = useCanvasScaling(isMobile)
  const timeoutRef = useAutoHidePreview(hovered, setHovered)
  
  // Create the orbs with proper mobile/desktop positioning
  const navItems = getNavItems(isMobile)
  const centralOrb = getCentralOrb(isMobile)

  // Use manual orbital boundary controls
  const orbitalBoundary = {
    centerX: `${orbitalControls.centerX}%`,
    centerY: `${orbitalControls.centerY}%`, 
    radius: `${orbitalControls.radius}%`
  }

  // Set up the waypoints for orb movement
  const waypoints = navItems.map(item => item.position)
  
  // Hook that handles the scrolling orb movement logic
  const { 
    currentStep, 
    isTransitioning, 
    getOrbPosition, 
    advanceStep, 
    stepPatterns, 
    downStepPatterns, 
    upStepPatterns, 
    lastScrollDirection, 
    speedCapMs 
  } = useSimplePathMovement(waypoints)
  
  // Automatically highlight whichever orb ends up in the main position
  useEffect(() => {
    if (isTransitioning) {
      // Wait until partway through animation to highlight the orb
      const activationTimer = setTimeout(() => {
        // Figure out which pattern we're using based on scroll direction
        const currentPatterns = lastScrollDirection === 1 ? downStepPatterns : upStepPatterns
        const currentPattern = currentPatterns[currentStep]
        const orbInPosition3Index = currentPattern.indexOf(2) // Position 3 is the hero spot
        
        if (orbInPosition3Index !== -1 && navItems[orbInPosition3Index]) {
          const heroOrb = navItems[orbInPosition3Index]
          setHovered(heroOrb.id) // Make this orb glow
        }
      }, 240) // Activate partway through the 600ms transition
      
      return () => clearTimeout(activationTimer)
    }
  }, [currentStep, isTransitioning, downStepPatterns, upStepPatterns, lastScrollDirection, navItems])

  
  // Figure out which orb is currently in the hero position
  const getMainOrbId = () => {
    const currentPatterns = lastScrollDirection === 1 ? downStepPatterns : upStepPatterns
    const currentPattern = currentPatterns[currentStep]
    const mainOrbIndex = currentPattern.indexOf(2) // Look for orb at position 3 (index 2)
    return mainOrbIndex !== -1 && navItems[mainOrbIndex] ? navItems[mainOrbIndex].id : null
  }

  const mainOrbId = getMainOrbId()
  const activeItem = selected || hovered
  const activePreview = getActivePreview(activeItem, navItems, centralOrb)
  const hoveredPreview = getHoveredPreview(hovered, navItems, centralOrb)

  // Orb interaction handlers
  const handleOrbClick = (id: string) => {
    if (selected === id) {
      // Clicking same orb deselects it
      setSelected(null)
      setExpanded(null)
      setHovered(null)
      return
    }
    
    // Select and expand new orb
    setSelected(id)
    setExpanded(id)
    setHovered(null)
  }

  const closeExpanded = () => {
    setExpanded(null)
    setSelected(null)
    setHovered(null)
  }

  const handleExpandSection = (id: string) => {
    setExpanded(id)
    setSelected(id)
    setHovered(null)
  }

  // Loading handlers
  const handleLoadingComplete = () => setIsLoading(false)
  const handleTransitionStart = () => setIsLogoTransitioning(true)
  
  // Preview handlers
  const handleClosePreview = () => setHovered(null)
  const resetSelection = () => {
    setSelected(null)
    setHovered(null)
  }



  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen 
            onComplete={handleLoadingComplete} 
            onTransitionStart={handleTransitionStart}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full overflow-hidden"
          >
      {/* Background Layer */}
      <BackgroundLayer />
      
      {/* Top Bar */}
      <TopBar isMobile={isMobile} />
      


      {/* Bottom Bar */}
      <BottomBar />

      {/* Corner Text */}
      <CornerText />

      {/* Main logo */}
      <TransitionLogo isLoading={false} isTransitioning={isLogoTransitioning} />

      {/* Desktop layout scaled down to fit mobile screens */}
      <div
        className="absolute left-0 top-0 z-5"
        style={isMobile ? {
          width: `${BASE_CANVAS.width}px`,
          height: `${BASE_CANVAS.height}px`,
          transform: `translate(${canvasTranslate.x}px, ${canvasTranslate.y}px) scale(${canvasScale})`,
          transformOrigin: 'top left'
        } : {
          width: '100%',
          height: '100%'
        }}
      >
        <div ref={containerRef} className="relative w-full h-full">
          <OrbitalSystem
            expanded={expanded}
            showOrbitalBoundary={showOrbitalBoundary}
            isMobile={isMobile}
            navItems={navItems}
            centralOrb={centralOrb}
            hovered={hovered}
            selected={selected}
            setHovered={setHovered}
            handleOrbClick={handleOrbClick}
            isTransitioning={isTransitioning}
            currentStep={currentStep}
            lastScrollDirection={lastScrollDirection}
            downStepPatterns={downStepPatterns}
            upStepPatterns={upStepPatterns}
            getOrbPosition={getOrbPosition}
            waypoints={waypoints}
            isDarkCircles={isDarkCircles}
            currentStyle={currentStyle}
            orbitalBoundary={orbitalBoundary}
            orbitalControls={orbitalControls}
            perfectCurveDown={perfectCurveDown}
            perfectCurveUp={perfectCurveUp}
            curveSpeed={curveSpeed}
            curveEasing={curveEasing}
          />
        </div>
      </div>

      {/* Expanded Section View */}
      <ExpandedSectionView
        expanded={expanded}
        previewAnimation={previewAnimation}
        closeExpanded={closeExpanded}
        handleOrbClick={handleOrbClick}
      />

      {/* Preview System */}
      <PreviewSystem
        hovered={hovered}
        expanded={expanded}
        selected={selected}
        isMobile={isMobile}
        previewAnimation={previewAnimation}
        hoveredPreview={hoveredPreview}
        navItems={navItems}
        centralOrb={centralOrb}
        thumbnails={thumbnails}
        onClosePreview={handleClosePreview}
        onExpandSection={handleExpandSection}
      />



      {/* Debug Controls */}
      <DebugControls
        expanded={expanded}
        isDarkCircles={isDarkCircles}
        showOrbitalBoundary={showOrbitalBoundary}
        orbitalControls={orbitalControls}
        setIsDarkCircles={setIsDarkCircles}
        setShowOrbitalBoundary={setShowOrbitalBoundary}
        setOrbitalControls={setOrbitalControls}
      />

      {/* Hidden div that enables mouse wheel scrolling */}
      <div style={{ height: '200vh', width: '1px', position: 'absolute', top: 0, left: 0, opacity: 0, pointerEvents: 'none' }} />

          </motion.div>
        )}
      </AnimatePresence>



    </>
  )
}