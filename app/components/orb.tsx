"use client"


import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

import { OrbSvg } from "./svg/orb"
import { AboutIcon, ResumeIcon, PortfolioIcon, ContactIcon, LogoIcon } from "./svg/navigation-icons"

type OrbProps = {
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

export function Orb({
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
}: OrbProps) {
  // Zen animation configuration - meditative, peaceful flow
  const getAnimationConfig = () => {
    return { duration: 2.0, ease: [0.23, 1, 0.32, 1] as const }
  }
  return (
    <div
      className={cn(
        "absolute z-20 cursor-pointer group",
        animationClasses
      )}
      style={{ ...position, transform: "translate(-50%, -50%)" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      aria-label={name}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{
          rotate: hoverMovement.rotate,
          x: hoverMovement.x,
          y: hoverMovement.y,
          scale: hoverMovement.scale || 1,
          transition: getAnimationConfig()
        }}
        transition={{ type: "spring", stiffness: 300 }}
        className={cn(
          "relative w-full h-full",
          isSelected
            ? "ring-4 ring-brand-sky-light ring-offset-4 ring-offset-transparent rounded-full"
            : "",
        )}
      >
        {/* Satellite Orb - Simplified Ultimate Orb Style */}
        <OrbSvg 
          size={Math.min(parseInt(position.width) * 4, parseInt(position.height) * 4)} 
          className="absolute inset-0 w-full h-full animate-pulse-glow"
        />
        
        {/* Icon with Simplified Ultimate Orb hover effects */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-400 ease-out z-20 ${
          isHovered 
            ? 'scale-125 brightness-125' 
            : 'group-hover:scale-125 group-hover:brightness-125'
        }`}>
          <div className="animate-float-glow-sync">
            {getIconComponent(iconType, iconSize)}
          </div>
        </div>
        
        {/* Single Ripple Effect - persistent when hovered, temporary on hover */}
        <div className={`absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 transition-all duration-700 ease-out z-10 pointer-events-none ${
          isHovered 
            ? 'scale-125 opacity-100 border-brand-periwinkle/10'
            : 'scale-100 opacity-0 group-hover:scale-125 group-hover:opacity-100 group-hover:border-brand-periwinkle/10'
        }`}></div>
      </motion.div>
    </div>
  )
}
