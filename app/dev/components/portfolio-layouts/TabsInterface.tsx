"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioTabs = {
  featured: {
    name: "Featured",
    icon: "⭐",
    projects: [
      {
        id: 1,
        title: "E-Commerce Platform",
        category: "Web Development",
        description: "Full-stack React application with modern payment integration and real-time inventory management",
        image: "/api/placeholder/400/300",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        featured: true
      },
      {
        id: 2,
        title: "Brand Identity System",
        category: "Graphic Design",
        description: "Complete visual rebrand for tech startup with 300% brand recognition increase",
        image: "/api/placeholder/400/300",
        technologies: ["Figma", "Illustrator", "Photoshop"],
        featured: true
      },
      {
        id: 3,
        title: "Fitness Tracking App",
        category: "Mobile Development",
        description: "Cross-platform health monitoring app with social features and real-time analytics",
        image: "/api/placeholder/400/300",
        technologies: ["React Native", "Firebase", "Redux"],
        featured: true
      }
    ]
  },
  web: {
    name: "Web Development",
    icon: "🌐",
    projects: [
      {
        id: 4,
        title: "Portfolio Website",
        category: "Web Design",
        description: "Orbital navigation portfolio with PS2-inspired aesthetics and advanced animations",
        image: "/api/placeholder/400/300",
        technologies: ["Next.js", "Tailwind", "Framer Motion"]
      },
      {
        id: 5,
        title: "SaaS Dashboard",
        category: "Web App",
        description: "Business intelligence platform with real-time data visualization",
        image: "/api/placeholder/400/300",
        technologies: ["React", "D3.js", "PostgreSQL"]
      },
      {
        id: 6,
        title: "Corporate Website",
        category: "Web Design",
        description: "Responsive corporate site with CMS integration and SEO optimization",
        image: "/api/placeholder/400/300",
        technologies: ["WordPress", "PHP", "MySQL"]
      }
    ]
  },
  design: {
    name: "Design",
    icon: "🎨",
    projects: [
      {
        id: 7,
        title: "Logo Collection",
        category: "Brand Design",
        description: "Various logo design projects for different industries and client requirements",
        image: "/api/placeholder/400/300",
        technologies: ["Illustrator", "Figma", "Sketch"]
      },
      {
        id: 8,
        title: "UI/UX Design System",
        category: "Interface Design",
        description: "Comprehensive design system for mobile application with component library",
        image: "/api/placeholder/400/300",
        technologies: ["Figma", "Adobe XD", "Principle"]
      }
    ]
  },
  mobile: {
    name: "Mobile Apps",
    icon: "📱",
    projects: [
      {
        id: 9,
        title: "Social Network App",
        category: "Social Platform",
        description: "Community-focused mobile app with real-time messaging and content sharing",
        image: "/api/placeholder/400/300",
        technologies: ["React Native", "Socket.io", "AWS"]
      },
      {
        id: 10,
        title: "E-learning Platform",
        category: "Education",
        description: "Interactive learning app with video streaming and progress tracking",
        image: "/api/placeholder/400/300",
        technologies: ["Flutter", "Firebase", "Stripe"]
      }
    ]
  }
}

type TabKey = keyof typeof portfolioTabs

export function TabsInterface() {
  const [activeTab, setActiveTab] = useState<TabKey>("featured")
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const currentTab = portfolioTabs[activeTab]
  const displayProject = selectedProject ? 
    Object.values(portfolioTabs).flatMap(tab => tab.projects).find(p => p.id === selectedProject) : 
    null

  return (
    <div className="w-full h-full flex flex-col p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h3 className="font-orbitron text-2xl font-bold text-white mb-4">
          Portfolio Categories
        </h3>
        <p className="text-white/70">Organized portfolio with tabbed navigation</p>
      </motion.div>

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="flex justify-center gap-2 p-1 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
          {Object.entries(portfolioTabs).map(([key, tab]) => (
            <motion.button
              key={key}
              onClick={() => {
                setActiveTab(key as TabKey)
                setSelectedProject(null)
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-orbitron font-semibold transition-all duration-300 ${
                activeTab === key
                  ? 'bg-brand-sky-light/20 text-brand-sky-light border border-brand-sky-light/40'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="text-sm">{tab.name}</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                {tab.projects.length}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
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
            {/* Tab Header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{currentTab.icon}</span>
              <div>
                <h4 className="font-orbitron font-bold text-white text-xl">{currentTab.name}</h4>
                <p className="text-white/70 text-sm">{currentTab.projects.length} projects in this category</p>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentTab.projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="cursor-pointer group"
                  onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                  whileHover={{ y: -5 }}
                >
                  <div className={`bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 overflow-hidden transition-all duration-300 ${
                    selectedProject === project.id ? 'ring-2 ring-brand-sky-light shadow-lg shadow-brand-sky-light/30' : 'group-hover:border-white/40'
                  }`}>
                    {/* Project Image */}
                    <div className="h-48 bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 relative">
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
                        <div className="absolute top-3 left-3">
                          <span className="bg-brand-sky-light text-black px-2 py-1 rounded text-xs font-orbitron font-bold">
                            FEATURED
                          </span>
                        </div>
                      )}

                      {/* Tech Preview */}
                      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.slice(0, 3).map((tech, techIndex) => (
                            <span key={techIndex} className="bg-white/20 text-white text-xs px-2 py-1 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-4">
                      <h5 className="font-orbitron font-bold text-white text-sm leading-tight mb-2">
                        {project.title}
                      </h5>
                      <p className="text-brand-sky-light text-xs mb-2">{project.category}</p>
                      <p className="text-white/70 text-xs line-clamp-2">
                        {project.description}
                      </p>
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
            </div>
          </motion.div>
        </AnimatePresence>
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
                <div className="aspect-video bg-gradient-to-br from-brand-periwinkle/30 to-brand-mauve/30 rounded-lg overflow-hidden border border-white/20">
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
                    <p className="text-white/80 text-sm">{displayProject.description}</p>
                  </div>
                  
                  {displayProject.featured && (
                    <span className="bg-brand-sky-light/20 text-brand-sky-light px-3 py-1 rounded-full text-xs font-orbitron border border-brand-sky-light/30">
                      Featured
                    </span>
                  )}
                </div>

                <div className="mb-6">
                  <h5 className="text-white font-orbitron font-semibold mb-3">Technologies Used</h5>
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