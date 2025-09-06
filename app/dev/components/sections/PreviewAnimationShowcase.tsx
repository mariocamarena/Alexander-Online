"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

type PreviewType = "slide" | "fade" | "scale" | "blur" | "ripple" | "glow" | "ps2" | "crt" | "matrix" | "console"

interface PreviewDemoProps {
  type: PreviewType
  title: string
  description: string
  isActive: boolean
  onActivate: () => void
}

function PreviewDemo({ type, title, description, isActive, onActivate }: PreviewDemoProps) {
  const [hovered, setHovered] = useState(false)

  const getPreviewAnimation = () => {
    const baseProps = {
      initial: { opacity: 0 },
      animate: { opacity: hovered ? 1 : 0 },
      exit: { opacity: 0 },
    }

    switch (type) {
      case "slide":
        return {
          ...baseProps,
          initial: { opacity: 0, x: 20 },
          animate: { opacity: hovered ? 1 : 0, x: hovered ? 0 : 20 },
          exit: { opacity: 0, x: 20 },
          transition: { duration: 0.3 }
        }
      
      case "fade":
        return {
          ...baseProps,
          initial: { opacity: 0 },
          animate: { opacity: hovered ? 1 : 0 },
          exit: { opacity: 0 },
          transition: { duration: 0.5 }
        }
      
      case "scale":
        return {
          ...baseProps,
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 },
          exit: { opacity: 0, scale: 0.8 },
          transition: { duration: 0.4, type: "spring", stiffness: 300 }
        }
      
      case "blur":
        return {
          ...baseProps,
          initial: { opacity: 0, filter: "blur(8px)" },
          animate: { opacity: hovered ? 1 : 0, filter: hovered ? "blur(0px)" : "blur(8px)" },
          exit: { opacity: 0, filter: "blur(8px)" },
          transition: { duration: 0.4 }
        }
      
      case "ripple":
        return {
          ...baseProps,
          initial: { opacity: 0, scale: 0.7, rotate: -5 },
          animate: { 
            opacity: hovered ? 1 : 0, 
            scale: hovered ? 1 : 0.7, 
            rotate: hovered ? 0 : -5 
          },
          exit: { opacity: 0, scale: 0.7, rotate: -5 },
          transition: { duration: 0.6, type: "spring", stiffness: 200, damping: 15 }
        }
      
      case "glow":
        return {
          ...baseProps,
          initial: { opacity: 0 },
          animate: { 
            opacity: hovered ? 1 : 0,
            boxShadow: hovered 
              ? "0 0 20px rgba(147, 197, 253, 0.6), 0 0 40px rgba(147, 197, 253, 0.4)"
              : "0 0 0px rgba(147, 197, 253, 0)"
          },
          exit: { opacity: 0 },
          transition: { duration: 0.5 }
        }

      case "ps2":
        return {
          ...baseProps,
          initial: { 
            opacity: 0, 
            filter: "blur(12px) brightness(0.3) contrast(2)",
            scale: 0.85,
            y: 15
          },
          animate: { 
            opacity: hovered ? 1 : 0,
            filter: hovered 
              ? "blur(0px) brightness(1.2) contrast(1.3)" 
              : "blur(12px) brightness(0.3) contrast(2)",
            scale: hovered ? 1 : 0.85,
            y: hovered ? 0 : 15,
            boxShadow: hovered
              ? "0 0 30px rgba(0, 100, 255, 0.8), 0 0 60px rgba(0, 100, 255, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.1)"
              : "0 0 0px rgba(0, 100, 255, 0)"
          },
          exit: { 
            opacity: 0, 
            filter: "blur(12px) brightness(0.3) contrast(2)",
            scale: 0.85,
            y: 15
          },
          transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        }

      case "crt":
        return {
          ...baseProps,
          initial: { 
            opacity: 0,
            filter: "blur(8px) saturate(0.3) hue-rotate(180deg)",
            scaleX: 0.95,
            scaleY: 1.05
          },
          animate: { 
            opacity: hovered ? 1 : 0,
            filter: hovered 
              ? "blur(0px) saturate(1.4) hue-rotate(0deg)" 
              : "blur(8px) saturate(0.3) hue-rotate(180deg)",
            scaleX: hovered ? 1 : 0.95,
            scaleY: hovered ? 1 : 1.05,
            boxShadow: hovered
              ? "0 0 0px transparent, 0 2px 0px rgba(0, 255, 100, 0.3), 0 4px 0px rgba(0, 255, 100, 0.2)"
              : "0 0 0px transparent"
          },
          exit: { 
            opacity: 0,
            filter: "blur(8px) saturate(0.3) hue-rotate(180deg)",
            scaleX: 0.95,
            scaleY: 1.05
          },
          transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] }
        }

      case "matrix":
        return {
          ...baseProps,
          initial: { 
            opacity: 0,
            filter: "blur(6px) hue-rotate(120deg) brightness(0.4)",
            y: -10,
            skewX: 2
          },
          animate: { 
            opacity: hovered ? 1 : 0,
            filter: hovered 
              ? "blur(0px) hue-rotate(0deg) brightness(1.1)" 
              : "blur(6px) hue-rotate(120deg) brightness(0.4)",
            y: hovered ? 0 : -10,
            skewX: hovered ? 0 : 2,
            boxShadow: hovered
              ? "0 0 25px rgba(0, 255, 65, 0.7), 0 0 50px rgba(0, 255, 65, 0.3), inset 0 1px 0px rgba(255, 255, 255, 0.2)"
              : "0 0 0px rgba(0, 255, 65, 0)"
          },
          exit: { 
            opacity: 0,
            filter: "blur(6px) hue-rotate(120deg) brightness(0.4)",
            y: -10,
            skewX: 2
          },
          transition: { duration: 0.7, ease: [0.6, 0.01, 0.05, 0.95] }
        }

      case "console":
        return {
          ...baseProps,
          initial: { 
            opacity: 0,
            filter: "blur(10px) sepia(0.3) brightness(0.6)",
            scale: 0.9,
            rotateX: 15
          },
          animate: { 
            opacity: hovered ? 1 : 0,
            filter: hovered 
              ? "blur(0px) sepia(0) brightness(1.15)" 
              : "blur(10px) sepia(0.3) brightness(0.6)",
            scale: hovered ? 1 : 0.9,
            rotateX: hovered ? 0 : 15,
            boxShadow: hovered
              ? "0 0 35px rgba(138, 43, 226, 0.6), 0 0 70px rgba(138, 43, 226, 0.3), 0 8px 15px rgba(0, 0, 0, 0.4)"
              : "0 0 0px rgba(138, 43, 226, 0)"
          },
          exit: { 
            opacity: 0,
            filter: "blur(10px) sepia(0.3) brightness(0.6)",
            scale: 0.9,
            rotateX: 15
          },
          transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] }
        }
      
      default:
        return baseProps
    }
  }

  return (
    <div 
      className={`relative w-full h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
        isActive ? 'border-brand-sky-light' : 'border-slate-600 hover:border-slate-500'
      }`}
      onClick={onActivate}
    >
      {/* Simulated Landing Page Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700/50 to-slate-900/50" />
        <div className="absolute inset-0" style={{
          backgroundColor: '#8fb9e0',
          mixBlendMode: 'overlay',
          opacity: 0.3
        }} />
      </div>

      {/* Simulated Orbs */}
      <div className="relative w-full h-full">
        {/* Central Orb Area - Much Larger with Clear Hover Zone */}
        <div 
          className="absolute w-20 h-20 rounded-full cursor-pointer transition-all duration-300 flex items-center justify-center group"
          style={{
            left: "21.3%",
            top: "51.9%",
            transform: "translate(-50%, -50%)"
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Hover zone indicator */}
          <div className={`absolute inset-0 rounded-full border-2 border-dashed transition-all duration-300 ${
            hovered ? 'border-yellow-400 bg-yellow-400/10' : 'border-white/20'
          }`} />
          
          {/* Actual orb */}
          <div className={`w-16 h-16 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
            hovered ? 'scale-110' : ''
          }`}>
            <div className="w-8 h-8 bg-white/30 rounded-full" />
          </div>
        </div>

        {/* Satellite Orbs - Larger and More Visible */}
        <div 
          className="absolute w-8 h-8 bg-gradient-to-br from-purple-300 to-purple-500 rounded-full shadow-md flex items-center justify-center"
          style={{ left: "34.2%", top: "29%", transform: "translate(-50%, -50%)" }}
        >
          <div className="w-4 h-4 bg-white/30 rounded-full" />
        </div>
        <div 
          className="absolute w-8 h-8 bg-gradient-to-br from-green-300 to-green-500 rounded-full shadow-md flex items-center justify-center"
          style={{ left: "35.1%", top: "75%", transform: "translate(-50%, -50%)" }}
        >
          <div className="w-4 h-4 bg-white/30 rounded-full" />
        </div>
        <div 
          className="absolute w-10 h-10 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full shadow-md flex items-center justify-center"
          style={{ left: "41%", top: "52.1%", transform: "translate(-50%, -50%)" }}
        >
          <div className="w-5 h-5 bg-white/30 rounded-full" />
        </div>
        <div 
          className="absolute w-8 h-8 bg-gradient-to-br from-red-300 to-red-500 rounded-full shadow-md flex items-center justify-center"
          style={{ left: "12.2%", top: "80.1%", transform: "translate(-50%, -50%)" }}
        >
          <div className="w-4 h-4 bg-white/30 rounded-full" />
        </div>

        {/* Simulated Bars - More Prominent */}
        <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-r from-slate-600 to-slate-700 opacity-80 flex items-center px-4">
          <div className="w-6 h-6 bg-white/20 rounded" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-r from-slate-600 to-slate-700 opacity-80" />
      </div>

      {/* Preview Window Animation - Fixed Positioning */}
      <AnimatePresence>
        {hovered && (
          <motion.div 
            {...getPreviewAnimation()}
            style={{
              position: 'absolute',
              right: '8px',
              top: '60px', 
              width: '140px',
              height: '200px',
              zIndex: 20
            }}
          >
            <div className={`relative w-full h-full rounded-md overflow-hidden border shadow-xl ${
              type === 'ps2' ? 'bg-gradient-to-br from-blue-900/80 to-blue-800/80 border-blue-400' :
              type === 'crt' ? 'bg-gradient-to-br from-green-900/50 to-slate-800 border-green-400' :
              type === 'matrix' ? 'bg-gradient-to-br from-green-950/80 to-slate-900 border-green-500' :
              type === 'console' ? 'bg-gradient-to-br from-purple-900/80 to-slate-800 border-purple-400' :
              'bg-gradient-to-br from-slate-700 to-slate-800 border-brand-mauve'
            }`}>
              {/* Retro gaming scanlines effect */}
              {(type === 'crt' || type === 'ps2') && (
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="h-full w-full" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
                  }} />
                </div>
              )}
              
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-lg ${
                    type === 'ps2' ? 'bg-gradient-to-br from-blue-300 to-blue-500' :
                    type === 'crt' ? 'bg-gradient-to-br from-green-300 to-green-500' :
                    type === 'matrix' ? 'bg-gradient-to-br from-green-400 to-green-600' :
                    type === 'console' ? 'bg-gradient-to-br from-purple-300 to-purple-500' :
                    'bg-gradient-to-br from-brand-sky-light to-brand-periwinkle'
                  }`} />
                  <p className="text-white/80 text-xs">Preview</p>
                  <p className="text-white/60 text-xs mt-1">{type.toUpperCase()}</p>
                  {type === 'ps2' && <p className="text-blue-300 text-xs mt-1">●</p>}
                  {type === 'matrix' && <p className="text-green-400 text-xs mt-1">01101</p>}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
        <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
        <p className="text-white/70 text-xs">{description}</p>
      </div>

      {/* Active Indicator */}
      {isActive && (
        <div className="absolute top-3 right-3 w-4 h-4 bg-brand-sky-light rounded-full shadow-lg animate-pulse" />
      )}

      {/* Hover Instruction */}
      <div className={`absolute top-3 left-3 text-xs px-3 py-1 rounded transition-all duration-300 ${
        hovered 
          ? 'bg-green-500/80 text-white' 
          : 'bg-yellow-500/80 text-black animate-pulse'
      }`}>
        {hovered ? '✓ Hovering!' : '→ Hover central orb'}
      </div>
    </div>
  )
}

export default function PreviewAnimationShowcase() {
  const [activeDemo, setActiveDemo] = useState<PreviewType>("ps2")

  const previewTypes: Array<{
    type: PreviewType
    title: string
    description: string
  }> = [
    {
      type: "ps2",
      title: "PS2 Boot",
      description: "Classic PlayStation 2 startup with blue glow and contrast"
    },
    {
      type: "crt",
      title: "CRT Focus",
      description: "Old TV screen coming into focus with scan lines"
    },
    {
      type: "matrix",
      title: "Matrix Entry", 
      description: "Digital rain effect with green glow and skew"
    },
    {
      type: "console",
      title: "Console UI",
      description: "GameCube/Xbox style with purple glow and 3D tilt"
    },
    {
      type: "glow",
      title: "Glow Reveal",
      description: "Glowing shadow effect with smooth fade-in"
    },
    {
      type: "blur",
      title: "Blur Focus",
      description: "Blur to sharp focus transition effect"
    }
  ]

  return (
    <section className="mt-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-orbitron font-bold mb-4">PS2 & Mid-2000s Gaming Console Preview Animations</h2>
        <p className="text-brand-sky-light max-w-2xl mx-auto">
          Authentic retro gaming console animations featuring PS2 boot sequences, CRT focus effects, Matrix-style digital rain, and classic console UI aesthetics. 
          Each demo captures the distinctive feel of mid-2000s gaming with period-accurate timing and visual effects.
        </p>
      </div>

      {/* Animation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {previewTypes.map((preview) => (
          <PreviewDemo
            key={preview.type}
            type={preview.type}
            title={preview.title}
            description={preview.description}
            isActive={activeDemo === preview.type}
            onActivate={() => setActiveDemo(preview.type)}
          />
        ))}
      </div>

      {/* Active Demo Details */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-lg p-8">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-orbitron font-bold mb-4">
            Active Demo: {previewTypes.find(p => p.type === activeDemo)?.title}
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-3 text-brand-sky-light">Animation Properties</h4>
              <div className="space-y-2 text-sm">
                {activeDemo === "ps2" && (
                  <>
                    <p><span className="text-brand-periwinkle">Duration:</span> 0.8s</p>
                    <p><span className="text-brand-periwinkle">Filter:</span> blur(12px) + brightness(0.3→1.2) + contrast(2→1.3)</p>
                    <p><span className="text-brand-periwinkle">Glow:</span> Blue (0, 100, 255) with inset highlights</p>
                    <p><span className="text-brand-periwinkle">Easing:</span> [0.25, 0.46, 0.45, 0.94] (PS2 signature)</p>
                  </>
                )}
                {activeDemo === "crt" && (
                  <>
                    <p><span className="text-brand-periwinkle">Duration:</span> 0.6s</p>
                    <p><span className="text-brand-periwinkle">Filter:</span> saturate(0.3→1.4) + hue-rotate(180°→0°)</p>
                    <p><span className="text-brand-periwinkle">Scanlines:</span> Green (0, 255, 100) horizontal shadows</p>
                    <p><span className="text-brand-periwinkle">Distortion:</span> scaleX(0.95→1) + scaleY(1.05→1)</p>
                  </>
                )}
                {activeDemo === "matrix" && (
                  <>
                    <p><span className="text-brand-periwinkle">Duration:</span> 0.7s</p>
                    <p><span className="text-brand-periwinkle">Filter:</span> hue-rotate(120°→0°) + brightness(0.4→1.1)</p>
                    <p><span className="text-brand-periwinkle">Transform:</span> y(-10→0) + skewX(2°→0°)</p>
                    <p><span className="text-brand-periwinkle">Glow:</span> Matrix green (0, 255, 65) with inset</p>
                  </>
                )}
                {activeDemo === "console" && (
                  <>
                    <p><span className="text-brand-periwinkle">Duration:</span> 0.9s</p>
                    <p><span className="text-brand-periwinkle">Filter:</span> sepia(0.3→0) + brightness(0.6→1.15)</p>
                    <p><span className="text-brand-periwinkle">3D:</span> rotateX(15°→0°) + scale(0.9→1)</p>
                    <p><span className="text-brand-periwinkle">Glow:</span> Purple (138, 43, 226) with depth shadow</p>
                  </>
                )}
                {activeDemo === "glow" && (
                  <>
                    <p><span className="text-brand-periwinkle">Duration:</span> 0.5s</p>
                    <p><span className="text-brand-periwinkle">Shadow:</span> 0px → 30px + 60px glow</p>
                    <p><span className="text-brand-periwinkle">Color:</span> rgba(147, 197, 253, 0.5)</p>
                  </>
                )}
                {activeDemo === "blur" && (
                  <>
                    <p><span className="text-brand-periwinkle">Duration:</span> 0.4s</p>
                    <p><span className="text-brand-periwinkle">Filter:</span> blur(8px) → blur(0px)</p>
                    <p><span className="text-brand-periwinkle">Easing:</span> ease-in-out</p>
                  </>
                )}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-3 text-brand-sky-light">Implementation Notes</h4>
              <div className="space-y-2 text-sm text-white/80">
                {activeDemo === "ps2" && (
                  <p>Authentic PlayStation 2 startup feel with iconic blue glow and dramatic contrast shifts. Heavy blur-to-focus transition mimics TV boot sequence. Perfect for nostalgic gaming experiences with that signature Sony aesthetic.</p>
                )}
                {activeDemo === "crt" && (
                  <p>Simulates old CRT television coming into focus. Horizontal scaling distortion and color desaturation create authentic retro TV effect. Green scanlines reference classic monitors. Great for retro/vintage themes.</p>
                )}
                {activeDemo === "matrix" && (
                  <p>Digital rain inspired with green Matrix glow and subtle geometric skewing. Hue rotation creates color-shifting effect. Perfect for cyberpunk or digital themes with that distinctive late-90s/early-2000s aesthetic.</p>
                )}
                {activeDemo === "console" && (
                  <p>GameCube/Original Xbox inspired with purple glow and 3D perspective shift. Sepia filtering and rotateX create depth illusion. Long duration (0.9s) gives weight and premium console feel. Perfect for gaming interfaces.</p>
                )}
                {activeDemo === "glow" && (
                  <p>Attention-grabbing without being aggressive. Box-shadow performance is good. Creates premium, magical feeling.</p>
                )}
                {activeDemo === "blur" && (
                  <p>Creates focus-drawing effect. Simulates camera depth-of-field. Requires careful performance consideration for blur filters.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}