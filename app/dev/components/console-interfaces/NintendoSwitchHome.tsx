"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    thumbnail: "/api/placeholder/200/150",
    lastUpdated: "Today",
    progress: 100,
    featured: true
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design", 
    thumbnail: "/api/placeholder/200/150",
    lastUpdated: "Yesterday",
    progress: 100,
    featured: true
  },
  {
    id: 3,
    title: "Mobile Fitness App",
    category: "Mobile Development",
    thumbnail: "/api/placeholder/200/150",
    lastUpdated: "2 days ago",
    progress: 85,
    featured: true
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    category: "Data Science",
    thumbnail: "/api/placeholder/200/150",
    lastUpdated: "3 days ago",
    progress: 90,
    featured: false
  },
  {
    id: 5,
    title: "Portfolio Website",
    category: "Web Design",
    thumbnail: "/api/placeholder/200/150",
    lastUpdated: "1 week ago",
    progress: 100,
    featured: false
  },
  {
    id: 6,
    title: "Chat Assistant",
    category: "AI Development",
    thumbnail: "/api/placeholder/200/150",
    lastUpdated: "2 weeks ago", 
    progress: 75,
    featured: false
  }
]

export function NintendoSwitchHome() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const displayProject = selectedProject ? portfolioProjects.find(p => p.id === selectedProject) : null
  const featuredProjects = portfolioProjects.filter(p => p.featured)
  const allProjects = portfolioProjects

  return (
    <div className="w-full min-h-[500px] bg-gradient-to-br from-brand-periwinkle/20 via-transparent to-brand-sky-light/20 relative overflow-hidden p-6">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(175, 191, 216, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(175, 191, 216, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }} />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h3 className="font-orbitron text-xl font-bold text-brand-sky-light mb-2">
          Horizontal Tiles
        </h3>
        <p className="text-brand-sky-dark text-sm">Modern tile-based project display</p>
      </motion.div>

      {/* Featured Projects Section */}
      <div className="mb-8">
        <h4 className="text-brand-sky-light font-orbitron font-semibold mb-4 flex items-center gap-2">
          ⭐ Featured Projects
        </h4>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex-shrink-0 w-48 cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                selectedProject === project.id
                  ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30'
                  : 'hover:ring-1 hover:ring-brand-sky-dark/50'
              }`}
              onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
              whileHover={{ y: -5 }}
              style={{
                animation: selectedProject === project.id ? 'float-glow-gentle 3s ease-in-out infinite' : undefined
              }}
            >
              {/* Project Tile */}
              <div className="bg-gradient-to-br from-brand-slate/10 to-brand-mauve/10 backdrop-blur-sm border border-brand-sky-dark/30">
                {/* Thumbnail */}
                <div className="aspect-[4/3] bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 relative">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  
                  {/* Progress Badge */}
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs">
                    <span className={`font-orbitron ${project.progress === 100 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {project.progress}%
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-3">
                  <h5 className="text-brand-sky-light font-orbitron font-bold text-sm leading-tight mb-1">{project.title}</h5>
                  <p className="text-brand-sky-dark text-xs mb-2">{project.category}</p>
                  <p className="text-brand-mauve text-xs">Updated {project.lastUpdated}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* All Projects Grid */}
      <div className="mb-8">
        <h4 className="text-brand-sky-light font-orbitron font-semibold mb-4 flex items-center gap-2">
          📁 All Projects
        </h4>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {allProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                selectedProject === project.id
                  ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30'
                  : 'hover:ring-1 hover:ring-brand-sky-dark/50'
              }`}
              onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
              whileHover={{ scale: 1.05 }}
              style={{
                animation: selectedProject === project.id ? 'float-glow-gentle 3s ease-in-out infinite' : undefined
              }}
            >
              {/* Small Project Tile */}
              <div className="bg-gradient-to-br from-brand-slate/10 to-brand-mauve/10 backdrop-blur-sm border border-brand-sky-dark/30">
                {/* Thumbnail */}
                <div className="aspect-square bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 relative">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>

                {/* Project Name */}
                <div className="p-2">
                  <h6 className="text-brand-sky-light font-orbitron font-bold text-xs leading-tight truncate">{project.title}</h6>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details */}
      <AnimatePresence>
        {displayProject && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-brand-slate/10 backdrop-blur-sm rounded-lg border border-brand-sky-light/20 p-6"
            style={{ animation: 'float-glow-gentle 4s ease-in-out infinite' }}
          >
            <div className="flex gap-6">
              {/* Project Image */}
              <div className="w-48 aspect-video bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 rounded-lg overflow-hidden border border-brand-sky-dark/30 flex-shrink-0">
                <img 
                  src={displayProject.thumbnail} 
                  alt={displayProject.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>

              {/* Project Info */}
              <div className="flex-1">
                <h4 className="text-brand-sky-light font-orbitron font-bold text-lg mb-2">{displayProject.title}</h4>
                <p className="text-brand-sky-dark mb-3">{displayProject.category}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-brand-mauve">Last Updated:</span>
                    <div className="text-brand-sky-light">{displayProject.lastUpdated}</div>
                  </div>
                  <div>
                    <span className="text-brand-mauve">Progress:</span>
                    <div className={`font-orbitron ${displayProject.progress === 100 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {displayProject.progress}%
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors"
                  >
                    Launch Project
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-brand-mauve/20 text-brand-mauve rounded-lg font-orbitron font-semibold border border-brand-mauve/40 hover:bg-brand-mauve/30 transition-colors"
                  >
                    More Info
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}