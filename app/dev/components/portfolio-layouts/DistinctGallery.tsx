"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Modern online store with advanced features and seamless user experience",
    image: "/api/placeholder/400/300",
    aspectRatio: "landscape",
    featured: true,
    year: "2024",
    client: "Tech Startup",
    role: "Full-Stack Developer"
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design",
    description: "Complete visual identity package with logo, colors, and guidelines",
    image: "/api/placeholder/300/400",
    aspectRatio: "portrait",
    featured: false,
    year: "2024",
    client: "Creative Agency",
    role: "Brand Designer"
  },
  {
    id: 3,
    title: "Mobile App UI",
    category: "UI/UX Design",
    description: "Fitness tracking interface with social features",
    image: "/api/placeholder/350/350",
    aspectRatio: "square",
    featured: true,
    year: "2024",
    client: "Health Company",
    role: "UI/UX Designer"
  },
  {
    id: 4,
    title: "Data Dashboard",
    category: "Web Development",
    description: "Analytics and reporting platform for business intelligence",
    image: "/api/placeholder/500/300",
    aspectRatio: "landscape",
    featured: false,
    year: "2023",
    client: "Enterprise Client",
    role: "Frontend Developer"
  },
  {
    id: 5,
    title: "Photography Series",
    category: "Photography",
    description: "Creative photo collection showcasing urban landscapes",
    image: "/api/placeholder/300/500",
    aspectRatio: "portrait",
    featured: true,
    year: "2024",
    client: "Personal Project",
    role: "Photographer"
  },
  {
    id: 6,
    title: "Logo Collection",
    category: "Graphic Design",
    description: "Various brand identity designs for different industries",
    image: "/api/placeholder/400/400",
    aspectRatio: "square",
    featured: false,
    year: "2023",
    client: "Multiple Clients",
    role: "Logo Designer"
  }
]

const categories = ["All", ...Array.from(new Set(portfolioProjects.map(p => p.category)))]

export function DistinctGallery() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState("All")
  const [viewMode, setViewMode] = useState<"gallery" | "featured">("gallery")

  const filteredProjects = useMemo(() => {
    const filtered = activeFilter === "All" 
      ? portfolioProjects 
      : portfolioProjects.filter(p => p.category === activeFilter)
    
    return viewMode === "featured" ? filtered.filter(p => p.featured) : filtered
  }, [activeFilter, viewMode])

  const displayProject = selectedProject ? portfolioProjects.find(p => p.id === selectedProject) : null

  const getImageDimensions = (aspectRatio: string) => {
    switch (aspectRatio) {
      case "portrait": return { width: "w-full", height: "h-80" }
      case "landscape": return { width: "w-full", height: "h-48" }
      case "square": return { width: "w-full", height: "h-64" }
      default: return { width: "w-full", height: "h-64" }
    }
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900 p-8 relative overflow-hidden">
      {/* Distinct Header - Not orbital aesthetic */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="font-serif text-4xl font-light text-gray-800 mb-4 tracking-wide">
          Creative Portfolio
        </h1>
        <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto leading-relaxed">
          A curated collection of design work, development projects, and creative explorations
        </p>
        
        {/* Gallery Navigation - Museum-like */}
        <div className="flex justify-center gap-8 mt-8">
          <div className="flex gap-2">
            <motion.button
              onClick={() => setViewMode("gallery")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`px-6 py-2 rounded-none border-b-2 transition-all duration-300 font-light ${
                viewMode === "gallery"
                  ? 'border-gray-800 text-gray-800 bg-gray-100'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              All Works
            </motion.button>
            <motion.button
              onClick={() => setViewMode("featured")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`px-6 py-2 rounded-none border-b-2 transition-all duration-300 font-light ${
                viewMode === "featured"
                  ? 'border-gray-800 text-gray-800 bg-gray-100'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Featured
            </motion.button>
          </div>
        </div>

        {/* Filter Buttons - Clean minimal style */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-1 text-sm transition-all duration-300 ${
                activeFilter === category
                  ? 'text-gray-800 bg-gray-200 rounded-full'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Gallery Grid - Museum/Portfolio aesthetic */}
      <div className="mb-12">
        <motion.div
          layout
          className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              const { width, height } = getImageDimensions(project.aspectRatio)
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="break-inside-avoid cursor-pointer group"
                  onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                  whileHover={{ y: -2 }}
                >
                  <div className={`w-full bg-white rounded-none shadow-sm border transition-all duration-500 overflow-hidden ${
                    selectedProject === project.id 
                      ? 'shadow-2xl border-gray-300 ring-4 ring-gray-200' 
                      : 'group-hover:shadow-lg border-gray-200'
                  }`}>
                    {/* Project Image */}
                    <div className={`relative ${height} bg-gray-100 overflow-hidden`}>
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                      
                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 right-4">
                          <div className="w-3 h-3 bg-amber-400 rounded-full shadow-lg" />
                        </div>
                      )}

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                    </div>

                    {/* Project Info - Clean typography */}
                    <div className="p-6">
                      <h4 className="font-serif text-lg font-medium text-gray-800 leading-tight mb-2">
                        {project.title}
                      </h4>
                      <p className="text-gray-500 text-sm mb-3 font-light">{project.category}</p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                      
                      <div className="flex justify-between items-center text-xs text-gray-400">
                        <span>{project.year}</span>
                        <span>{project.client}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Selected Project Details - Distinct modal-like experience */}
      <AnimatePresence>
        {displayProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative">
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  <img 
                    src={displayProject.image} 
                    alt={displayProject.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-gray-800"
                >
                  ×
                </motion.button>
              </div>

              {/* Modal Content */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="font-serif text-3xl font-light text-gray-800 mb-4">{displayProject.title}</h2>
                    <p className="text-gray-600 leading-relaxed mb-6">{displayProject.description}</p>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Category</span>
                        <span className="text-gray-800 font-medium">{displayProject.category}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Client</span>
                        <span className="text-gray-800 font-medium">{displayProject.client}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Role</span>
                        <span className="text-gray-800 font-medium">{displayProject.role}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Year</span>
                        <span className="text-gray-800 font-medium">{displayProject.year}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-center">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-8 py-4 bg-gray-800 text-white rounded-none hover:bg-gray-700 transition-colors font-light tracking-wide mb-4"
                    >
                      View Full Project
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-8 py-4 border border-gray-300 text-gray-700 rounded-none hover:bg-gray-50 transition-colors font-light tracking-wide"
                    >
                      View Case Study
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}



