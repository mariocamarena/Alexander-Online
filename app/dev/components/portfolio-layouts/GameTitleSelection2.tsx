"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Revolution",
    subtitle: "Next-Gen Shopping Platform",
    genre: "Web Development",
    year: "2024",
    description: "A complete e-commerce ecosystem with AI recommendations and seamless payments that transformed online retail.",
    image: "/api/placeholder/800/600",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    difficulty: "Expert",
    completion: "100%"
  },
  {
    id: 2,
    title: "Brand Renaissance",
    subtitle: "Visual Identity System",
    genre: "Design",
    year: "2024", 
    description: "Comprehensive brand overhaul that elevated startup recognition with innovative design strategies.",
    image: "/api/placeholder/800/600",
    technologies: ["Figma", "Illustrator", "After Effects"],
    difficulty: "Advanced",
    completion: "100%"
  },
  {
    id: 3,
    title: "Wellness Revolution",
    subtitle: "Fitness Tracking App",
    genre: "Mobile Development",
    year: "2024",
    description: "AI-powered fitness platform with social features and gamification elements for lasting engagement.",
    image: "/api/placeholder/800/600",
    technologies: ["React Native", "Firebase", "ML"],
    difficulty: "Expert",
    completion: "95%"
  },
  {
    id: 4,
    title: "Data Visualization Hub",
    subtitle: "Analytics Dashboard",
    genre: "Data Science",
    year: "2023",
    description: "Interactive dashboard for complex data visualization and insights with real-time processing.",
    image: "/api/placeholder/800/600",
    technologies: ["D3.js", "Python", "PostgreSQL"],
    difficulty: "Master",
    completion: "100%"
  },
  {
    id: 5,
    title: "Neural Network Engine",
    subtitle: "AI Processing System",
    genre: "Machine Learning",
    year: "2023",
    description: "Custom neural network implementation for specialized AI processing and model training.",
    image: "/api/placeholder/800/600",
    technologies: ["TensorFlow", "Python", "CUDA"],
    difficulty: "Master",
    completion: "100%"
  }
]

