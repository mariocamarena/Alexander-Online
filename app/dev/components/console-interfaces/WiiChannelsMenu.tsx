"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const portfolioChannels = [
  {
    id: 1,
    name: "Web Development",
    icon: "🌐",
    description: "Frontend and backend web applications",
    projects: 5,
    featured: true,
    gradient: "from-blue-400/30 to-blue-600/30"
  },
  {
    id: 2,
    name: "Design Studio",
    icon: "🎨",
    description: "Brand identity and visual design work",
    projects: 3,
    featured: true,
    gradient: "from-purple-400/30 to-purple-600/30"
  },
  {
    id: 3,
    name: "Mobile Apps",
    icon: "📱",
    description: "Cross-platform mobile applications",
    projects: 4,
    featured: false,
    gradient: "from-green-400/30 to-green-600/30"
  },
  {
    id: 4,
    name: "Data Science",
    icon: "📊",
    description: "Analytics and visualization projects",
    projects: 2,
    featured: false,
    gradient: "from-orange-400/30 to-orange-600/30"
  },
  {
    id: 5,
    name: "AI Projects",
    icon: "🤖",
    description: "Machine learning and automation",
    projects: 3,
    featured: true,
    gradient: "from-pink-400/30 to-pink-600/30"
  },
  {
    id: 6,
    name: "Open Source",
    icon: "⭐",
    description: "Community contributions and libraries",
    projects: 6,
    featured: false,
    gradient: "from-yellow-400/30 to-yellow-600/30"
  }
]

export function WiiChannelsMenu() {
  const [selectedChannel, setSelectedChannel] = useState<number | null>(null)

  const displayChannel = selectedChannel ? portfolioChannels.find(c => c.id === selectedChannel) : null

  return (
    <div className="w-full min-h-[500px] bg-gradient-to-br from-brand-sky-light/20 via-transparent to-brand-periwinkle/20 relative overflow-hidden p-6">
      {/* Soft cloud-like background */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute text-brand-sky-light text-3xl"
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + (i % 2) * 20}%`
            }}
            animate={{
              x: [0, 20, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ☁️
          </motion.div>
        ))}
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h3 className="font-orbitron text-xl font-bold text-brand-sky-light mb-2">
          Channel Cards
        </h3>
        <p className="text-brand-sky-dark text-sm">Project categories as interactive channels</p>
      </motion.div>

      {/* Channels Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {portfolioChannels.map((channel, index) => (
          <motion.div
            key={channel.id}
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`relative cursor-pointer transition-all duration-300 ${
              selectedChannel === channel.id ? 'z-10' : 'z-0'
            }`}
            onClick={() => setSelectedChannel(selectedChannel === channel.id ? null : channel.id)}
            whileHover={{ y: -5, rotateY: -2 }}
            style={{
              animation: selectedChannel === channel.id ? 'float-glow-gentle 3s ease-in-out infinite' : undefined
            }}
          >
            {/* Channel Card */}
            <div className={`w-full h-32 bg-gradient-to-br ${channel.gradient} backdrop-blur-sm rounded-lg border border-brand-sky-light/30 shadow-lg relative overflow-hidden`}>
              
              {/* Card Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: `
                    radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2) 2px, transparent 2px),
                    radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 2px, transparent 2px)
                  `,
                  backgroundSize: '20px 20px'
                }} />
              </div>

              {/* Channel Content */}
              <div className="relative h-full p-4 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <motion.div
                    animate={selectedChannel === channel.id ? {
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-3xl"
                  >
                    {channel.icon}
                  </motion.div>

                  {/* Featured Badge */}
                  {channel.featured && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-4 h-4 bg-yellow-400/80 rounded-full flex items-center justify-center"
                    >
                      <span className="text-white text-xs">⭐</span>
                    </motion.div>
                  )}
                </div>

                <div>
                  <h4 className="text-brand-sky-light font-orbitron font-bold text-sm leading-tight mb-1">
                    {channel.name}
                  </h4>
                  <p className="text-brand-sky-dark text-xs">
                    {channel.projects} projects
                  </p>
                </div>
              </div>

              {/* Selection Glow */}
              {selectedChannel === channel.id && (
                <motion.div
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-brand-sky-light/20 rounded-lg"
                />
              )}

              {/* 3D Shadow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/20 rounded-lg pointer-events-none" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Channel Details Panel */}
      <AnimatePresence>
        {displayChannel && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-brand-slate/10 backdrop-blur-sm rounded-lg border border-brand-sky-light/20 p-6"
            style={{ animation: 'float-glow-gentle 4s ease-in-out infinite' }}
          >
            <div className="flex items-center gap-6">
              {/* Channel Icon */}
              <div className={`w-20 h-20 bg-gradient-to-br ${displayChannel.gradient} rounded-lg flex items-center justify-center text-4xl border border-brand-sky-light/30`}>
                {displayChannel.icon}
              </div>
              
              {/* Channel Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-brand-sky-light font-orbitron font-bold text-xl">
                    {displayChannel.name}
                  </h4>
                  {displayChannel.featured && (
                    <span className="bg-yellow-400/20 text-yellow-400 text-xs px-2 py-1 rounded-full border border-yellow-400/30 font-orbitron">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-brand-sky-dark mb-3">{displayChannel.description}</p>
                <p className="text-brand-mauve text-sm">
                  <span className="font-orbitron font-semibold">{displayChannel.projects}</span> projects in this channel
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-brand-sky-light/20 text-brand-sky-light rounded-lg font-orbitron font-semibold border border-brand-sky-light/40 hover:bg-brand-sky-light/30 transition-colors"
                >
                  Explore Channel
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-brand-mauve/20 text-brand-mauve rounded-lg font-orbitron text-sm border border-brand-mauve/40 hover:bg-brand-mauve/30 transition-colors"
                >
                  View All Projects
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}