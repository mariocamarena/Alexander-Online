"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Sample portfolio data
const portfolioItems = [
  {
    id: 1,
    title: "Brand Identity System",
    client: "Tech Startup",
    category: "Branding",
    image: "/placeholder-400x300.jpg",
    description: "Complete brand identity including logo, typography, and color system.",
    year: "2024",
    tags: ["Logo Design", "Brand Guidelines", "Typography"]
  },
  {
    id: 2,
    title: "Mobile App Interface",
    client: "Healthcare Co.",
    category: "UI/UX",
    image: "/placeholder-400x300.jpg",
    description: "User-centered design for medical appointment booking application.",
    year: "2024",
    tags: ["Mobile Design", "User Research", "Prototyping"]
  },
  {
    id: 3,
    title: "E-commerce Platform",
    client: "Retail Brand",
    category: "Web Design",
    image: "/placeholder-400x300.jpg",
    description: "Modern shopping experience with intuitive navigation and checkout.",
    year: "2023",
    tags: ["E-commerce", "Web Design", "Conversion Optimization"]
  },
  {
    id: 4,
    title: "Magazine Layout",
    client: "Publishing House",
    category: "Print Design",
    image: "/placeholder-400x300.jpg",
    description: "Editorial design for quarterly design magazine featuring emerging artists.",
    year: "2023",
    tags: ["Editorial", "Typography", "Layout"]
  },
  {
    id: 5,
    title: "Packaging Design",
    client: "Artisan Foods",
    category: "Package Design",
    image: "/placeholder-400x300.jpg",
    description: "Sustainable packaging design for organic food products.",
    year: "2023",
    tags: ["Packaging", "Sustainability", "Brand Extension"]
  }
]

export function OrbitalCardDeck() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      rotateY: direction < 0 ? 45 : -45,
    }),
  }

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prevIndex) => {
      if (newDirection === 1) {
        return prevIndex === portfolioItems.length - 1 ? 0 : prevIndex + 1
      } else {
        return prevIndex === 0 ? portfolioItems.length - 1 : prevIndex - 1
      }
    })
  }

  const goToSlide = (index: number) => {
    const newDirection = index > currentIndex ? 1 : -1
    setDirection(newDirection)
    setCurrentIndex(index)
  }

  const currentItem = portfolioItems[currentIndex]

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Orbital Background Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="w-96 h-96 border border-cyan-500/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 border border-cyan-400/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-cyan-300/10 rounded-full"
          />
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-orbitron text-4xl font-bold mb-4 text-cyan-400"
        >
          Orbital Card Deck
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-cyan-200 max-w-2xl mx-auto mb-8"
        >
          Navigate through portfolio projects with an orbital-inspired card deck interface
        </motion.p>
      </div>

      {/* Main Card Display */}
      <div className="relative flex-1 flex items-center justify-center px-8">
        <div className="relative w-full max-w-4xl h-96 perspective-1000">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                rotateY: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x)

                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1)
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1)
                }
              }}
              className="absolute inset-0"
            >
              <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 rounded-xl border border-cyan-500/30 backdrop-blur-sm h-full flex overflow-hidden shadow-2xl">
                {/* Project Image */}
                <div className="w-1/2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20" />
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                    <div className="text-6xl text-cyan-400/50">🎨</div>
                  </div>
                  <div className="absolute top-4 left-4 bg-black/50 rounded-lg px-3 py-1">
                    <span className="text-cyan-400 text-sm font-mono">{currentItem.category}</span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="w-1/2 p-8 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <h2 className="font-orbitron text-2xl font-bold text-white mb-2">
                      {currentItem.title}
                    </h2>
                    <p className="text-cyan-400 text-lg mb-1">{currentItem.client}</p>
                    <p className="text-gray-400 text-sm mb-4">{currentItem.year}</p>
                    
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {currentItem.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {currentItem.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm border border-cyan-500/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                    >
                      View Project Details
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <motion.button
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => paginate(-1)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-full p-3 transition-all duration-300"
        >
          <div className="w-6 h-6 border-l-2 border-b-2 border-cyan-400 transform rotate-45" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => paginate(1)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 rounded-full p-3 transition-all duration-300"
        >
          <div className="w-6 h-6 border-r-2 border-b-2 border-cyan-400 transform -rotate-45" />
        </motion.button>
      </div>

      {/* Card Indicator Dots */}
      <div className="relative z-10 flex justify-center space-x-3 p-8">
        {portfolioItems.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            className={`w-3 h-3 rounded-full border border-cyan-500/50 transition-all duration-300 ${
              index === currentIndex
                ? "bg-cyan-400 shadow-lg shadow-cyan-400/50"
                : "bg-cyan-500/20 hover:bg-cyan-500/40"
            }`}
          />
        ))}
      </div>

      {/* Status Display */}
      <div className="absolute bottom-4 left-4 text-cyan-400/60 font-mono text-xs">
        PROJECT {currentIndex + 1} OF {portfolioItems.length}
      </div>
      
      <div className="absolute bottom-4 right-4 text-cyan-400/60 font-mono text-xs">
        ORBITAL NAVIGATION ACTIVE
      </div>
    </div>
  )
}

