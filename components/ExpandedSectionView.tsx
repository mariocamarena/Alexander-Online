import { motion, AnimatePresence } from "framer-motion"
import type { PreviewAnimationType } from "../lib/types"
import { getExpansionAnimation } from "../lib/animations/expansionAnimations"
import { PortfolioGallery } from "./PortfolioGallery"

interface ExpandedSectionViewProps {
  expanded: string | null
  previewAnimation: PreviewAnimationType
  closeExpanded: () => void
  handleOrbClick: (id: string) => void
}

export function ExpandedSectionView({
  expanded,
  previewAnimation,
  closeExpanded,
  handleOrbClick
}: ExpandedSectionViewProps) {
  // Pick background gradient based on the current animation theme
  const getBackgroundClassName = () => {
    switch (previewAnimation) {
      case 'ps2':
      case 'glow':
      case 'blur':
        return 'bg-gradient-to-br from-blue-900/95 via-blue-800/90 to-blue-700/95'
      case 'portal':
        return 'bg-gradient-to-br from-violet-900/95 via-purple-800/90 to-fuchsia-800/95'
      case 'breathe':
        return 'bg-gradient-to-br from-emerald-900/95 via-teal-800/90 to-emerald-700/95'
      case 'emerge':
        return 'bg-gradient-to-br from-slate-900/95 via-gray-800/90 to-slate-700/95'
      case 'drift':
        return 'bg-gradient-to-br from-cyan-900/95 via-blue-800/90 to-cyan-700/95'
      case 'shimmer':
        return 'bg-gradient-to-br from-amber-900/95 via-yellow-800/90 to-amber-700/95'
      case 'depth':
        return 'bg-gradient-to-br from-indigo-900/95 via-purple-800/90 to-indigo-700/95'
      case 'warm':
        return 'bg-gradient-to-br from-orange-900/95 via-red-800/90 to-orange-700/95'
      default:
        return 'bg-gradient-to-br from-brand-periwinkle/95 via-brand-sky-light/90 to-brand-mauve/95'
    }
  }

  // Render different content based on which section is expanded
  const renderSectionContent = () => {
    switch (expanded) {
      case "home":
        return (
          <div className="space-y-6">
            <p className="text-xl text-white/90 leading-relaxed">
              Welcome to Alexander Online - where creativity meets technical excellence in digital craftsmanship.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Explore my world of innovative development, thoughtful design, and passion for creating experiences that inspire and delight. Navigate through my journey, discover my work, and let's create something extraordinary together.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 p-6 rounded-lg backdrop-blur-sm cursor-pointer"
                onClick={() => handleOrbClick("about")}
              >
                <h3 className="text-lg font-semibold text-white mb-2">About Me</h3>
                <p className="text-white/70 text-sm">Discover my story</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 p-6 rounded-lg backdrop-blur-sm cursor-pointer"
                onClick={() => handleOrbClick("resume")}
              >
                <h3 className="text-lg font-semibold text-white mb-2">Resume</h3>
                <p className="text-white/70 text-sm">Professional journey</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 p-6 rounded-lg backdrop-blur-sm cursor-pointer"
                onClick={() => handleOrbClick("portfolio")}
              >
                <h3 className="text-lg font-semibold text-white mb-2">Portfolio</h3>
                <p className="text-white/70 text-sm">Creative works</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 p-6 rounded-lg backdrop-blur-sm cursor-pointer"
                onClick={() => handleOrbClick("contact")}
              >
                <h3 className="text-lg font-semibold text-white mb-2">Contact</h3>
                <p className="text-white/70 text-sm">Let's connect</p>
              </motion.div>
            </div>
          </div>
        )

      case "about":
        return (
          <div className="space-y-6">
            <p className="text-xl text-white/90 leading-relaxed">
              Welcome to my digital space! I'm a passionate developer with a love for creating meaningful, beautiful experiences through code.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              With years of experience in modern web technologies, I specialize in building applications that not only function flawlessly but also delight users with thoughtful design and smooth interactions.
            </p>
          </div>
        )

      case "resume":
        return (
          <div className="space-y-6">
            <p className="text-xl text-white/90 leading-relaxed">
              Explore my professional journey, skills, and achievements that have shaped my career in technology.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-white mb-4">Technical Skills</h3>
                <p className="text-white/80">React, Next.js, TypeScript, Node.js, and more...</p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-white mb-4">Experience</h3>
                <p className="text-white/80">Building scalable applications and leading development teams...</p>
              </div>
            </div>
          </div>
        )

      case "portfolio":
        return <PortfolioGallery />

      case "contact":
        return (
          <div className="space-y-6">
            <p className="text-xl text-white/90 leading-relaxed">
              Let's connect and bring your ideas to life together!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white/10 p-8 rounded-lg backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
                <p className="text-white/80 mb-4">Ready to start a conversation?</p>
                <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg transition-all duration-300">
                  Send Message
                </button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white/10 p-8 rounded-lg backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Social Links</h3>
                <p className="text-white/80 mb-4">Follow my journey online</p>
                <div className="flex space-x-4">
                  <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all duration-300">
                    GitHub
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <AnimatePresence>
      {expanded && (
        <motion.div
          {...getExpansionAnimation(previewAnimation)}
          className={`z-50 backdrop-blur-xl ${getBackgroundClassName()}`}
        >
          {/* Console-specific scanlines effect for PS2 full screen */}
          {previewAnimation === 'ps2' && (
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="h-full w-full" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.02) 3px, rgba(255,255,255,0.02) 6px)',
              }} />
            </div>
          )}

          {/* Portal energy ripples */}
          {previewAnimation === 'portal' && (
            <div className="absolute inset-0 opacity-6 pointer-events-none">
              <div className="h-full w-full" style={{
                background: 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(147,51,234,0.02) 35%, transparent 40%, rgba(147,51,234,0.02) 45%, transparent 50%)',
              }} />
            </div>
          )}
          
          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, rotate: -180 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onClick={closeExpanded}
            className={`absolute top-8 right-8 z-[100] w-12 h-12 rounded-full border-2 backdrop-blur-lg flex items-center justify-center transition-all duration-300 group shadow-lg ${
              expanded === 'portfolio' 
                ? 'bg-gray-800/90 hover:bg-gray-700/90 border-gray-600' 
                : 'bg-white/20 hover:bg-white/40 border-white/50'
            }`}
          >
            <span className={`text-2xl group-hover:rotate-90 transition-transform duration-300 ${
              expanded === 'portfolio' ? 'text-white' : 'text-white'
            }`}>×</span>
          </motion.button>

          {/* Section Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className={`w-full h-full flex flex-col ${expanded === 'portfolio' ? 'p-0' : 'items-center justify-center p-16'}`}
          >
            {expanded !== 'portfolio' && (
              <motion.h1
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-6xl font-bold text-white mb-8 text-center capitalize"
              >
                {expanded}
              </motion.h1>
            )}
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className={expanded === 'portfolio' ? 'w-full h-full' : 'max-w-4xl text-center'}
            >
              {renderSectionContent()}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}