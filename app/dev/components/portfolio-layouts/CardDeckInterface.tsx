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
    status: "Live",
    year: "2024"
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design",
    description: "Complete visual rebrand including logo design, color palette, and brand guidelines",
    image: "/api/placeholder/400/300",
    technologies: ["Figma", "Illustrator", "Photoshop"],
    status: "Completed",
    year: "2024"
  },
  {
    id: 3,
    title: "Mobile Fitness App",
    category: "Mobile Development",
    description: "Cross-platform fitness tracking with social features and real-time analytics",
    image: "/api/placeholder/400/300",
    technologies: ["React Native", "Firebase", "Redux"],
    status: "In Development",
    year: "2024"
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Real-time business intelligence dashboard with interactive charts and reports",
    image: "/api/placeholder/400/300",
    technologies: ["D3.js", "Python", "PostgreSQL"],
    status: "Live",
    year: "2023"
  },
  {
    id: 5,
    title: "Portfolio Website",
    category: "Web Design",
    description: "Orbital navigation portfolio with PS2-inspired aesthetics and smooth animations",
    image: "/api/placeholder/400/300",
    technologies: ["Next.js", "Tailwind", "Framer Motion"],
    status: "Live",
    year: "2024"
  },
  {
    id: 6,
    title: "AI Chat Assistant",
    category: "AI Development",
    description: "Intelligent chatbot with natural language processing and contextual responses",
    image: "/api/placeholder/400/300",
    technologies: ["Python", "OpenAI", "FastAPI"],
    status: "Beta",
    year: "2024"
  }
]

export function CardDeckInterface() {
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
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h3 className="font-orbitron text-2xl font-bold text-white mb-4">
            Portfolio Card Deck
          </h3>
          <p className="text-white/70">Navigate through projects like a deck of cards</p>
        </motion.div>

        <div className="flex items-center justify-center gap-12">
          {/* Card Stack */}
          <div className="relative w-96 h-80">
            {portfolioProjects.map((project, index) => {
              const position = (index - deckPosition + portfolioProjects.length) % portfolioProjects.length
              const isActive = position === 0
              const isNext = position === 1
              const isPrev = position === portfolioProjects.length - 1

              return (
                <motion.div
                  key={project.id}
                  className={`absolute w-full h-full cursor-pointer ${
                    isActive ? 'z-30' : isNext ? 'z-20' : isPrev ? 'z-10' : 'z-0'
                  }`}
                  style={{
                    opacity: position <= 2 || position >= portfolioProjects.length - 1 ? 1 : 0
                  }}
                  animate={{
                    x: position === 0 ? 0 : position === 1 ? 30 : position === portfolioProjects.length - 1 ? -30 : 0,
                    y: position === 0 ? 0 : position === 1 ? 10 : position === portfolioProjects.length - 1 ? 10 : 0,
                    scale: position === 0 ? 1 : 0.9,
                    rotateY: position === 0 ? 0 : position === 1 ? -15 : position === portfolioProjects.length - 1 ? 15 : 0
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  onClick={() => isActive && setSelectedCard(selectedCard === project.id ? null : project.id)}
                  whileHover={isActive ? { y: -10 } : {}}
                >
                  {/* Card */}
                  <div className={`w-full h-full bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 overflow-hidden ${
                    selectedCard === project.id ? 'ring-2 ring-brand-sky-light' : ''
                  }`}>
                    {/* Project Image */}
                    <div className="h-3/5 bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 relative">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      
                      {/* Status Badge */}
                      <div className="absolute top-3 right-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-orbitron font-bold ${
                          project.status === 'Live' ? 'bg-green-500/80 text-white' :
                          project.status === 'Completed' ? 'bg-blue-500/80 text-white' :
                          project.status === 'In Development' ? 'bg-yellow-500/80 text-black' :
                          'bg-purple-500/80 text-white'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="h-2/5 p-4 flex flex-col justify-between">
                      <div>
                        <h4 className="font-orbitron font-bold text-white text-lg leading-tight mb-1">
                          {project.title}
                        </h4>
                        <p className="text-brand-sky-light text-sm mb-2">{project.category}</p>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-brand-mauve text-xs">{project.year}</span>
                        <div className="text-white/60 text-xs">
                          {isActive ? 'Click to expand' : ''}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <motion.button
              onClick={prevCard}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full border border-white/30 text-white text-xl transition-all duration-300"
            >
              ↑
            </motion.button>
            
            <div className="text-center text-white/70 font-orbitron text-sm">
              {deckPosition + 1} / {portfolioProjects.length}
            </div>
            
            <motion.button
              onClick={nextCard}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full border border-white/30 text-white text-xl transition-all duration-300"
            >
              ↓
            </motion.button>
          </div>
        </div>

        {/* Project Details */}
        <AnimatePresence>
          {displayProject && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="mt-12 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-orbitron font-bold text-white text-xl mb-3">{displayProject.title}</h4>
                  <p className="text-white/80 text-sm mb-4">{displayProject.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-brand-mauve">Category:</span>
                      <span className="text-white">{displayProject.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-mauve">Status:</span>
                      <span className="text-white">{displayProject.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-mauve">Year:</span>
                      <span className="text-white">{displayProject.year}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-orbitron font-semibold text-white mb-3">Technologies</h5>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {displayProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-brand-sky-light/20 text-brand-sky-light text-xs px-3 py-1 rounded-full border border-brand-sky-light/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}