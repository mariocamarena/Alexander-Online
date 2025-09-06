"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack React application with seamless shopping experience and modern payment integration",
    image: "/api/placeholder/400/300",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    year: "2024"
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design",
    description: "Complete visual rebrand including logo design, color palette, and brand guidelines",
    image: "/api/placeholder/400/300",
    technologies: ["Figma", "Illustrator", "Photoshop"],
    year: "2024"
  },
  {
    id: 3,
    title: "Mobile Fitness App",
    category: "Mobile Development",
    description: "Cross-platform fitness tracking with social features and real-time analytics",
    image: "/api/placeholder/400/300",
    technologies: ["React Native", "Firebase", "Redux"],
    year: "2024"
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Real-time business intelligence dashboard with interactive charts and reports",
    image: "/api/placeholder/400/300",
    technologies: ["D3.js", "Python", "PostgreSQL"],
    year: "2023"
  },
  {
    id: 5,
    title: "Portfolio Website",
    category: "Web Design",
    description: "Orbital navigation portfolio with PS2-inspired aesthetics and smooth animations",
    image: "/api/placeholder/400/300",
    technologies: ["Next.js", "Tailwind", "Framer Motion"],
    year: "2024"
  },
  {
    id: 6,
    title: "AI Chat Assistant",
    category: "AI Development",
    description: "Intelligent chatbot with natural language processing and contextual responses",
    image: "/api/placeholder/400/300",
    technologies: ["Python", "OpenAI", "FastAPI"],
    year: "2024"
  }
]

