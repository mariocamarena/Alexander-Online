"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Revolution",
    subtitle: "Next-Generation Online Shopping",
    description: "A complete e-commerce ecosystem built with cutting-edge technology. Features real-time inventory, AI recommendations, and seamless payments that transformed online retail.",
    image: "/api/placeholder/1200/600",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "AI/ML"],
    metrics: {
      improvement: "250% revenue increase",
      scale: "1000+ daily transactions", 
      performance: "99.9% uptime"
    },
    testimonial: "This platform transformed our business completely.",
    client: "Tech Startup CEO",
    year: "2024"
  },
  {
    id: 2,
    title: "Brand Renaissance", 
    subtitle: "Visual Identity Transformation",
    description: "A comprehensive brand overhaul that elevated a startup from obscurity to industry recognition with innovative design and strategic positioning.",
    image: "/api/placeholder/1200/600",
    technologies: ["Figma", "Illustrator", "After Effects"],
    metrics: {
      improvement: "300% brand recognition",
      scale: "$2M Series A funding",
      performance: "Award-winning design"
    },
    testimonial: "The new brand identity opened doors we never thought possible.",
    client: "Startup Founder",
    year: "2024"
  },
  {
    id: 3,
    title: "Wellness Revolution",
    subtitle: "Fitness Tracking Reimagined", 
    description: "A mobile fitness platform that creates lasting lifestyle changes through social features, gamification, and AI coaching.",
    image: "/api/placeholder/1200/600",
    technologies: ["React Native", "Firebase", "HealthKit", "ML"],
    metrics: {
      improvement: "4.8-star rating",
      scale: "50,000+ active users",
      performance: "Featured by Apple"
    },
    testimonial: "Users tell us this app changed their lives.",
    client: "Health Tech Company",
    year: "2024"
  }
]

export function DistinctCarousel() {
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

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(nextSlide, 7000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0
    })
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Hero Carousel */}
      <div className="relative h-full">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 }
            }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={currentProject.image} 
                alt={currentProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Project Details */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Titles */}
                  <div>
                    <h1 className="text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                      {currentProject.title}
                    </h1>
                    <h2 className="text-xl lg:text-2xl text-gray-300 font-light">
                      {currentProject.subtitle}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="text-lg text-gray-200 leading-relaxed max-w-2xl">
                    {currentProject.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(currentProject.metrics).map(([key, value], index) => (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                      >
                        <div className="text-2xl font-bold text-white mb-1">{value}</div>
                        <div className="text-sm text-gray-400 capitalize">{key}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    onMouseEnter={() => setIsAutoPlay(false)}
                    onMouseLeave={() => setIsAutoPlay(true)}
                  >
                    Explore Case Study
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.button>
                </motion.div>

                {/* Project Info Panel */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Technologies */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                    <h3 className="text-xl font-semibold mb-4">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white/10 rounded-full text-sm border border-white/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                    <blockquote className="text-lg italic text-gray-200 mb-4">
                      "{currentProject.testimonial}"
                    </blockquote>
                    <cite className="text-sm text-gray-400">— {currentProject.client}</cite>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="absolute bottom-8 left-8 right-8 z-20">
          <div className="flex items-center justify-between">
            
            {/* Slide Indicators */}
            <div className="flex gap-3">
              {portfolioProjects.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-white scale-125' 
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onMouseEnter={() => setIsAutoPlay(false)}
                  onMouseLeave={() => setIsAutoPlay(true)}
                />
              ))}
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-4">
              <motion.button
                onClick={prevSlide}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full border border-white/30 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300"
                onMouseEnter={() => setIsAutoPlay(false)}
                onMouseLeave={() => setIsAutoPlay(true)}
              >
                ←
              </motion.button>
              
              <motion.button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-300 ${
                  isAutoPlay 
                    ? 'bg-white/10 text-white border-white/30 hover:bg-white/20' 
                    : 'bg-white text-black border-white hover:bg-gray-100'
                }`}
              >
                {isAutoPlay ? 'Pause' : 'Play'}
              </motion.button>
              
              <motion.button
                onClick={nextSlide}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full border border-white/30 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-300"
                onMouseEnter={() => setIsAutoPlay(false)}
                onMouseLeave={() => setIsAutoPlay(true)}
              >
                →
              </motion.button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 z-20">
          <motion.div
            className="h-full bg-white"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 7, ease: "linear" }}
            key={currentSlide}
          />
        </div>
      </div>
    </div>
  )
}



