"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AdminButton } from "./AdminButton"
import { AdminDashboard } from "./AdminDashboard"

interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  aspectRatio: "portrait" | "landscape" | "square"
  featured: boolean
  year: string
  technologies: string[]
  createdAt: string
  updatedAt: string
}

const initialPortfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Modern online store with advanced payment integration and seamless user experience",
    image: "/api/placeholder/400/600",
    aspectRatio: "portrait" as const,
    featured: true,
    year: "2024",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"]
  },
  {
    id: 2,
    title: "Brand Identity System",
    category: "Graphic Design", 
    description: "Complete visual identity package with logo, guidelines, and brand applications",
    image: "/api/placeholder/600/400",
    aspectRatio: "landscape" as const,
    featured: false,
    year: "2024",
    technologies: ["Figma", "Illustrator", "Photoshop"]
  },
  {
    id: 3,
    title: "Mobile Fitness App",
    category: "Mobile Development",
    description: "Cross-platform fitness tracking interface with social features and analytics",
    image: "/api/placeholder/400/400",
    aspectRatio: "square" as const,
    featured: true,
    year: "2024",
    technologies: ["React Native", "Firebase", "Redux"]
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Real-time business intelligence platform with interactive charts and reports",
    image: "/api/placeholder/500/300",
    aspectRatio: "landscape" as const,
    featured: false,
    year: "2023",
    technologies: ["D3.js", "Python", "PostgreSQL"]
  },
  {
    id: 5,
    title: "Photography Portfolio",
    category: "Photography",
    description: "Creative photo collection showcasing artistic vision and technical excellence",
    image: "/api/placeholder/300/500",
    aspectRatio: "portrait" as const,
    featured: true,
    year: "2024",
    technologies: ["Lightroom", "Photoshop", "Capture One"]
  },
  {
    id: 6,
    title: "Logo Collection",
    category: "Graphic Design",
    description: "Various brand identity designs for startups and established companies",
    image: "/api/placeholder/400/400",
    aspectRatio: "square" as const,
    featured: false,
    year: "2023",
    technologies: ["Illustrator", "Figma", "InDesign"]
  },
  {
    id: 7,
    title: "Website Redesign",
    category: "Web Design",
    description: "Corporate website transformation with modern UX and responsive design",
    image: "/api/placeholder/600/400",
    aspectRatio: "landscape" as const,
    featured: true,
    year: "2024",
    technologies: ["Next.js", "Tailwind", "Framer Motion"]
  },
  {
    id: 8,
    title: "Product Design Concept",
    category: "Industrial Design",
    description: "Consumer electronics concept with focus on sustainable materials",
    image: "/api/placeholder/350/450",
    aspectRatio: "portrait" as const,
    featured: false,
    year: "2023",
    technologies: ["Fusion 360", "KeyShot", "Sketch"]
  }
]

