"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack e-commerce solution with modern React architecture, secure payment processing, and real-time inventory management. Built for scalability and performance.",
    image: "/api/placeholder/800/500",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
    status: "Live",
    year: "2024",
    gradient: "from-blue-500/30 to-blue-700/30"
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design",
    description: "Complete visual identity redesign including logo development, color systems, typography guidelines, and comprehensive brand documentation for a growing tech company.",
    image: "/api/placeholder/800/500",
    technologies: ["Figma", "Illustrator", "Photoshop", "InDesign"],
    status: "Completed",
    year: "2024",
    gradient: "from-purple-500/30 to-purple-700/30"
  },
  {
    id: 3,
    title: "Fitness Tracking App",
    category: "Mobile Development",
    description: "Cross-platform mobile application for fitness tracking with social features, workout planning, and nutritional guidance. Built with React Native for iOS and Android.",
    image: "/api/placeholder/800/500",
    technologies: ["React Native", "Firebase", "Redux", "HealthKit"],
    status: "In Development",
    year: "2024",
    gradient: "from-green-500/30 to-green-700/30"
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Interactive business intelligence dashboard featuring real-time data visualization, custom reporting, and automated insights for data-driven decision making.",
    image: "/api/placeholder/800/500",
    technologies: ["D3.js", "Python", "PostgreSQL", "Docker"],
    status: "Live",
    year: "2023",
    gradient: "from-orange-500/30 to-orange-700/30"
  },
  {
    id: 5,
    title: "Portfolio Website",
    category: "Web Design",
    description: "Orbital navigation portfolio with PS2-inspired aesthetics, smooth animations, and responsive design. Features custom SVG graphics and advanced motion effects.",
    image: "/api/placeholder/800/500",
    technologies: ["Next.js", "Tailwind", "Framer Motion", "SVG"],
    status: "Live",
    year: "2024",
    gradient: "from-cyan-500/30 to-cyan-700/30"
  },
  {
    id: 6,
    title: "AI Chat Assistant",
    category: "Machine Learning",
    description: "Intelligent conversational AI with natural language processing, context awareness, and integration capabilities. Built with modern ML frameworks and APIs.",
    image: "/api/placeholder/800/500",
    technologies: ["Python", "OpenAI", "FastAPI", "Docker"],
    status: "Beta",
    year: "2024",
    gradient: "from-pink-500/30 to-pink-700/30"
  }
]

export function CarouselSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [direction, setDirection] = useState(1)

  const currentProject = portfolioProjects[currentSlide]

  const nextSlide = () => {
    setDirection(1)
    setCurrentSlide((prev) => (prev + 1) % portfolioProjects.length)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentSlide((prev) => (prev - 1 + portfolioProjects.length) % portfolioProjects.length)
  }

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
  }

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [currentSlide, isAutoPlay])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    })
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h3 className="font-orbitron text-2xl font-bold text-white mb-4">
          Portfolio Carousel
        </h3>
        <p className="text-white/70">Navigate through featured projects with smooth transitions</p>
      </motion.div>

      {/* Main Carousel */}
      <div className="relative w-full max-w-5xl">
        {/* Carousel Container */}
        <div className="relative h-96 bg-white/5 rounded-xl border border-white/10 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(45deg, rgba(175, 191, 216, 0.1) 25%, transparent 25%),
                linear-gradient(-45deg, rgba(175, 191, 216, 0.1) 25%, transparent 25%)
              `,
              backgroundSize: '20px 20px'
            }} />
          </div>

          {/* Slide Content */}
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.4 }
              }}
              className="absolute inset-0 flex"
            >
              {/* Project Image */}
              <div className="w-1/2 relative">
                <div className={`w-full h-full bg-gradient-to-br ${currentProject.gradient} relative`}>
                  <img 
                    src={currentProject.image} 
                    alt={currentProject.title}
                    className="w-full h-full object-cover opacity-80"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  
                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/50" />
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs px-3 py-1 rounded-full font-orbitron font-bold border ${
                      currentProject.status === 'Live' ? 'bg-green-500/80 text-white border-green-400' :
                      currentProject.status === 'Completed' ? 'bg-blue-500/80 text-white border-blue-400' :
                      currentProject.status === 'In Development' ? 'bg-yellow-500/80 text-black border-yellow-400' :
                      'bg-purple-500/80 text-white border-purple-400'
                    }`}>
                      {currentProject.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="w-1/2 p-8 flex flex-col justify-center bg-white/10 backdrop-blur-sm">
                <span className="text-brand-sky-light text-sm font-orbitron font-semibold mb-2">
                  {currentProject.category}
                </span>
                
                <h2 className="text-white font-orbitron font-bold text-3xl mb-4 leading-tight">
                  {currentProject.title}
                </h2>
                
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  {currentProject.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-white font-orbitron font-semibold text-sm mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-brand-sky-light/20 text-brand-sky-light text-xs px-3 py-1 rounded-full border border-brand-sky-light/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex justify-between items-center text-sm mb-6">
                  <span className="text-white/60">Year: <span className="text-white">{currentProject.year}</span></span>
                  <span className="text-white/60">Project #{currentSlide + 1}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-4 py-3 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors"
                  >
                    View Project
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-3 bg-white/20 text-white rounded-lg font-orbitron font-semibold border border-white/40 hover:bg-white/30 transition-colors"
                  >
                    Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <motion.button
            onClick={prevSlide}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full border border-white/30 text-white text-xl transition-all duration-300 z-10"
          >
            ←
          </motion.button>
          
          <motion.button
            onClick={nextSlide}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full border border-white/30 text-white text-xl transition-all duration-300 z-10"
          >
            →
          </motion.button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-3 mt-6">
          {portfolioProjects.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-brand-sky-light scale-125' : 'bg-white/30 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Auto-play Control */}
        <div className="flex justify-center mt-4">
          <motion.button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-lg font-orbitron text-sm border transition-all duration-300 ${
              isAutoPlay 
                ? 'bg-brand-sky-light/20 text-brand-sky-light border-brand-sky-light/40 hover:bg-brand-sky-light/30' 
                : 'bg-white/20 text-white border-white/40 hover:bg-white/30'
            }`}
          >
            {isAutoPlay ? 'Pause Auto-play' : 'Start Auto-play'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}