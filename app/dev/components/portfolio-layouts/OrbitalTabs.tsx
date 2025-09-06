"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioTabs = {
  featured: {
    name: "Featured",
    icon: "⭐",
    orbColor: "brand-sky-light",
    projects: [
      {
        id: 1,
        title: "E-Commerce Platform",
        category: "Web Development",
        description: "Full-stack React application with seamless shopping experience",
        image: "/api/placeholder/300/200",
        technologies: ["React", "Node.js", "MongoDB"]
      },
      {
        id: 2,
        title: "Brand Identity System", 
        category: "Graphic Design",
        description: "Complete visual rebrand with 300% recognition increase",
        image: "/api/placeholder/300/200",
        technologies: ["Figma", "Illustrator"]
      }
    ]
  },
  web: {
    name: "Web Development",
    icon: "🌐",
    orbColor: "brand-periwinkle",
    projects: [
      {
        id: 3,
        title: "Portfolio Website",
        category: "Web Design",
        description: "Orbital navigation portfolio with PS2-inspired aesthetics",
        image: "/api/placeholder/300/200",
        technologies: ["Next.js", "Tailwind", "Framer Motion"]
      },
      {
        id: 4,
        title: "SaaS Dashboard",
        category: "Web App",
        description: "Business intelligence platform with real-time data",
        image: "/api/placeholder/300/200",
        technologies: ["React", "D3.js", "PostgreSQL"]
      }
    ]
  },
  design: {
    name: "Design",
    icon: "🎨",
    orbColor: "brand-mauve",
    projects: [
      {
        id: 5,
        title: "Logo Collection",
        category: "Brand Design",
        description: "Various logo designs for different industries",
        image: "/api/placeholder/300/200",
        technologies: ["Illustrator", "Figma"]
      }
    ]
  }
}

type TabKey = keyof typeof portfolioTabs