export function PortfolioGallery() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState("All")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [layoutMode] = useState<"masonry">("masonry")
  const [portfolioProjects, setPortfolioProjects] = useState<Project[]>([])
  const [showAdminDashboard, setShowAdminDashboard] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load projects from API
  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch('/api/projects')
      
      if (response.ok) {
        const data = await response.json()
        setPortfolioProjects(data.projects)
      } else {
        setError('Failed to load projects')
        // Fallback to initial data if API fails
        setPortfolioProjects(initialPortfolioProjects as Project[])
      }
    } catch (error) {
      console.error('Error loading projects:', error)
      setError('Network error loading projects')
      // Fallback to initial data if API fails
      setPortfolioProjects(initialPortfolioProjects as Project[])
    } finally {
      setIsLoading(false)
    }
  }

  const categories = useMemo(() => 
    ["All", ...Array.from(new Set(portfolioProjects.map(p => p.category)))], 
    [portfolioProjects]
  )

  const filteredProjects = useMemo(() => {
    return activeFilter === "All" 
      ? portfolioProjects 
      : portfolioProjects.filter(p => p.category === activeFilter)
  }, [activeFilter, portfolioProjects])

  const displayProject = selectedProject ? portfolioProjects.find(p => p.id === selectedProject) : null

  const handleAdminAccess = () => {
    setShowAdminDashboard(true)
  }

  const handleUpdateProjects = (newProjects: typeof portfolioProjects) => {
    setPortfolioProjects(newProjects)
    // Reset selected project if it was deleted
    if (selectedProject && !newProjects.find(p => p.id === selectedProject)) {
      setSelectedProject(null)
    }
  }

  const getImageDimensions = (aspectRatio: string, layoutMode: string) => {
    if (layoutMode === "masonry") {
      switch (aspectRatio) {
        case "portrait": return { width: "w-full", height: "h-80" }
        case "landscape": return { width: "w-full", height: "h-48" }
        case "square": return { width: "w-full", height: "h-64" }
        default: return { width: "w-full", height: "h-64" }
      }
    }
    
    // Fallback for other layouts
    switch (aspectRatio) {
      case "portrait": return { width: "w-48", height: "h-72" }
      case "landscape": return { width: "w-80", height: "h-48" }
      case "square": return { width: "w-64", height: "h-64" }
      default: return { width: "w-64", height: "h-64" }
    }
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-white via-gray-50 to-gray-100 overflow-y-auto">
      <div className="space-y-8 p-8 pt-20 pr-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-xl text-gray-800 leading-relaxed mb-6">
          Discover the projects I've crafted with passion, creativity, and technical excellence.
        </p>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <span className="text-gray-600">Loading projects...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 20px rgba(218, 237, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-orbitron text-sm border backdrop-blur-sm transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-brand-sky-light text-white border-brand-sky-light shadow-lg shadow-brand-sky-light/30'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-brand-periwinkle/20 hover:border-brand-periwinkle hover:text-brand-periwinkle'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Masonry Gallery Layout */}
      <motion.div
        layout
        className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-min mb-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project, index) => {
            const { width, height } = getImageDimensions(project.aspectRatio, layoutMode)
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 100
                }}
                className={`${width} ${height} cursor-pointer`}
                onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
              >
                <div className={`w-full h-full backdrop-blur-sm rounded-xl border overflow-hidden transition-all duration-300 shadow-lg ${
                  selectedProject === project.id 
                    ? 'ring-2 ring-brand-sky-light border-brand-sky-light shadow-2xl shadow-brand-sky-light/30 bg-white' 
                    : hoveredProject === project.id
                      ? 'border-brand-sky-light shadow-xl shadow-brand-periwinkle/30 bg-white'
                      : 'border-gray-200 bg-white shadow-gray-200'
                }`}>
                  {/* Project Image */}
                  <div className="relative w-full h-full overflow-hidden">
                    {/* Placeholder for project image */}
                    <div className="w-full h-full bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/40 flex items-center justify-center">
                      <div className="text-4xl text-gray-500">🎨</div>
                    </div>
                    
                    {/* Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-700/50 to-transparent transition-opacity duration-300 z-5 ${
                      hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                    }`} />
                    
                    {/* Featured Badge */}
                    {project.featured && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-3 left-3"
                      >
                        <span className="bg-brand-sky-light text-white px-3 py-1 rounded-full text-xs font-orbitron font-bold shadow-lg">
                          FEATURED
                        </span>
                      </motion.div>
                    )}

                    {/* Project Info Overlay */}
                    <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 z-10 pointer-events-none ${
                      hoveredProject === project.id 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-2'
                    }`}
                    >
                      <h4 className="font-orbitron font-bold text-white text-sm leading-tight mb-1">
                        {project.title}
                      </h4>
                      <p className="text-brand-sky-light text-xs mb-1">{project.category}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-white/80 text-xs">{project.year}</p>
                        <div className="w-2 h-2 rounded-full bg-brand-sky-light animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Selected Project Details */}
      <AnimatePresence>
        {displayProject && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
            className="bg-white border border-gray-200 rounded-xl p-8 shadow-2xl shadow-gray-300/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Project Image */}
              <div className="lg:col-span-1">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden border border-gray-300 shadow-lg"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-6xl text-gray-500">🎨</div>
                  </div>
                </motion.div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="font-orbitron font-bold text-gray-900 text-2xl mb-3">{displayProject.title}</h3>
                      <p className="text-brand-sky-light text-lg mb-2">{displayProject.category}</p>
                      <p className="text-gray-700 text-base leading-relaxed mb-4">{displayProject.description}</p>
                    </div>
                    
                    <div className="flex flex-col items-end gap-3 ml-6">
                      {displayProject.featured && (
                        <span className="bg-brand-sky-light text-white px-4 py-2 rounded-full text-sm font-orbitron shadow-lg">
                          Featured
                        </span>
                      )}
                      <span className="text-gray-600 text-lg font-orbitron">{displayProject.year}</span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-orbitron font-semibold text-gray-700 text-sm mb-3">TECHNOLOGIES:</h4>
                    <div className="flex flex-wrap gap-2">
                      {displayProject.technologies.map((tech, index) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-300"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 8px 25px rgba(218, 237, 255, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-brand-sky-light text-white rounded-lg font-orbitron font-semibold border border-brand-sky-light hover:bg-brand-sky-light/90 transition-all duration-300 shadow-lg"
                    >
                      View Project
                    </motion.button>
                    <motion.button
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 8px 25px rgba(175, 191, 216, 0.3)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedProject(null)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-orbitron font-semibold border border-gray-300 hover:bg-gray-200 transition-all duration-300 shadow-lg"
                    >
                      Close
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Button */}
      <AdminButton onAdminAccess={handleAdminAccess} />

      {/* Admin Dashboard */}
      <AnimatePresence>
        {showAdminDashboard && (
          <AdminDashboard
            projects={portfolioProjects}
            onUpdateProjects={handleUpdateProjects}
            onClose={() => setShowAdminDashboard(false)}
          />
        )}
      </AnimatePresence>
      </div>
    </div>
  )
}
