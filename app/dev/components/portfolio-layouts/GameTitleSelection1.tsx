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
    description: "A complete e-commerce ecosystem with AI recommendations and seamless payments.",
    image: "/api/placeholder/800/600",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    rating: "★★★★★",
    status: "Completed"
  },
  {
    id: 2,
    title: "Brand Renaissance",
    subtitle: "Visual Identity System",
    genre: "Design",
    year: "2024", 
    description: "Comprehensive brand overhaul that elevated startup recognition.",
    image: "/api/placeholder/800/600",
    technologies: ["Figma", "Illustrator", "After Effects"],
    rating: "★★★★★",
    status: "Completed"
  },
  {
    id: 3,
    title: "Wellness Revolution",
    subtitle: "Fitness Tracking App",
    genre: "Mobile Development",
    year: "2024",
    description: "AI-powered fitness platform with social features and gamification.",
    image: "/api/placeholder/800/600",
    technologies: ["React Native", "Firebase", "ML"],
    rating: "★★★★☆",
    status: "Completed"
  },
  {
    id: 4,
    title: "Data Visualization Hub",
    subtitle: "Analytics Dashboard",
    genre: "Data Science",
    year: "2023",
    description: "Interactive dashboard for complex data visualization and insights.",
    image: "/api/placeholder/800/600",
    technologies: ["D3.js", "Python", "PostgreSQL"],
    rating: "★★★★★",
    status: "Completed"
  }
]

export function GameTitleSelection1() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isNavigating, setIsNavigating] = useState(false)

  const navigate = (direction: 'next' | 'prev') => {
    if (isNavigating) return
    
    setIsNavigating(true)
    
    if (direction === 'next') {
      setCurrentIndex((prev) => (prev + 1) % portfolioProjects.length)
    } else {
      setCurrentIndex((prev) => (prev - 1 + portfolioProjects.length) % portfolioProjects.length)
    }
    
    setTimeout(() => setIsNavigating(false), 300)
  }

  const getPrevIndex = () => (currentIndex - 1 + portfolioProjects.length) % portfolioProjects.length
  const getNextIndex = () => (currentIndex + 1) % portfolioProjects.length

  const currentProject = portfolioProjects[currentIndex]
  const prevProject = portfolioProjects[getPrevIndex()]
  const nextProject = portfolioProjects[getNextIndex()]

  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #6366f1 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      {/* Game Title Selection Header */}
      <div className="absolute top-8 left-8 right-8 z-20">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">SELECT PROJECT</h1>
          <div className="text-sm text-gray-400">Choose a project to explore</div>
        </div>
      </div>

      {/* Main Selection Area */}
      <div className="flex items-center justify-center h-full px-8 py-20">
        <div className="relative w-full max-w-7xl">
          
          {/* Previous Project (Left Side) */}
          <motion.div
            key={`prev-${getPrevIndex()}`}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 0.6, x: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-80 cursor-pointer z-10"
            onClick={() => navigate('prev')}
            whileHover={{ scale: 1.05, opacity: 0.8 }}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden">
              <img 
                src={prevProject.image} 
                alt={prevProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-black/60" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg font-semibold truncate">{prevProject.title}</h3>
                <p className="text-sm text-gray-300 truncate">{prevProject.genre}</p>
              </div>
              <div className="absolute top-4 left-4">
                <span className="text-2xl">←</span>
              </div>
            </div>
          </motion.div>

          {/* Current Project (Center) */}
          <motion.div
            key={`current-${currentIndex}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
            className="mx-auto w-96 h-[500px] relative z-20"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border-2 border-white/20">
              <img 
                src={currentProject.image} 
                alt={currentProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              
              {/* Project Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="space-y-3">
                  <div>
                    <h2 className="text-2xl font-bold">{currentProject.title}</h2>
                    <p className="text-lg text-gray-300">{currentProject.subtitle}</p>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="px-3 py-1 bg-white/20 rounded-full">{currentProject.genre}</span>
                    <span className="text-gray-300">{currentProject.year}</span>
                  </div>
                  
                  <p className="text-sm text-gray-200 line-clamp-2">{currentProject.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400">{currentProject.rating}</span>
                    <span className="text-green-400 text-sm">{currentProject.status}</span>
                  </div>
                </div>
              </div>

              {/* Selection Indicator */}
              <div className="absolute top-4 right-4">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center border-2 border-white">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
              </div>
            </div>

            {/* Action Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 px-8 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Project
            </motion.button>
          </motion.div>

          {/* Next Project (Right Side) */}
          <motion.div
            key={`next-${getNextIndex()}`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 0.6, x: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-80 cursor-pointer z-10"
            onClick={() => navigate('next')}
            whileHover={{ scale: 1.05, opacity: 0.8 }}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden">
              <img 
                src={nextProject.image} 
                alt={nextProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/60" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg font-semibold truncate">{nextProject.title}</h3>
                <p className="text-sm text-gray-300 truncate">{nextProject.genre}</p>
              </div>
              <div className="absolute top-4 right-4">
                <span className="text-2xl">→</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-8 left-8 right-8 z-20">
        <div className="flex items-center justify-between">
          
          {/* Project Counter */}
          <div className="text-sm text-gray-400">
            {currentIndex + 1} / {portfolioProjects.length}
          </div>

          {/* Navigation Dots */}
          <div className="flex gap-2">
            {portfolioProjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-white scale-125' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex gap-4 text-sm text-gray-400">
            <span>← → Navigate</span>
            <span>Enter to Select</span>
          </div>
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div className="absolute inset-0 z-30"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') navigate('prev')
          if (e.key === 'ArrowRight') navigate('next')
        }}
      />
    </div>
  )
}



