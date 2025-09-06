"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { TransitionLogo } from "../../components/TransitionLogo"

// Loading timing - keep it snappy
const TIMING = {
  progressStart: 500,
  statusShow: 1200,
  transitionStart: 1600,
  complete: 1800,
  progressStep: 1.8, // Fills in about 1.1 seconds
  progressInterval: 20
}

interface LoadingScreenProps {
  onComplete: () => void
  onTransitionStart: () => void
}

export function LoadingScreen({ onComplete, onTransitionStart }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [showStatus, setShowStatus] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    // Start progress bar after brief delay
    const progressTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + TIMING.progressStep
        })
      }, TIMING.progressInterval)

      return () => clearInterval(interval)
    }, TIMING.progressStart)

    // Show status message
    const statusTimer = setTimeout(() => {
      setShowStatus(true)
    }, TIMING.statusShow)

    // Begin transition
    const transitionTimer = setTimeout(() => {
      setIsTransitioning(true)
      onTransitionStart()
    }, TIMING.transitionStart)

    // Finish loading
    const completeTimer = setTimeout(() => {
      onComplete()
    }, TIMING.complete)

    return () => {
      clearTimeout(progressTimer)
      clearTimeout(statusTimer)
      clearTimeout(transitionTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete, onTransitionStart])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
    >
      {/* Retro Gaming Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-gradient-to-b from-transparent via-blue-500 to-transparent animate-pulse" 
             style={{
               backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(59, 130, 246, 0.1) 2px, rgba(59, 130, 246, 0.1) 4px)',
             }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Animation */}
        <div className="mb-12">
          <TransitionLogo isLoading={true} isTransitioning={isTransitioning} />
        </div>

        {/* Progress Bar Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.3,
            duration: 0.4 
          }}
          className="w-80 mb-8"
        >
          {/* Progress Bar Background */}
          <div className="relative h-3 bg-gray-800 border border-gray-600 rounded-sm overflow-hidden">
            {/* Retro Grid Pattern */}
            <div className="absolute inset-0 opacity-20"
                 style={{
                   backgroundImage: 'linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.1) 50%), linear-gradient(rgba(255,255,255,0.1) 50%, transparent 50%)',
                   backgroundSize: '4px 4px'
                 }}
            />
            
            {/* Progress Fill */}
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-300 relative overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ 
                duration: 0.1,
                ease: "linear"
              }}
            >
              {/* Animated shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-pulse" />
            </motion.div>
          </div>
          
          {/* Progress Percentage */}
          <div className="flex justify-between items-center mt-2 text-xs font-mono text-gray-400">
            <span>INITIALIZING</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </motion.div>

        {/* Status Message */}
        <AnimatePresence>
          {showStatus && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.3,
                ease: "easeOut"
              }}
              className="text-center"
            >
              <div className="text-blue-400 font-mono text-lg tracking-wider mb-2">
                Loading System...
              </div>
              <div className="flex items-center justify-center space-x-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-blue-400 rounded-full"
                    animate={{ 
                      opacity: [0.3, 1, 0.3],
                      scale: [0.8, 1.2, 0.8]
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Console Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 left-8 text-xs font-mono text-gray-500"
      >
        <div>ALEXANDER ONLINE v2.0</div>
        <div className="mt-1">© 2025 Alexander Martinez</div>
      </motion.div>

      {/* Version Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 right-8 text-xs font-mono text-gray-500 text-right"
      >
        <div>BUILD 24.12.01</div>
        <div className="mt-1">SYSTEM READY</div>
      </motion.div>
    </motion.div>
  )
}