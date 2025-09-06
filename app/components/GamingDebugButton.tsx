"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimationType } from "@/hooks/useSimpleScrollRotation"

interface GamingDebugButtonProps {
  currentAnimation: AnimationType
  onAnimationChange: (animation: AnimationType) => void
  intensity: number
  rotation: number
  className?: string
}

const ANIMATION_OPTIONS: { 
  type: AnimationType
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
    type: "umd_spinner",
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

export function GamingDebugButton({ 
  currentAnimation, 
  onAnimationChange, 
  intensity,
  rotation,
  className = "" 
}: GamingDebugButtonProps) {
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
            className="absolute bottom-20 right-0 bg-black/95 backdrop-blur-md border border-gray-700 rounded-lg p-4 min-w-80"
            style={{
              boxShadow: `0 0 20px ${currentOption.color}40, inset 0 1px 0 rgba(255,255,255,0.1)`
            }}
          >
            {/* Header */}
            <div className="text-xs font-mono text-gray-300 mb-3 tracking-wider border-b border-gray-700 pb-2">
              🎮 ORBS ANIMATION DEBUG
            </div>
            
            {/* Current stats */}
            <div className="mb-4 grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-gray-800/50 rounded p-2">
                <div className="text-gray-400">Rotation</div>
                <div className="text-white font-bold">{Math.round(rotation)}°</div>
              </div>
              <div className="bg-gray-800/50 rounded p-2">
                <div className="text-gray-400">Intensity</div>
                <div className="text-white font-bold">{(intensity * 100).toFixed(0)}%</div>
              </div>
            </div>
            
            {/* Animation options */}
            <div className="space-y-2">
              {ANIMATION_OPTIONS.map((option) => (
                <motion.button
                  key={option.type}
                  onClick={() => {
                    onAnimationChange(option.type)
                  }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-3 p-3 rounded text-left transition-all duration-200 ${
                    currentAnimation === option.type
                      ? 'bg-white/15 border border-white/25 shadow-lg'
                      : 'hover:bg-white/8 border border-transparent'
                  }`}
                  style={{
                    boxShadow: currentAnimation === option.type 
                      ? `0 0 12px ${option.color}60` 
                      : 'none'
                  }}
                >
                  <motion.span 
                    className="text-xl filter drop-shadow-lg"
                    animate={{
                      filter: currentAnimation === option.type 
                        ? `drop-shadow(0 0 6px ${option.color})` 
                        : `drop-shadow(0 0 2px ${option.color})`
                    }}
                  >
                    {option.icon}
                  </motion.span>
                  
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
            
            {/* Instructions */}
            <div className="mt-4 pt-3 border-t border-gray-700 text-xs text-gray-400">
              🖱️ Use mouse wheel to rotate orbs • Orbs snap to fixed positions when stopped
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
        className="relative w-16 h-16 rounded-full bg-black/90 backdrop-blur-md border-2 border-gray-600 shadow-lg flex items-center justify-center group overflow-hidden"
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
        <div className="absolute inset-0 rounded-full opacity-30 pointer-events-none overflow-hidden">
          <motion.div 
            className="w-full h-0.5 bg-white/30 absolute"
            animate={{
              y: ["-20px", "80px"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ 
              background: `linear-gradient(90deg, transparent 0%, ${currentOption.color}80 50%, transparent 100%)`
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

        {/* Intensity indicator ring */}
        <motion.div
          className="absolute inset-1 rounded-full border-2 pointer-events-none"
          style={{ 
            borderColor: currentOption.color,
            opacity: intensity * 0.8
          }}
          animate={{
            scale: 1 + intensity * 0.2,
            opacity: intensity * 0.8
          }}
        />

        {/* Pulsing ring when active */}
        <AnimatePresence>
          {(isOpen || isHovered || intensity > 0.1) && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.4, opacity: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 pointer-events-none"
              style={{ borderColor: currentOption.color }}
            />
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
