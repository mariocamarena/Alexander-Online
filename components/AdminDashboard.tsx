"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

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

interface AdminDashboardProps {
  projects: Project[]
  onUpdateProjects: (projects: Project[]) => void
  onClose: () => void
}

export function AdminDashboard({ projects: initialProjects, onUpdateProjects, onClose }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "layout">("projects")
  const [showAddProject, setShowAddProject] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [draggedProject, setDraggedProject] = useState<Project | null>(null)
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // New project form state
  const [newProject, setNewProject] = useState({
    title: "",
    category: "",
    description: "",
    aspectRatio: "square" as const,
    featured: false,
    year: new Date().getFullYear().toString(),
    technologies: [] as string[]
  })

  // Load projects from server
  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/admin/projects', {
        credentials: 'include',
      })
      
      if (response.ok) {
        const data = await response.json()
        setProjects(data.projects)
        onUpdateProjects(data.projects)
      } else {
        setError('Failed to load projects')
      }
    } catch (error) {
      console.error('Error loading projects:', error)
      setError('Network error loading projects')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddProject = async () => {
    if (!newProject.title || !newProject.category || !newProject.description) return

    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(newProject),
      })

      const data = await response.json()

      if (response.ok) {
        const updatedProjects = [...projects, data.project]
        setProjects(updatedProjects)
        onUpdateProjects(updatedProjects)
        
        setNewProject({
          title: "",
          category: "",
          description: "",
          aspectRatio: "square",
          featured: false,
          year: new Date().getFullYear().toString(),
          technologies: []
        })
        setShowAddProject(false)
      } else {
        setError(data.error || 'Failed to create project')
      }
    } catch (error) {
      console.error('Error creating project:', error)
      setError('Network error creating project')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteProject = async (id: number) => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (response.ok) {
        const updatedProjects = projects.filter(p => p.id !== id)
        setProjects(updatedProjects)
        onUpdateProjects(updatedProjects)
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to delete project')
      }
    } catch (error) {
      console.error('Error deleting project:', error)
      setError('Network error deleting project')
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleFeatured = async (id: number) => {
    const project = projects.find(p => p.id === id)
    if (!project) return

    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ featured: !project.featured }),
      })

      const data = await response.json()

      if (response.ok) {
        const updatedProjects = projects.map(p => 
          p.id === id ? data.project : p
        )
        setProjects(updatedProjects)
        onUpdateProjects(updatedProjects)
      } else {
        setError(data.error || 'Failed to update project')
      }
    } catch (error) {
      console.error('Error updating project:', error)
      setError('Network error updating project')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDragStart = (project: Project) => {
    setDraggedProject(project)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = async (e: React.DragEvent, targetProject: Project) => {
    e.preventDefault()
    if (!draggedProject || draggedProject.id === targetProject.id) return

    const draggedIndex = projects.findIndex(p => p.id === draggedProject.id)
    const targetIndex = projects.findIndex(p => p.id === targetProject.id)
    
    const newProjects = [...projects]
    newProjects.splice(draggedIndex, 1)
    newProjects.splice(targetIndex, 0, draggedProject)
    
    // Optimistically update UI
    setProjects(newProjects)
    onUpdateProjects(newProjects)
    setDraggedProject(null)

    // Update server
    try {
      const orderedIds = newProjects.map(p => p.id)
      const response = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ orderedIds }),
      })

      if (!response.ok) {
        // Revert on failure
        setProjects(projects)
        onUpdateProjects(projects)
        setError('Failed to reorder projects')
      }
    } catch (error) {
      console.error('Error reordering projects:', error)
      // Revert on failure
      setProjects(projects)
      onUpdateProjects(projects)
      setError('Network error reordering projects')
    }
  }

  const addTechnology = (tech: string) => {
    if (tech && !newProject.technologies.includes(tech)) {
      setNewProject({
        ...newProject,
        technologies: [...newProject.technologies, tech]
      })
    }
  }

  const removeTechnology = (tech: string) => {
    setNewProject({
      ...newProject,
      technologies: newProject.technologies.filter(t => t !== tech)
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-full max-w-6xl h-[80vh] overflow-hidden shadow-2xl border border-gray-200"
      >
        {/* Header */}
        <div className="bg-gray-900 text-white p-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-300">Manage your portfolio projects and layout</p>
            {isLoading && (
              <div className="flex items-center gap-2 mt-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span className="text-sm text-gray-300">Loading...</span>
              </div>
            )}
            {error && (
              <div className="mt-2 p-2 bg-red-500/20 border border-red-500/30 rounded text-red-200 text-sm">
                {error}
                <button
                  onClick={() => setError(null)}
                  className="ml-2 text-red-300 hover:text-red-100"
                >
                  ×
                </button>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            <span className="text-xl">×</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-6 py-3 border-b-2 transition-colors ${
                activeTab === "projects"
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Projects Management
            </button>
            <button
              onClick={() => setActiveTab("layout")}
              className={`px-6 py-3 border-b-2 transition-colors ${
                activeTab === "layout"
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              Layout & Order
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 h-full overflow-y-auto">
          {activeTab === "projects" && (
            <div className="space-y-6">
              {/* Add Project Button */}
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">Project Management</h2>
                <motion.button
                  onClick={() => setShowAddProject(true)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <span>+</span>
                  Add New Project
                </motion.button>
              </div>

              {/* Projects List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 truncate">{project.title}</h3>
                        <p className="text-sm text-gray-600">{project.category}</p>
                      </div>
                      {project.featured && (
                        <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                          Featured
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-3 line-clamp-2">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-gray-500 text-xs">+{project.technologies.length - 3}</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleToggleFeatured(project.id)}
                        className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                      >
                        {project.featured ? "Unfeature" : "Feature"}
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="px-3 py-1 text-sm bg-red-100 text-red-700 border border-red-200 rounded hover:bg-red-200 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Add Project Modal */}
              <AnimatePresence>
                {showAddProject && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4"
                    onClick={() => setShowAddProject(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.9 }}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto"
                    >
                      <h3 className="text-xl font-bold mb-4">Add New Project</h3>
                      
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Project Title
                            </label>
                            <input
                              type="text"
                              value={newProject.title}
                              onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              placeholder="Enter project title"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Category
                            </label>
                            <input
                              type="text"
                              value={newProject.category}
                              onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              placeholder="e.g., Web Development"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                          </label>
                          <textarea
                            value={newProject.description}
                            onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            rows={3}
                            placeholder="Project description"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Aspect Ratio
                            </label>
                            <select
                              value={newProject.aspectRatio}
                              onChange={(e) => setNewProject({...newProject, aspectRatio: e.target.value as any})}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            >
                              <option value="square">Square</option>
                              <option value="portrait">Portrait</option>
                              <option value="landscape">Landscape</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Year
                            </label>
                            <input
                              type="text"
                              value={newProject.year}
                              onChange={(e) => setNewProject({...newProject, year: e.target.value})}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            />
                          </div>

                          <div className="flex items-center">
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                checked={newProject.featured}
                                onChange={(e) => setNewProject({...newProject, featured: e.target.checked})}
                                className="mr-2"
                              />
                              Featured Project
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Technologies
                          </label>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {newProject.technologies.map((tech) => (
                              <span key={tech} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm flex items-center gap-1">
                                {tech}
                                <button
                                  onClick={() => removeTechnology(tech)}
                                  className="text-blue-600 hover:text-blue-800"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                          <input
                            type="text"
                            placeholder="Add technology (press Enter)"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                addTechnology(e.currentTarget.value)
                                e.currentTarget.value = ''
                              }
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={() => setShowAddProject(false)}
                          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleAddProject}
                          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Add Project
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {activeTab === "layout" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Project Order</h2>
                <p className="text-gray-600 mb-4">Drag and drop projects to reorder them in the portfolio</p>
              </div>

              <div className="space-y-3">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    draggable
                    onDragStart={() => handleDragStart(project)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, project)}
                    className="bg-white border border-gray-200 rounded-lg p-4 cursor-move hover:shadow-lg transition-shadow flex items-center gap-4"
                  >
                    <div className="text-gray-400">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                      </svg>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm font-medium">
                          #{index + 1}
                        </span>
                        <h3 className="font-semibold text-gray-900">{project.title}</h3>
                        <span className="text-gray-500 text-sm">{project.category}</span>
                        {project.featured && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

