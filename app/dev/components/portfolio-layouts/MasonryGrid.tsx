"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack React application with modern UX",
    image: "/api/placeholder/300/400",
    size: "large",
    featured: true,
    tags: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 2,
    title: "Brand Identity",
    category: "Graphic Design",
    description: "Complete visual identity system",
    image: "/api/placeholder/300/250",
    size: "medium",
    featured: false,
    tags: ["Branding", "Logo Design"]
  },
  {
    id: 3,
    title: "Mobile App UI",
    category: "UI/UX Design",
    description: "Fitness tracking interface",
    image: "/api/placeholder/300/300",
    size: "medium",
    featured: true,
    tags: ["Mobile", "UI Design"]
  },
  {
    id: 4,
    title: "Data Visualization",
    category: "Development",
    description: "Interactive charts and graphs",
    image: "/api/placeholder/300/200",
    size: "small",
    featured: false,
    tags: ["D3.js", "Analytics"]
  },
  {
    id: 5,
    title: "Website Redesign",
    category: "Web Design",
    description: "Corporate site overhaul",
    image: "/api/placeholder/300/350",
    size: "large",
    featured: true,
    tags: ["Web Design", "Responsive"]
  },
  {
    id: 6,
    title: "Logo Collection",
    category: "Graphic Design",
    description: "Various logo projects",
    image: "/api/placeholder/300/180",
    size: "small",
    featured: false,
    tags: ["Logos", "Identity"]
  },
  {
    id: 7,
    title: "Photography Portfolio",
    category: "Photography",
    description: "Creative photo series",
    image: "/api/placeholder/300/450",
    size: "large",
    featured: false,
    tags: ["Photography", "Creative"]
  },
  {
    id: 8,
    title: "Product Design",
    category: "Industrial Design",
    description: "Consumer electronics concept",
    image: "/api/placeholder/300/280",
    size: "medium",
    featured: true,
    tags: ["Product", "3D Design"]
  }
]

const categories = ["All", ...Array.from(new Set(portfolioProjects.map(p => p.category)))]

export function MasonryGrid() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState("All")
  const [layoutMode, setLayoutMode] = useState<"masonry" | "grid">("masonry")

  const filteredProjects = useMemo(() => {
    return activeFilter === "All" 
      ? portfolioProjects 
      : portfolioProjects.filter(p => p.category === activeFilter)
  }, [activeFilter])

  const displayProject = selectedProject ? portfolioProjects.find(p => p.id === selectedProject) : null

  const getItemHeight = (size: string) => {
    switch (size) {
      case "small": return "h-48"
      case "medium": return "h-64"
      case "large": return "h-80"
      default: return "h-64"
    }
  }

  const getGridCols = (size: string) => {
    if (layoutMode === "grid") return "col-span-1"
    switch (size) {
      case "large": return "col-span-2"
      default: return "col-span-1"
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
          Masonry Portfolio Grid
        </h3>
        <p className="text-white/70 mb-6">Dynamic layout with filtering and layout options</p>

        {/* Layout Toggle */}
        <div className="flex justify-center gap-2 mb-6">
          <motion.button
            onClick={() => setLayoutMode("masonry")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-lg font-orbitron text-sm border transition-all duration-300 ${
              layoutMode === "masonry"
                ? 'bg-brand-sky-light/20 text-brand-sky-light border-brand-sky-light/40'
                : 'bg-white/10 text-white/70 border-white/30 hover:bg-white/20'
            }`}
          >
            Masonry Layout
          </motion.button>
          <motion.button
            onClick={() => setLayoutMode("grid")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-lg font-orbitron text-sm border transition-all duration-300 ${
              layoutMode === "grid"
                ? 'bg-brand-sky-light/20 text-brand-sky-light border-brand-sky-light/40'
                : 'bg-white/10 text-white/70 border-white/30 hover:bg-white/20'
            }`}
          >
            Grid Layout
          </motion.button>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-orbitron text-sm border transition-all duration-300 ${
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

      {/* Masonry Grid */}
      <div className="flex-1 overflow-y-auto mb-6">
        <motion.div
          layout
          className={`grid ${layoutMode === "masonry" ? "grid-cols-1 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"} gap-4 auto-rows-min`}
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`${getGridCols(project.size)} ${layoutMode === "grid" ? "h-64" : getItemHeight(project.size)} cursor-pointer group`}
                onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                whileHover={{ y: -5 }}
              >
                <div className={`w-full h-full bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 overflow-hidden transition-all duration-300 ${
                  selectedProject === project.id ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30' : 'group-hover:border-white/40'
                }`}>
                  {/* Project Image */}
                  <div className="relative h-3/4 bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-brand-sky-light text-black px-2 py-1 rounded text-xs font-orbitron font-bold">
                          FEATURED
                        </span>
                      </div>
                    )}

                    {/* Hover Info */}
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 2).map((tag, tagIndex) => (
                          <span key={tagIndex} className="bg-white/20 text-white text-xs px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="h-1/4 p-3 flex flex-col justify-between">
                    <div>
                      <h4 className="font-orbitron font-bold text-white text-sm leading-tight mb-1">
                        {project.title}
                      </h4>
                      <p className="text-brand-sky-light text-xs">{project.category}</p>
                    </div>
                  </div>

                  {/* Selection Glow */}
                  {selectedProject === project.id && (
                    <motion.div
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute inset-0 bg-brand-sky-light/20 rounded-lg pointer-events-none"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
              <div className="md:col-span-3">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-orbitron font-bold text-white text-xl mb-2">{displayProject.title}</h4>
                    <p className="text-brand-sky-light text-sm mb-2">{displayProject.category}</p>
                    <p className="text-white/80 text-sm">{displayProject.description}</p>
                  </div>
                  
                  {displayProject.featured && (
                    <span className="bg-brand-sky-light/20 text-brand-sky-light px-3 py-1 rounded-full text-xs font-orbitron border border-brand-sky-light/30">
                      Featured
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {displayProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-brand-sky-light/20 text-brand-sky-light text-xs px-3 py-1 rounded-full border border-brand-sky-light/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors"
                  >
                    View Project
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-white/20 text-white rounded-lg font-orbitron font-semibold border border-white/40 hover:bg-white/30 transition-colors"
                  >
                    Learn More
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