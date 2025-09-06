"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { OrbSvg } from "./svg/orb"
import { AboutIcon, ResumeIcon, PortfolioIcon, ContactIcon, LogoIcon } from "./svg/navigation-icons"
import { OrbitAnimationType } from "@/hooks/useScrollOrbitRotation"

type ScrollOrbProps = {
  name: string
  iconType: "about" | "resume" | "portfolio" | "contact" | "logo"
  iconSize: number
  position: {
    left: string
    top: string
    width: string
    height: string
  }
  animationClasses: string
  isSelected: boolean
  isHovered: boolean
  hoverMovement?: { x: number; y: number; rotate: number; scale?: number }
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClick: () => void
  
  //scroll animation props
  rotatedPosition?: {
    left: string
    top: string
    width: string
    height: string
  }
  animationVariant?: any
  animationType?: OrbitAnimationType
  intensity?: number
}

// Icon component mapper
function getIconComponent(type: string, size: number) {
  const iconProps = { size, className: "drop-shadow-lg" }
  
  switch (type) {
    case "about":
      return <AboutIcon {...iconProps} />
    case "resume":
      return <ResumeIcon {...iconProps} />
    case "portfolio":
      return <PortfolioIcon {...iconProps} />
    case "contact":
      return <ContactIcon {...iconProps} />
    case "logo":
      return <LogoIcon {...iconProps} />
    default:
      return <LogoIcon {...iconProps} />
  }
}