export function FullPortfolioSection() {
  const [selectedCard, setSelectedCard] = useState<number | null>(null)
  const [deckPosition, setDeckPosition] = useState(0)

  const displayProject = selectedCard ? portfolioProjects.find(p => p.id === selectedCard) : null

  const nextCard = () => {
    setDeckPosition((prev) => (prev + 1) % portfolioProjects.length)
    setSelectedCard(null)
  }

  const prevCard = () => {
    setDeckPosition((prev) => (prev - 1 + portfolioProjects.length) % portfolioProjects.length)
    setSelectedCard(null)
  }

  return (
    <div className="w-full h-full relative overflow-hidden">
      {/* Orbital Background Effects - Muted for expanded view */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-24 h-24 rounded-full"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
            boxShadow: "0 8px 32px rgba(255, 255, 255, 0.1)"
          }}
          animate={{ 
            y: [0, -15, 0],
            x: [0, 8, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/3 w-16 h-16 rounded-full"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%)",
            boxShadow: "0 8px 32px rgba(255, 255, 255, 0.05)"
          }}
          animate={{ 
            y: [0, 12, 0],
            x: [0, -12, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />

        {/* Orbital Rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8 px-4"
        >
          <h1 className="font-orbitron text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-4">
            Portfolio
          </h1>
          <p className="text-white/80 text-base sm:text-lg">Projects crafted with passion and precision</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 w-full max-w-7xl flex-1">
          {/* Vertical Card Stack */}
          <div className="relative w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px]">
            {portfolioProjects.map((project, index) => {
              const position = (index - deckPosition + portfolioProjects.length) % portfolioProjects.length
              const isActive = position === 0
              const isNext = position === 1
              const isNext2 = position === 2
              const isPrev = position === portfolioProjects.length - 1
              const isPrev2 = position === portfolioProjects.length - 2

              return (
                <motion.div
                  key={project.id}
                  className={`absolute w-full h-full cursor-pointer ${
                    isActive ? 'z-50' : isNext ? 'z-40' : isPrev ? 'z-40' : isNext2 ? 'z-30' : isPrev2 ? 'z-30' : 'z-0'
                  }`}
                  style={{
                    opacity: position <= 2 || position >= portfolioProjects.length - 2 ? 1 : 0
                  }}
                  animate={{
                    y: 0,
                    x: position === 0 ? 0 
                       : position === 1 ? 50 
                       : position === 2 ? 85
                       : position === portfolioProjects.length - 1 ? -50 
                       : position === portfolioProjects.length - 2 ? -85 
                       : 0,
                    scale: position === 0 ? 1 
                           : position === 1 || position === portfolioProjects.length - 1 ? 0.9
                           : position === 2 || position === portfolioProjects.length - 2 ? 0.8
                           : 0.7,
                    rotateY: position === 0 ? 0 
                             : position === 1 ? -12 
                             : position === 2 ? -20
                             : position === portfolioProjects.length - 1 ? 12 
                             : position === portfolioProjects.length - 2 ? 20
                             : 0
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  onClick={() => isActive && setSelectedCard(selectedCard === project.id ? null : project.id)}
                  whileHover={isActive ? { y: -15, scale: 1.05 } : {}}
                  whileTap={isActive ? { scale: 0.95 } : {}}
                >
                  {/* Card */}
                  <div 
                    className={`w-[320px] h-[400px] sm:w-[400px] sm:h-[500px] lg:w-[500px] lg:h-[600px] mx-auto rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedCard === project.id 
                        ? 'border-white shadow-2xl shadow-white/20' 
                        : 'border-white/30 hover:border-white/60'
                    }`}
                    style={{
                      background: isActive 
                        ? `linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.95) 50%, rgba(255, 255, 255, 0.9) 100%)`
                        : `linear-gradient(135deg, rgba(255, 255, 255, 0.75) 0%, rgba(248, 250, 252, 0.8) 50%, rgba(255, 255, 255, 0.75) 100%)`,
                      boxShadow: isActive 
                        ? `inset 0 2px 4px rgba(255, 255, 255, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.1), 0 12px 40px rgba(0, 0, 0, 0.3)`
                        : `inset 0 1px 2px rgba(255, 255, 255, 0.2), inset 0 -1px 2px rgba(0, 0, 0, 0.05), 0 8px 25px rgba(0, 0, 0, 0.15)`
                    }}
                  >
                    {/* Project Image */}
                    <div className="h-3/5 relative overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <div className="text-4xl sm:text-6xl lg:text-8xl text-gray-500">🎨</div>
                      </div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 lg:top-4 lg:left-4">
                        <span className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1 lg:px-4 lg:py-2 rounded-full font-orbitron font-bold bg-gray-800 text-white shadow-lg">
                          {project.category}
                        </span>
                      </div>

                      {/* Year Badge */}
                      <div className="absolute top-2 right-2 sm:top-3 sm:right-3 lg:top-4 lg:right-4">
                        <span className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1 lg:px-3 lg:py-2 rounded-full font-mono font-bold bg-gray-700 text-white shadow-lg">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="h-2/5 p-3 sm:p-4 lg:p-6 flex flex-col justify-between">
                      <div>
                        <h4 className="font-orbitron font-bold text-base sm:text-lg lg:text-xl text-gray-800 mb-2 sm:mb-3 leading-tight">
                          {project.title}
                        </h4>
                        <p className="text-gray-700 text-xs sm:text-sm lg:text-base leading-relaxed line-clamp-2 sm:line-clamp-3">
                          {project.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 sm:gap-2 mt-2 sm:mt-3">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span
                            key={index}
                            className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1 rounded-full bg-gray-800 text-white font-medium shadow-md"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1 rounded-full bg-gray-800 text-white font-medium shadow-md">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}

            {/* Navigation Arrows */}
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevCard}
              className="absolute -bottom-12 sm:-bottom-16 lg:-bottom-20 left-0 sm:left-8 lg:left-12 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full p-3 sm:p-4 transition-all duration-300 backdrop-blur-sm touch-manipulation"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 border-l-2 border-b-2 border-white transform rotate-45" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextCard}
              className="absolute -bottom-12 sm:-bottom-16 lg:-bottom-20 right-0 sm:right-8 lg:right-12 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full p-3 sm:p-4 transition-all duration-300 backdrop-blur-sm touch-manipulation"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 border-r-2 border-b-2 border-white transform -rotate-45" />
            </motion.button>
          </div>

          {/* Project Details Panel */}
          <AnimatePresence>
            {displayProject && (
              <motion.div
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] rounded-xl border-2 border-gray-300 overflow-hidden shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 1) 50%, rgba(255, 255, 255, 0.95) 100%)`,
                  boxShadow: `inset 0 2px 4px rgba(255, 255, 255, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.05), 0 20px 60px rgba(0, 0, 0, 0.3)`
                }}
              >
                <div className="p-4 sm:p-6 lg:p-8 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h3 className="font-orbitron text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                      {displayProject.title}
                    </h3>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedCard(null)}
                      className="text-gray-600 hover:text-gray-800 transition-colors p-2 touch-manipulation"
                    >
                      <svg width="20" height="20" className="sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </motion.button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <span className="px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-gray-800 text-white text-sm sm:text-base font-orbitron shadow-lg">
                      {displayProject.category}
                    </span>
                    <span className="px-2 py-1 sm:px-3 sm:py-2 rounded-full bg-gray-700 text-white text-sm sm:text-base font-mono shadow-lg">
                      {displayProject.year}
                    </span>
                  </div>

                  <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6 lg:mb-8 flex-1">
                    {displayProject.description}
                  </p>

                  <div className="space-y-2 sm:space-y-3 lg:space-y-4">
                    <h4 className="font-orbitron font-semibold text-base sm:text-lg text-gray-800">Technologies:</h4>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {displayProject.technologies.map((tech, index) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-gray-800 text-white text-sm sm:text-base font-medium shadow-md"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)" }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 sm:mt-6 lg:mt-8 w-full py-3 sm:py-4 rounded-lg font-orbitron font-semibold text-base sm:text-lg text-white transition-all duration-300 bg-gray-800 hover:bg-gray-700 shadow-lg border border-gray-600 touch-manipulation"
                  >
                    View Project Details
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Deck Position Indicator */}
        <div className="flex justify-center space-x-2 sm:space-x-3 mt-6 sm:mt-8 lg:mt-10">
          {portfolioProjects.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDeckPosition(index)
                setSelectedCard(null)
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full border border-white/40 transition-all duration-300 touch-manipulation ${
                index === deckPosition
                  ? "bg-white shadow-lg shadow-white/30"
                  : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}


