"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioApps = [
  {
    id: 1,
    name: "E-Commerce Platform",
    icon: "🛒",
    description: "Full-stack online store with React & Node.js",
    category: "Web Development",
    gradient: "from-blue-500/30 to-blue-700/30",
    liveUpdate: "3 new features added",
    progress: 100
  },
  {
    id: 2,
    name: "Brand Identity",
    icon: "🎨",
    description: "Complete visual identity system",
    category: "Graphic Design",
    gradient: "from-purple-500/30 to-purple-700/30",
    liveUpdate: "Logo variations updated",
    progress: 100
  },
  {
    id: 3,
    name: "Fitness Tracker",
    icon: "💪",
    description: "Cross-platform health monitoring",
    category: "Mobile App",
    gradient: "from-green-500/30 to-green-700/30",
    liveUpdate: "Beta testing in progress",
    progress: 85
  },
  {
    id: 4,
    name: "Data Visualizer",
    icon: "📊",
    description: "Real-time analytics dashboard",
    category: "Data Science",
    gradient: "from-orange-500/30 to-orange-700/30",
    liveUpdate: "Real-time data flowing",
    progress: 90
  },
  {
    id: 5,
    name: "Portfolio Site",
    icon: "🌐",
    description: "Responsive portfolio website",
    category: "Web Design",
    gradient: "from-cyan-500/30 to-cyan-700/30",
    liveUpdate: "New projects added",
    progress: 100
  },
  {
    id: 6,
    name: "AI Assistant",
    icon: "🤖",
    description: "Machine learning chatbot",
    category: "AI Development",
    gradient: "from-pink-500/30 to-pink-700/30",
    liveUpdate: "Model training complete",
    progress: 75
  }
]

export function VitaLiveArea() {
  const [selectedApp, setSelectedApp] = useState<number | null>(null)

  const displayApp = selectedApp ? portfolioApps.find(app => app.id === selectedApp) : null

  return (
    <div className="w-full min-h-[500px] bg-gradient-to-br from-brand-mauve/20 via-transparent to-brand-periwinkle/20 relative overflow-hidden p-6">
      {/* Dynamic background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(175, 191, 216, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(127, 132, 160, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 75% 25%, rgba(218, 237, 255, 0.2) 0%, transparent 50%)
          `
        }} />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h3 className="font-orbitron text-xl font-bold text-brand-sky-light mb-2">
          Live Tiles
        </h3>
        <p className="text-brand-sky-dark text-sm">Dynamic project cards with live updates</p>
      </motion.div>

      {/* App Tiles Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {portfolioApps.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`cursor-pointer relative ${
              selectedApp === app.id ? 'z-10' : 'z-0'
            }`}
            onClick={() => setSelectedApp(selectedApp === app.id ? null : app.id)}
            whileHover={{ scale: 1.02, rotateY: -2 }}
            style={{
              animation: selectedApp === app.id ? 'float-glow-gentle 3s ease-in-out infinite' : undefined
            }}
          >
            {/* Live Tile */}
            <div className={`w-full h-48 bg-gradient-to-br ${app.gradient} backdrop-blur-sm rounded-lg border border-brand-sky-light/30 shadow-lg overflow-hidden relative transition-all duration-300 ${
              selectedApp === app.id ? 'ring-2 ring-brand-sky-light shadow-brand-sky-light/30' : ''
            }`}>
              
              {/* App Icon */}
              <div className="absolute top-4 left-4">
                <motion.div
                  animate={selectedApp === app.id ? {
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-12 bg-brand-sky-light/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-xl border border-brand-sky-light/30"
                >
                  {app.icon}
                </motion.div>
              </div>

              {/* Progress Circle */}
              <div className="absolute top-4 right-4">
                <div className="relative w-10 h-10">
                  <svg className="w-10 h-10 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="rgba(218, 237, 255, 0.8)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: app.progress / 100 }}
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                      style={{
                        strokeDasharray: 251.2,
                        strokeDashoffset: 251.2 * (1 - app.progress / 100)
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-brand-sky-light font-orbitron font-bold text-xs">{app.progress}%</span>
                  </div>
                </div>
              </div>

              {/* App Details */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h4 className="text-brand-sky-light font-orbitron font-bold text-sm leading-tight mb-1">{app.name}</h4>
                <p className="text-brand-sky-dark text-xs mb-2">{app.category}</p>
                
                {/* Live Update Banner */}
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-brand-sky-light/20 backdrop-blur-sm rounded px-2 py-1 border border-brand-sky-light/30"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-brand-sky-light text-xs font-orbitron">{app.liveUpdate}</span>
                  </div>
                </motion.div>
              </div>

              {/* Selection Glow */}
              {selectedApp === app.id && (
                <motion.div
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 bg-brand-sky-light/20 rounded-lg pointer-events-none"
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* App Details Panel */}
      <AnimatePresence>
        {displayApp && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="bg-brand-slate/10 backdrop-blur-sm rounded-lg border border-brand-sky-light/20 p-6"
            style={{ animation: 'float-glow-gentle 4s ease-in-out infinite' }}
          >
            <div className="flex items-center gap-6">
              {/* App Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${displayApp.gradient} rounded-lg flex items-center justify-center text-2xl border border-brand-sky-light/30`}>
                {displayApp.icon}
              </div>
              
              {/* App Info */}
              <div className="flex-1">
                <h4 className="text-brand-sky-light font-orbitron font-bold text-xl mb-2">{displayApp.name}</h4>
                <p className="text-brand-sky-dark mb-3">{displayApp.description}</p>

                <div className="flex items-center gap-4 mb-3">
                  <span className="text-brand-mauve text-sm">Category: <span className="text-brand-sky-light">{displayApp.category}</span></span>
                  <span className="text-brand-mauve text-sm">Progress: <span className="text-brand-sky-light font-orbitron">{displayApp.progress}%</span></span>
                </div>

                <div className="bg-brand-sky-light/20 border border-brand-sky-light/30 rounded p-2 mb-4">
                  <div className="text-green-400 text-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="font-orbitron">Live: {displayApp.liveUpdate}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors"
                >
                  Launch App
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-brand-mauve/20 text-brand-mauve rounded-lg font-orbitron text-sm border border-brand-mauve/40 hover:bg-brand-mauve/30 transition-colors"
                >
                  App Details
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}