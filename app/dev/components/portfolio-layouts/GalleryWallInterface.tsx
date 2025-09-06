"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Modern online store with advanced features",
    image: "/api/placeholder/400/600",
    aspectRatio: "portrait",
    featured: true,
    year: "2024"
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design",
    description: "Complete visual identity package",
    image: "/api/placeholder/600/400",
    aspectRatio: "landscape",
    featured: false,
    year: "2024"
  },
  {
    id: 3,
    title: "Mobile App UI",
    category: "UI/UX Design",
    description: "Fitness tracking interface design",
    image: "/api/placeholder/400/400",
    aspectRatio: "square",
    featured: true,
    year: "2024"
  },
  {
    id: 4,
    title: "Data Dashboard",
    category: "Web Development",
    description: "Analytics and reporting platform",
    image: "/api/placeholder/500/300",
    aspectRatio: "landscape",
    featured: false,
    year: "2023"
  },
  {
    id: 5,
    title: "Photography Portfolio",
    category: "Photography",
    description: "Creative photo collection",
    image: "/api/placeholder/300/500",
    aspectRatio: "portrait",
    featured: true,
    year: "2024"
  },
  {
    id: 6,
    title: "Logo Collection",
    category: "Graphic Design",
    description: "Various brand identity designs",
    image: "/api/placeholder/400/400",
    aspectRatio: "square",
    featured: false,
    year: "2023"
  },
  {
    id: 7,
    title: "Website Redesign",
    category: "Web Design",
    description: "Corporate website transformation",
    image: "/api/placeholder/600/400",
    aspectRatio: "landscape",
    featured: true,
    year: "2024"
  },
  {
    id: 8,
    title: "Product Design",
    category: "Industrial Design",
    description: "Consumer electronics concept",
    image: "/api/placeholder/350/450",
    aspectRatio: "portrait",
    featured: false,
    year: "2023"
  }
]

const categories = ["All", ...Array.from(new Set(portfolioProjects.map(p => p.category)))]

