import { AnimatedAboutIcon, AnimatedPortfolioIcon } from "./css-transforms"

// For now, I'll inline the other components to keep it simple
// These can be extracted later if needed
import { useState } from "react"
import { motion } from "framer-motion"
import { AboutIcon, PortfolioIcon, ResumeIcon, ContactIcon, LogoIcon } from "../../../components/svg/navigation-icons"

// Temporary inline components (can be extracted later)
function SMILResumeIcon() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <svg
        width={48}
        height={48}
        viewBox="0 0 24 24"
        className="nav-icon drop-shadow-lg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="resumeGradSMIL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f1f7ff" />
            <stop offset="100%" stopColor="#afbfd8" />
          </linearGradient>
        </defs>
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1.1;1"
            dur="2s"
            repeatCount="indefinite"
          />
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="url(#resumeGradSMIL)" stroke="#7f84a0" strokeWidth="1"/>
          <path d="M14,2 L14,8 L20,8" fill="none" stroke="#7f84a0" strokeWidth="1" strokeLinejoin="round"/>
        </g>
      </svg>
    </div>
  )
}

function SMILContactIcon() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <ContactIcon size={48} className="animate-pulse" />
    </div>
  )
}

function MotionAboutIcon() {
  return (
    <motion.div 
      className="w-16 h-16 flex items-center justify-center"
      whileHover={{ scale: 1.2, rotate: 10 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <AboutIcon size={48} className="drop-shadow-lg" />
    </motion.div>
  )
}

function MotionLogoIcon() {
  return (
    <motion.div 
      className="w-16 h-16 flex items-center justify-center"
      whileHover={{ scale: 1.1 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <LogoIcon size={48} className="drop-shadow-lg" />
      </motion.div>
    </motion.div>
  )
}

function CombinedAnimatedIcon() {
  return (
    <motion.div 
      className="w-16 h-16 flex items-center justify-center"
      whileHover={{ scale: 1.15 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <div className="relative">
        <PortfolioIcon size={48} className="animate-pulse drop-shadow-lg" />
        <motion.div
          className="absolute inset-0 rounded-full bg-brand-periwinkle/20"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.div>
  )
}

function HoverAnimatedIcon() {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.div 
      className="w-16 h-16 flex items-center justify-center cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
    >
      <motion.div
        animate={isHovered ? {
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        } : {}}
        transition={{ 
          duration: 0.6,
          ease: "easeInOut"
        }}
      >
        <ContactIcon size={48} className="drop-shadow-lg transition-colors duration-300 hover:brightness-110" />
      </motion.div>
    </motion.div>
  )
}

export default function IconAnimationExamples() {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-orbitron mb-8 text-center">Icon Animation Examples</h2>
      <p className="text-brand-sky-light text-center mb-12 max-w-3xl mx-auto">
        Multiple animation techniques that work perfectly with SVG icons without breaking anything
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* CSS Transform Animations */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">CSS Transforms</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <AnimatedAboutIcon />
            <AnimatedPortfolioIcon />
          </div>
          <p className="text-sm text-brand-sky-light">
            Rotation, scale, and translate effects using pure CSS
          </p>
        </div>

        {/* SVG SMIL Animations */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">SVG SMIL</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <SMILResumeIcon />
            <SMILContactIcon />
          </div>
          <p className="text-sm text-brand-sky-light">
            Built-in SVG animations with animateTransform
          </p>
        </div>

        {/* Framer Motion */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">Framer Motion</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <MotionAboutIcon />
            <MotionLogoIcon />
          </div>
          <p className="text-sm text-brand-sky-light">
            React-based animations with spring physics
          </p>
        </div>

        {/* Combined Effects */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">Combined</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <CombinedAnimatedIcon />
            <HoverAnimatedIcon />
          </div>
          <p className="text-sm text-brand-sky-light">
            Multiple techniques combined for rich effects
          </p>
        </div>
      </div>
    </div>
  )
}