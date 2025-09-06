"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { OrbitAnimationType } from "@/hooks/useScrollOrbitRotation"

interface DebugAnimationButtonProps {
  currentAnimation: OrbitAnimationType
  onAnimationChange: (animation: OrbitAnimationType) => void
  className?: string
}

const ANIMATION_OPTIONS: { 
  type: OrbitAnimationType
  label: string
  icon: string
  color: string
  description: string
}[] = [
  {
    type: "matrix_tunnel",
    label: "Matrix Tunnel",
    icon: "⚡",
    color: "#00FF41",
    description: "PS2 Matrix-style digital tunneling"
  },
  {
    type: "loading_spinner",
    label: "UMD Spinner",
    icon: "💿",
    color: "#FF6B35",
    description: "PSP UMD loading disc effect"
  },
  {
    type: "xbox_rings",
    label: "Ring of Light",
    icon: "⭕",
    color: "#9ACD32",
    description: "Xbox 360 power ring glow"
  },
  {
    type: "plasma_storm",
    label: "Plasma Storm",
    icon: "🌀",
    color: "#FF1493",
    description: "PS2 plasma energy burst"
  },
  {
    type: "digital_clock",
    label: "Digital Clock",
    icon: "🔢",
    color: "#00BFFF",
    description: "Retro digital clock display"
  }
]

export function DebugAnimationButton({ 
  currentAnimation, 
  onAnimationChange, 
  className = "" 
}: DebugAnimationButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const currentOption = ANIMATION_OPTIONS.find(opt => opt.type === currentAnimation) || ANIMATION_OPTIONS[0]

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="absolute bottom-16 right-0 bg-black/90 backdrop-blur-md border border-gray-700 rounded-lg p-3 min-w-64"
            style={{
              boxShadow: `0 0 20px ${currentOption.color}40, inset 0 1px 0 rgba(255,255,255,0.1)`
            }}
          >
            <div className="text-xs font-mono text-gray-300 mb-2 tracking-wider">
              ORBIT ANIMATION DEBUG
            </div>
            
            <div className="space-y-2">
              {ANIMATION_OPTIONS.map((option) => (
                <motion.button
                  key={option.type}
                  onClick={() => {
                    onAnimationChange(option.type)
                    setIsOpen(false)
                  }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-3 p-2 rounded text-left transition-all duration-200 ${
                    currentAnimation === option.type
                      ? 'bg-white/10 border border-white/20 shadow-lg'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                  style={{
                    boxShadow: currentAnimation === option.type 
                      ? `0 0 8px ${option.color}60` 
                      : 'none'
                  }}
                >
                  <span 
                    className="text-lg filter drop-shadow-lg"
                    style={{ filter: `drop-shadow(0 0 4px ${option.color})` }}
                  >
                    {option.icon}
                  </span>
                  
                  <div className="flex-1 min-w-0">
                    <div 
                      className="font-medium text-sm leading-tight"
                      style={{ 
                        color: currentAnimation === option.type ? option.color : '#fff' 
                      }}
                    >
                      {option.label}
                    </div>
                    <div className="text-xs text-gray-400 leading-tight">
                      {option.description}
                    </div>
                  </div>
                  
                  {currentAnimation === option.type && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: option.color }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          rotate: isOpen ? 180 : 0,
          scale: isHovered ? 1.05 : 1
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="relative w-14 h-14 rounded-full bg-black/80 backdrop-blur-md border-2 border-gray-600 shadow-lg flex items-center justify-center group overflow-hidden"
        style={{
          boxShadow: `0 0 20px ${currentOption.color}50, inset 0 1px 0 rgba(255,255,255,0.1)`,
          borderColor: isHovered ? currentOption.color : '#4B5563'
        }}
      >
        {/* Animated background effect */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-20"
          animate={{
            scale: isHovered ? [1, 1.2, 1] : 1,
            opacity: isHovered ? [0.2, 0.4, 0.2] : 0.1
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ backgroundColor: currentOption.color }}
        />

        {/* Gaming-style scanlines */}
        <div className="absolute inset-0 rounded-full opacity-30 pointer-events-none">
          <div 
            className="w-full h-0.5 bg-white/20 absolute top-1/4"
            style={{ 
              backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
              animation: 'scan-line 3s linear infinite'
            }}
          />
        </div>

        {/* Main icon */}
        <motion.span 
          className="text-xl font-bold relative z-10"
          animate={{
            color: isHovered ? currentOption.color : '#fff',
            textShadow: isHovered ? `0 0 8px ${currentOption.color}` : '0 0 4px rgba(255,255,255,0.5)'
          }}
          transition={{ duration: 0.2 }}
        >
          {currentOption.icon}
        </motion.span>

        {/* Pulsing ring when active */}
        <AnimatePresence>
          {(isOpen || isHovered) && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.3, opacity: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 pointer-events-none"
              style={{ borderColor: currentOption.color }}
            />
          )}
        </AnimatePresence>
      </motion.button>

      {/* Add the scanline keyframe animation */}
      <style jsx>{`
        @keyframes scan-line {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  )
}