export function GalleryWallInterface() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState("All")
  const [layoutMode, setLayoutMode] = useState<"masonry" | "justified" | "grid">("masonry")

  const filteredProjects = useMemo(() => {
    return activeFilter === "All" 
      ? portfolioProjects 
      : portfolioProjects.filter(p => p.category === activeFilter)
  }, [activeFilter])

  const displayProject = selectedProject ? portfolioProjects.find(p => p.id === selectedProject) : null

  const getImageDimensions = (aspectRatio: string, layoutMode: string) => {
    if (layoutMode === "grid") {
      return { width: "w-full", height: "h-64" }
    }
    
    if (layoutMode === "justified") {
      switch (aspectRatio) {
        case "portrait": return { width: "w-48", height: "h-72" }
        case "landscape": return { width: "w-80", height: "h-48" }
        case "square": return { width: "w-64", height: "h-64" }
        default: return { width: "w-64", height: "h-64" }
      }
    }
    
    // Masonry
    switch (aspectRatio) {
      case "portrait": return { width: "w-full", height: "h-80" }
      case "landscape": return { width: "w-full", height: "h-48" }
      case "square": return { width: "w-full", height: "h-64" }
      default: return { width: "w-full", height: "h-64" }
    }
  }

  return (
    <div className="w-full h-full flex flex-col p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h3 className="font-orbitron text-2xl font-bold text-white mb-4">
          Gallery Wall
        </h3>
        <p className="text-white/70 mb-6">Curated collection of creative works in gallery format</p>

        {/* Layout Mode Toggle */}
        <div className="flex justify-center gap-2 mb-6">
          {["masonry", "justified", "grid"].map((mode) => (
            <motion.button
              key={mode}
              onClick={() => setLayoutMode(mode as typeof layoutMode)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-orbitron text-sm border transition-all duration-300 capitalize ${
                layoutMode === mode
                  ? 'bg-brand-sky-light/20 text-brand-sky-light border-brand-sky-light/40'
                  : 'bg-white/10 text-white/70 border-white/30 hover:bg-white/20'
              }`}
            >
              {mode}
            </motion.button>
          ))}
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-1 rounded-lg font-orbitron text-xs border transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-brand-sky-light/20 text-brand-sky-light border-brand-sky-light/40'
                  : 'bg-white/10 text-white/70 border-white/30 hover:bg-white/20'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Gallery Content */}
      <div className="flex-1 overflow-y-auto mb-6">
        {layoutMode === "justified" ? (
          // Justified Layout
          <div className="flex flex-wrap justify-center gap-4">
            <AnimatePresence>
              {filteredProjects.map((project, index) => {
                const { width, height } = getImageDimensions(project.aspectRatio, layoutMode)
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`${width} ${height} cursor-pointer group flex-shrink-0`}
                    onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                    whileHover={{ scale: 1.02, zIndex: 10 }}
                  >
                    <div className={`w-full h-full bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 overflow-hidden transition-all duration-300 ${
                      selectedProject === project.id ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30' : 'group-hover:border-white/40'
                    }`}>
                      {/* Project Image */}
                      <div className="relative w-full h-full">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Featured Badge */}
                        {project.featured && (
                          <div className="absolute top-2 left-2">
                            <span className="bg-brand-sky-light text-black px-2 py-1 rounded text-xs font-orbitron font-bold">
                              FEATURED
                            </span>
                          </div>
                        )}

                        {/* Project Info Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h4 className="font-orbitron font-bold text-white text-sm leading-tight mb-1">
                            {project.title}
                          </h4>
                          <p className="text-brand-sky-light text-xs mb-1">{project.category}</p>
                          <p className="text-white/80 text-xs">{project.year}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        ) : (
          // Masonry or Grid Layout
          <motion.div
            layout
            className={`grid gap-4 ${
              layoutMode === "grid" 
                ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" 
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-min"
            }`}
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => {
                const { width, height } = getImageDimensions(project.aspectRatio, layoutMode)
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`${width} ${height} cursor-pointer group`}
                    onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                    whileHover={{ y: -5 }}
                  >
                    <div className={`w-full h-full bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 overflow-hidden transition-all duration-300 ${
                      selectedProject === project.id ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30' : 'group-hover:border-white/40'
                    }`}>
                      {/* Project Image */}
                      <div className="relative w-full h-full">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Featured Badge */}
                        {project.featured && (
                          <div className="absolute top-2 left-2">
                            <span className="bg-brand-sky-light text-black px-2 py-1 rounded text-xs font-orbitron font-bold">
                              FEATURED
                            </span>
                          </div>
                        )}

                        {/* Project Info Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h4 className="font-orbitron font-bold text-white text-sm leading-tight mb-1">
                            {project.title}
                          </h4>
                          <p className="text-brand-sky-light text-xs mb-1">{project.category}</p>
                          <p className="text-white/80 text-xs">{project.description}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Selected Project Details */}
      <AnimatePresence>
        {displayProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 p-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Project Image */}
              <div className="md:col-span-1">
                <div className="aspect-square bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 rounded-lg overflow-hidden border border-white/20">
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
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-orbitron font-bold text-white text-xl mb-2">{displayProject.title}</h4>
                    <p className="text-brand-sky-light text-sm mb-2">{displayProject.category}</p>
                    <p className="text-white/80 text-sm mb-4">{displayProject.description}</p>
                  </div>
                  
                  <div className="text-right">
                    {displayProject.featured && (
                      <span className="bg-brand-sky-light/20 text-brand-sky-light px-3 py-1 rounded-full text-xs font-orbitron border border-brand-sky-light/30 mb-2 block">
                        Featured
                      </span>
                    )}
                    <span className="text-white/60 text-sm">{displayProject.year}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors"
                  >
                    View Gallery
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-white/20 text-white rounded-lg font-orbitron font-semibold border border-white/40 hover:bg-white/30 transition-colors"
                  >
                    Project Details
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