export function GameTitleSelection2() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const navigate = (direction: 'next' | 'prev') => {
    if (isTransitioning) return
    
    setIsTransitioning(true)
    
    if (direction === 'next') {
      setCurrentIndex((prev) => (prev + 1) % portfolioProjects.length)
    } else {
      setCurrentIndex((prev) => (prev - 1 + portfolioProjects.length) % portfolioProjects.length)
    }
    
    setTimeout(() => setIsTransitioning(false), 400)
  }

  const getStackOrder = () => {
    const stack = []
    const totalProjects = portfolioProjects.length
    
    // Create stack with current project on top
    for (let i = 0; i < Math.min(5, totalProjects); i++) {
      const index = (currentIndex + i) % totalProjects
      stack.push({
        project: portfolioProjects[index],
        stackIndex: i,
        projectIndex: index
      })
    }
    
    return stack
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400'
      case 'Advanced': return 'text-yellow-400'
      case 'Expert': return 'text-orange-400'
      case 'Master': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const currentProject = portfolioProjects[currentIndex]

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 via-slate-800 to-black text-white relative overflow-hidden">
      {/* Gaming Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 2px,
            rgba(255,255,255,0.1) 2px,
            rgba(255,255,255,0.1) 4px
          )`,
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Game UI Header */}
      <div className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/50 to-transparent p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">PROJECT ARCHIVES</h1>
            <p className="text-sm text-gray-400">Select a mission to review</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-mono">{String(currentIndex + 1).padStart(2, '0')}/{String(portfolioProjects.length).padStart(2, '0')}</div>
            <div className="text-xs text-gray-400">ARCHIVE INDEX</div>
          </div>
        </div>
      </div>

      {/* Main Stack Area */}
      <div className="flex items-center justify-center h-full px-8 py-20">
        <div className="relative w-full max-w-4xl">
          
          {/* Project Stack */}
          <div className="relative h-[600px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {getStackOrder().map(({ project, stackIndex, projectIndex }) => (
                <motion.div
                  key={`${projectIndex}-${currentIndex}`}
                  initial={{ 
                    scale: 0.6 - stackIndex * 0.1,
                    y: stackIndex * 40,
                    z: -stackIndex * 100,
                    opacity: 0
                  }}
                  animate={{ 
                    scale: 1 - stackIndex * 0.1,
                    y: stackIndex * 20,
                    z: -stackIndex * 50,
                    opacity: stackIndex === 0 ? 1 : 0.6 - stackIndex * 0.15
                  }}
                  exit={{ 
                    scale: 0.6,
                    y: -100,
                    opacity: 0
                  }}
                  transition={{ 
                    duration: 0.4,
                    type: "spring",
                    stiffness: 200,
                    damping: 25
                  }}
                  className={`absolute w-80 h-[480px] ${stackIndex === 0 ? 'cursor-default' : 'cursor-pointer'}`}
                  style={{ 
                    zIndex: 20 - stackIndex,
                    transformStyle: 'preserve-3d',
                    transform: `translateZ(${-stackIndex * 50}px)`
                  }}
                  onClick={() => stackIndex > 0 && navigate('next')}
                  whileHover={stackIndex === 0 ? {} : { scale: 1 - stackIndex * 0.1 + 0.02 }}
                >
                  <div className={`relative w-full h-full rounded-xl overflow-hidden ${
                    stackIndex === 0 
                      ? 'shadow-2xl border-2 border-cyan-400/50' 
                      : 'shadow-lg border border-white/20'
                  }`}>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    
                    {/* Overlay for stacked cards */}
                    {stackIndex > 0 && (
                      <div className="absolute inset-0 bg-black/40" />
                    )}

                    {/* Project Info - Only show for front card */}
                    {stackIndex === 0 && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40">
                        {/* Top Info */}
                        <div className="absolute top-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-mono">
                              {project.genre}
                            </span>
                            <span className={`text-sm font-bold ${getDifficultyColor(project.difficulty)}`}>
                              {project.difficulty}
                            </span>
                          </div>
                        </div>

                        {/* Bottom Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <div className="space-y-4">
                            <div>
                              <h2 className="text-2xl font-bold text-white mb-1">{project.title}</h2>
                              <p className="text-lg text-cyan-300">{project.subtitle}</p>
                            </div>
                            
                            <p className="text-sm text-gray-300 line-clamp-2">{project.description}</p>
                            
                            {/* Stats */}
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-4">
                                <span className="text-green-400">✓ {project.completion}</span>
                                <span className="text-gray-400">{project.year}</span>
                              </div>
                              <div className="text-yellow-400">
                                ★ COMPLETED
                              </div>
                            </div>

                            {/* Technologies */}
                            <div className="flex gap-2 flex-wrap">
                              {project.technologies.slice(0, 3).map((tech, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-white/10 rounded text-xs border border-white/20"
                                >
                                  {tech}
                                </span>
                              ))}
                              {project.technologies.length > 3 && (
                                <span className="px-2 py-1 bg-white/10 rounded text-xs border border-white/20">
                                  +{project.technologies.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Active Indicator */}
                        <div className="absolute top-1/2 -right-4 -translate-y-1/2">
                          <div className="w-2 h-16 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full shadow-lg">
                            <div className="w-2 h-4 bg-white rounded-full animate-pulse" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Stack Number for background cards */}
                    {stackIndex > 0 && (
                      <div className="absolute top-4 right-4">
                        <div className="w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white text-sm font-mono">
                          +{stackIndex}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Side Navigation Hints */}
          <motion.button
            onClick={() => navigate('prev')}
            className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full border border-white/30 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300 z-30"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ←
          </motion.button>

          <motion.button
            onClick={() => navigate('next')}
            className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full border border-white/30 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300 z-30"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            →
          </motion.button>
        </div>
      </div>

      {/* Action Button */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg"
        >
          ACCESS PROJECT
        </motion.button>
      </div>

      {/* Bottom UI */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-black/50 to-transparent p-6">
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-400 font-mono">
            SCROLL: BROWSE ARCHIVES • ENTER: ACCESS PROJECT
          </div>
          
          <div className="flex gap-1">
            {portfolioProjects.map((_, index) => (
              <div
                key={index}
                className={`h-1 transition-all duration-300 ${
                  index === currentIndex 
                    ? 'w-8 bg-cyan-400' 
                    : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div className="absolute inset-0 z-40"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') navigate('prev')
          if (e.key === 'ArrowRight') navigate('next')
        }}
      />
    </div>
  )
}