export function ScrollOrb({
  name,
  iconType,
  iconSize,
  position,
  animationClasses,
  isSelected,
  isHovered,
  hoverMovement = { x: -8, y: -8, rotate: -15, scale: 1 },
  onMouseEnter,
  onMouseLeave,
  onClick,
  rotatedPosition,
  animationVariant = {},
  animationType = "matrix_tunnel",
  intensity = 0,
}: ScrollOrbProps) {
  const finalPosition = rotatedPosition || position
  
  // Gaming-style animation configurations
  const getGamingAnimationConfig = () => {
    switch (animationType) {
      case "matrix_tunnel":
        return { 
          duration: 0.3 + intensity * 0.4, 
          ease: [0.25, 0.8, 0.25, 1] as const,
          type: "spring" as const,
          stiffness: 300 + intensity * 200
        }
      
      case "loading_spinner":
        return { 
          duration: 0.2 + intensity * 0.3, 
          ease: [0.4, 0, 0.2, 1] as const,
          type: "spring" as const,
          stiffness: 400 + intensity * 300
        }
      
      case "xbox_rings":
        return { 
          duration: 0.4 + intensity * 0.5, 
          ease: [0.175, 0.885, 0.32, 1.275] as const,
          type: "spring" as const,
          stiffness: 250 + intensity * 150
        }
      
      case "plasma_storm":
        return { 
          duration: 0.15 + intensity * 0.2, 
          ease: [0.68, -0.55, 0.265, 1.55] as const,
          type: "spring" as const,
          stiffness: 500 + intensity * 400
        }
      
      case "digital_clock":
        return { 
          duration: 0.1, 
          ease: "linear" as const,
          type: "tween" as const
        }
      
      default:
        return { duration: 0.3, ease: [0.23, 1, 0.32, 1] as const }
    }
  }

  // Generate special effects based on animation type and intensity
  const renderSpecialEffects = () => {
    if (intensity < 0.1) return null

    switch (animationType) {
      case "matrix_tunnel":
        return (
          <>
            {/* Digital trail effect */}
            {animationVariant.trailEffect && (
              <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                {Array.from({ length: animationVariant.particleCount || 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-green-400 rounded-full"
                    initial={{ 
                      x: "50%", 
                      y: "50%", 
                      opacity: 0, 
                      scale: 0 
                    }}
                    animate={{
                      x: `${50 + (Math.random() - 0.5) * 200}%`,
                      y: `${50 + (Math.random() - 0.5) * 200}%`,
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0]
                    }}
                    transition={{
                      duration: 1 + Math.random(),
                      repeat: Infinity,
                      delay: i * 0.1
                    }}
                    style={{
                      filter: `drop-shadow(0 0 4px #00ff41)`
                    }}
                  />
                ))}
              </div>
            )}
          </>
        )

      case "loading_spinner":
        return (
          <>
            {/* Ring effect */}
            {animationVariant.ringEffect && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-orange-400 pointer-events-none"
                animate={{
                  rotate: 360,
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 0.4, 0.8]
                }}
                transition={{
                  duration: animationVariant.pulseRate || 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  filter: `drop-shadow(0 0 6px #ff6b35)`
                }}
              />
            )}
          </>
        )

      case "xbox_rings":
        return (
          <>
            {/* Multiple energy rings */}
            {animationVariant.energyWave && Array.from({ length: animationVariant.ringLayers || 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border border-green-400 pointer-events-none"
                animate={{
                  scale: [0.8, 1.4],
                  opacity: [0.6, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeOut"
                }}
                style={{
                  borderWidth: `${2 - i * 0.5}px`,
                  filter: `drop-shadow(0 0 8px #9acd32)`
                }}
              />
            ))}
          </>
        )

      case "plasma_storm":
        return (
          <>
            {/* Electric arcs */}
            {animationVariant.stormEffect && Array.from({ length: animationVariant.electricArcs || 4 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: `conic-gradient(from ${i * 90}deg, transparent 0deg, #ff1493 ${5 + intensity * 10}deg, transparent ${15 + intensity * 20}deg)`,
                  filter: `blur(${1 - intensity * 0.5}px) drop-shadow(0 0 6px #ff1493)`
                }}
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: 0.5 + i * 0.2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </>
        )

      case "digital_clock":
        return (
          <>
            {/* Scanlines */}
            {animationVariant.scanlines && (
              <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                <motion.div
                  className="absolute w-full h-0.5 bg-blue-400 opacity-60"
                  animate={{
                    y: ["-200%", "300%"]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    filter: `drop-shadow(0 0 4px #00bfff)`
                  }}
                />
              </div>
            )}
          </>
        )

      default:
        return null
    }
  }

  return (
    <motion.div
      className={cn(
        "absolute z-20 cursor-pointer group",
        animationClasses
      )}
      style={{ 
        ...finalPosition, 
        transform: "translate(-50%, -50%)" 
      }}
      animate={{ 
        left: finalPosition.left, 
        top: finalPosition.top 
      }}
      transition={getGamingAnimationConfig()}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      aria-label={name}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 1, 
          scale: animationVariant.scale || 1,
          filter: `
            brightness(${animationVariant.brightness || 1}) 
            saturate(${animationVariant.saturate || 1}) 
            contrast(${animationVariant.contrast || 1})
            hue-rotate(${animationVariant.hueRotate || 0}deg)
          `
        }}
        whileHover={{
          rotate: hoverMovement.rotate,
          x: hoverMovement.x,
          y: hoverMovement.y,
          scale: (hoverMovement.scale || 1) * (animationVariant.scale || 1),
          transition: getGamingAnimationConfig()
        }}
        transition={getGamingAnimationConfig()}
        className={cn(
          "relative w-full h-full",
          isSelected
            ? "ring-4 ring-brand-sky-light ring-offset-4 ring-offset-transparent rounded-full"
            : "",
        )}
      >
        {/* Special effects layer */}
        {renderSpecialEffects()}

        {/* Satellite Orb with enhanced glow */}
        <motion.div
          animate={{
            filter: `drop-shadow(0 0 ${8 + (animationVariant.glowIntensity || 0) * 16}px rgba(241, 247, 255, ${0.3 + (animationVariant.glowIntensity || 0) * 0.5}))`
          }}
          transition={getGamingAnimationConfig()}
        >
          <OrbSvg 
            size={Math.min(parseInt(finalPosition.width) * 4, parseInt(finalPosition.height) * 4)} 
            className="absolute inset-0 w-full h-full animate-pulse-glow"
          />
        </motion.div>
        
        {/* Icon with enhanced gaming effects */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-400 ease-out z-20 ${
          isHovered 
            ? 'scale-125 brightness-125' 
            : 'group-hover:scale-125 group-hover:brightness-125'
        }`}>
          <motion.div 
            className="animate-float-glow-sync"
            animate={{
              filter: animationVariant.digitalGlitch 
                ? `blur(${intensity * 0.5}px) contrast(${1 + intensity * 0.3})`
                : "none"
            }}
          >
            {getIconComponent(iconType, iconSize)}
          </motion.div>
        </div>
        
        {/* Enhanced ripple effect */}
        <motion.div 
          className={`absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 transition-all duration-700 ease-out z-10 pointer-events-none ${
            isHovered 
              ? 'scale-125 opacity-100 border-brand-periwinkle/10'
              : 'scale-100 opacity-0 group-hover:scale-125 group-hover:opacity-100 group-hover:border-brand-periwinkle/10'
          }`}
          animate={{
            borderColor: intensity > 0.3 
              ? `rgba(147, 197, 253, ${0.1 + intensity * 0.4})` 
              : undefined
          }}
        />
      </motion.div>
    </motion.div>
  )
}
