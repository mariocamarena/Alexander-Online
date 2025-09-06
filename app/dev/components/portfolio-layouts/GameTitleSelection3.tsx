"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Revolution",
    subtitle: "Next-Gen Shopping Platform",
    category: "WEB DEVELOPMENT",
    year: "2024",
    description: "A complete e-commerce ecosystem with AI recommendations, real-time inventory management, and seamless payment processing that transformed online retail experience.",
    image: "/api/placeholder/800/600",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AI/ML"],
    status: "LEGENDARY",
    achievement: "Revenue +250%"
  },
  {
    id: 2,
    title: "Brand Renaissance",
    subtitle: "Visual Identity System",
    category: "DESIGN & BRANDING",
    year: "2024", 
    description: "Comprehensive brand overhaul that elevated startup recognition with innovative design strategies and cohesive visual language across all touchpoints.",
    image: "/api/placeholder/800/600",
    technologies: ["Figma", "Illustrator", "After Effects", "Photoshop"],
    status: "EPIC",
    achievement: "Recognition +300%"
  },
  {
    id: 3,
    title: "Wellness Revolution",
    subtitle: "Fitness Tracking App",
    category: "MOBILE DEVELOPMENT",
    year: "2024",
    description: "AI-powered fitness platform with social features and gamification elements that creates lasting lifestyle changes through innovative user engagement.",
    image: "/api/placeholder/800/600",
    technologies: ["React Native", "Firebase", "HealthKit", "ML"],
    status: "RARE",
    achievement: "50K+ Users"
  },
  {
    id: 4,
    title: "Data Visualization Hub",
    subtitle: "Analytics Dashboard",
    category: "DATA SCIENCE",
    year: "2023",
    description: "Interactive dashboard for complex data visualization and insights with real-time processing capabilities and intuitive user interface design.",
    image: "/api/placeholder/800/600",
    technologies: ["D3.js", "Python", "PostgreSQL", "Docker"],
    status: "EPIC",
    achievement: "Real-time Analytics"
  },
  {
    id: 5,
    title: "Neural Network Engine",
    subtitle: "AI Processing System",
    category: "MACHINE LEARNING",
    year: "2023",
    description: "Custom neural network implementation for specialized AI processing and model training with optimized performance and scalable architecture.",
    image: "/api/placeholder/800/600",
    technologies: ["TensorFlow", "Python", "CUDA", "Docker"],
    status: "LEGENDARY",
    achievement: "99.2% Accuracy"
  }
]

export function GameTitleSelection3() {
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
    
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const getPrevIndex = () => (currentIndex - 1 + portfolioProjects.length) % portfolioProjects.length
  const getNextIndex = () => (currentIndex + 1) % portfolioProjects.length

  const currentProject = portfolioProjects[currentIndex]
  const prevProject = portfolioProjects[getPrevIndex()]
  const nextProject = portfolioProjects[getNextIndex()]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'LEGENDARY': return 'from-yellow-400 to-orange-500'
      case 'EPIC': return 'from-purple-400 to-pink-500'
      case 'RARE': return 'from-blue-400 to-cyan-500'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  return (
    <div className="w-full h-full bg-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-gray-900 to-black" />
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, #8b5cf6 0%, transparent 50%)",
              "radial-gradient(circle at 50% 20%, #ef4444 0%, transparent 50%)",
              "radial-gradient(circle at 50% 80%, #10b981 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Top HUD */}
      <div className="absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center justify-between p-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              PROJECT SELECTOR
            </h1>
            <p className="text-gray-400 font-mono text-sm">Choose your next mission</p>
          </div>
          <div className="text-right font-mono">
            <div className="text-2xl font-bold">{currentIndex + 1}/{portfolioProjects.length}</div>
            <div className="text-xs text-gray-500">MISSION INDEX</div>
          </div>
        </div>
      </div>

      {/* Main Split Screen Layout */}
      <div className="grid grid-cols-12 h-full pt-20 pb-16">
        
        {/* Previous Project (Left Panel) */}
        <motion.div
          key={`prev-${getPrevIndex()}`}
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="col-span-3 relative cursor-pointer group"
          onClick={() => navigate('prev')}
        >
          <div className="h-full bg-gradient-to-r from-transparent to-black/50 flex items-center">
            <div className="w-full h-4/5 relative">
              <img 
                src={prevProject.image} 
                alt={prevProject.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-black/60" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-lg font-bold truncate">{prevProject.title}</h3>
                <p className="text-sm text-gray-400 truncate">{prevProject.category}</p>
                <div className="text-xs text-gray-500 mt-2">PREVIOUS</div>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 left-4">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                  ←
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Current Project (Center Panel) */}
        <motion.div
          key={`current-${currentIndex}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
          className="col-span-6 relative"
        >
          <div className="h-full flex flex-col">
            {/* Main Image */}
            <div className="flex-1 relative">
              <img 
                src={currentProject.image} 
                alt={currentProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              
              {/* Overlay with project details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40">
                
                {/* Top Badge */}
                <div className="absolute top-6 left-6 right-6">
                  <div className="flex items-center justify-between">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r ${getStatusColor(currentProject.status)} text-white`}>
                      {currentProject.status}
                    </span>
                    <span className="px-3 py-1 bg-black/50 rounded-full text-xs text-gray-300 backdrop-blur-sm">
                      {currentProject.year}
                    </span>
                  </div>
                </div>

                {/* Center Selection Indicator */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 border-4 border-white rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <div className="w-6 h-6 bg-white rounded-full" />
                  </motion.div>
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-3xl font-bold mb-2">{currentProject.title}</h2>
                      <h3 className="text-xl text-gray-300 mb-2">{currentProject.subtitle}</h3>
                      <p className="text-sm text-cyan-400 font-mono">{currentProject.category}</p>
                    </div>
                    
                    <p className="text-gray-200 leading-relaxed line-clamp-3">{currentProject.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-green-400 font-bold">{currentProject.achievement}</div>
                      <div className="flex gap-2">
                        {currentProject.technologies.slice(0, 3).map((tech, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-white/10 rounded text-xs border border-white/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Project (Right Panel) */}
        <motion.div
          key={`next-${getNextIndex()}`}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="col-span-3 relative cursor-pointer group"
          onClick={() => navigate('next')}
        >
          <div className="h-full bg-gradient-to-l from-transparent to-black/50 flex items-center">
            <div className="w-full h-4/5 relative">
              <img 
                src={nextProject.image} 
                alt={nextProject.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/60" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-lg font-bold truncate">{nextProject.title}</h3>
                <p className="text-sm text-gray-400 truncate">{nextProject.category}</p>
                <div className="text-xs text-gray-500 mt-2">NEXT</div>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 right-4">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                  →
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-black/80 to-transparent">
        <div className="p-6">
          <div className="flex items-center justify-between">
            
            {/* Progress Indicators */}
            <div className="flex gap-2">
              {portfolioProjects.map((_, index) => (
                <motion.div
                  key={index}
                  className={`h-1 transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-12 bg-gradient-to-r from-cyan-400 to-blue-500' 
                      : 'w-3 bg-white/30'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>

            {/* Center Action Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 shadow-lg"
            >
              LAUNCH PROJECT
            </motion.button>

            {/* Controls */}
            <div className="text-right text-xs text-gray-400 font-mono space-y-1">
              <div>← → NAVIGATE</div>
              <div>ENTER SELECT</div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div className="absolute inset-0 z-50"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') navigate('prev')
          if (e.key === 'ArrowRight') navigate('next')
        }}
      />
    </div>
  )
}