export function OrbitalTabs() {
  const [activeTab, setActiveTab] = useState<TabKey>("featured")
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const currentTab = portfolioTabs[activeTab]
  const displayProject = selectedProject ? 
    Object.values(portfolioTabs).flatMap(tab => tab.projects).find(p => p.id === selectedProject) : 
    null

  return (
    <div className="w-full h-full flex flex-col p-8 relative">
      {/* Orbital Scanlines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="h-full w-full" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(175, 191, 216, 0.1) 3px, rgba(175, 191, 216, 0.1) 6px)',
        }} />
      </div>

      {/* Orbital Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          {/* Connection orbs showing we're still in the orbital system */}
          <div className="w-6 h-6 bg-gradient-to-br from-brand-sky-light/30 to-brand-periwinkle/30 rounded-full border border-brand-sky-light/40 backdrop-blur-sm" 
               style={{ animation: 'float-glow-gentle 3s ease-in-out infinite' }} />
          <h3 className="font-orbitron text-xl font-bold text-brand-sky-light">
            Portfolio Navigation
          </h3>
          <div className="w-6 h-6 bg-gradient-to-br from-brand-mauve/30 to-brand-slate/30 rounded-full border border-brand-mauve/40 backdrop-blur-sm"
               style={{ animation: 'float-glow-gentle 3s ease-in-out infinite 1s' }} />
        </div>
        <p className="text-brand-sky-dark text-sm">Organized project categories</p>
      </motion.div>

      {/* Orbital Tab Navigation - Orb-like tabs */}
      <div className="mb-8">
        <div className="flex justify-center gap-4 p-2 bg-gradient-to-r from-brand-slate/10 via-brand-periwinkle/5 to-brand-mauve/10 backdrop-blur-sm rounded-xl border border-brand-sky-light/20">
          {Object.entries(portfolioTabs).map(([key, tab]) => (
            <motion.button
              key={key}
              onClick={() => {
                setActiveTab(key as TabKey)
                setSelectedProject(null)
              }}
              className={`flex items-center gap-3 px-6 py-4 rounded-lg font-orbitron font-semibold transition-all duration-300 backdrop-blur-sm ${
                activeTab === key
                  ? 'bg-gradient-to-br from-brand-sky-light/20 to-brand-periwinkle/20 text-brand-sky-light border border-brand-sky-light/40 shadow-lg'
                  : 'text-brand-sky-dark hover:text-brand-sky-light hover:bg-brand-slate/10 border border-transparent'
              }`}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{
                animation: activeTab === key ? 'float-glow-gentle 3s ease-in-out infinite' : undefined
              }}
            >
              {/* Tab orb indicator */}
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center backdrop-blur-sm ${
                activeTab === key 
                  ? `bg-gradient-to-br from-${tab.orbColor}/20 to-brand-periwinkle/20 border-${tab.orbColor}/40` 
                  : 'bg-brand-slate/10 border-brand-sky-dark/30'
              }`}>
                <span className="text-sm">{tab.icon}</span>
              </div>
              
              <div className="text-left">
                <div className="text-sm">{tab.name}</div>
                <div className="text-xs opacity-70">{tab.projects.length} projects</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content - Maintains orbital aesthetic */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            {/* Tab Header with orbital styling */}
            <div className="flex items-center gap-4 mb-6 p-4 bg-gradient-to-r from-brand-slate/5 to-brand-mauve/5 backdrop-blur-sm rounded-lg border border-brand-sky-light/20">
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center bg-gradient-to-br from-${currentTab.orbColor}/20 to-brand-periwinkle/20 border-${currentTab.orbColor}/40 backdrop-blur-sm`}
                   style={{ animation: 'float-glow-gentle 3s ease-in-out infinite' }}>
                <span className="text-xl">{currentTab.icon}</span>
              </div>
              <div>
                <h4 className="font-orbitron font-bold text-brand-sky-light text-lg">{currentTab.name}</h4>
                <p className="text-brand-sky-dark text-sm">{currentTab.projects.length} projects in this category</p>
              </div>
            </div>

            {/* Projects Grid with orbital styling */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentTab.projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="cursor-pointer group"
                  onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                  whileHover={{ y: -5 }}
                >
                  <div className={`bg-gradient-to-br from-brand-slate/10 via-brand-periwinkle/5 to-brand-mauve/10 backdrop-blur-sm rounded-lg border border-brand-sky-light/20 overflow-hidden transition-all duration-300 ${
                    selectedProject === project.id ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30' : 'group-hover:border-brand-sky-light/40'
                  }`}
                  style={{
                    animation: selectedProject === project.id ? 'float-glow-gentle 3s ease-in-out infinite' : undefined
                  }}>
                    {/* Project Image */}
                    <div className="h-40 bg-gradient-to-br from-brand-periwinkle/20 to-brand-mauve/20 relative">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      
                      {/* Orbital glow overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Tech preview on hover */}
                      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.slice(0, 2).map((tech, techIndex) => (
                            <span key={techIndex} className="bg-brand-sky-light/20 text-brand-sky-light text-xs px-2 py-1 rounded border border-brand-sky-light/30 backdrop-blur-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-4">
                      <h5 className="font-orbitron font-bold text-brand-sky-light text-sm leading-tight mb-2">
                        {project.title}
                      </h5>
                      <p className="text-brand-sky-dark text-xs mb-2">{project.category}</p>
                      <p className="text-brand-sky-dark/80 text-xs line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Selected Project Details - Orbital styling */}
      <AnimatePresence>
        {displayProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-gradient-to-br from-brand-slate/10 via-brand-periwinkle/5 to-brand-mauve/10 backdrop-blur-sm rounded-lg border border-brand-sky-light/20 p-6"
            style={{ animation: 'float-glow-gentle 4s ease-in-out infinite' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Project Image */}
              <div className="md:col-span-1">
                <div className="aspect-video bg-gradient-to-br from-brand-periwinkle/20 to-brand-mauve/20 rounded-lg overflow-hidden border border-brand-sky-light/20">
                  <img 
                    src={displayProject.image} 
                    alt={displayProject.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="md:col-span-2">
                <h4 className="font-orbitron font-bold text-brand-sky-light text-xl mb-2">{displayProject.title}</h4>
                <p className="text-brand-sky-dark text-sm mb-2">{displayProject.category}</p>
                <p className="text-brand-sky-dark/80 text-sm mb-4">{displayProject.description}</p>

                <div className="mb-6">
                  <h5 className="text-brand-sky-light font-orbitron font-semibold mb-3">Technologies Used</h5>
                  <div className="flex flex-wrap gap-2">
                    {displayProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-brand-sky-light/20 text-brand-sky-light text-xs px-3 py-1 rounded-full border border-brand-sky-light/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors backdrop-blur-sm"
                >
                  View Project
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

