"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
// Console Interface Imports
import { NintendoSwitchHome } from "../console-interfaces/NintendoSwitchHome"
import { WiiChannelsMenu } from "../console-interfaces/WiiChannelsMenu"
import { VitaLiveArea } from "../console-interfaces/VitaLiveArea"
import { DreamcastVMU } from "../console-interfaces/DreamcastVMU"
// Portfolio Layout Imports
import { CardDeckInterface } from "../portfolio-layouts/CardDeckInterface"
import { GalleryWallInterface } from "../portfolio-layouts/GalleryWallInterface"
import { CarouselSlider } from "../portfolio-layouts/CarouselSlider"
import { MasonryGrid } from "../portfolio-layouts/MasonryGrid"
import { TabsInterface } from "../portfolio-layouts/TabsInterface"

import { FullPortfolioSection } from "../portfolio-layouts/FullPortfolioSection"
// Orbital-Native Layouts
import { OrbitalCardDeck } from "../portfolio-layouts/OrbitalCardDeck"
import { OrbitalTabs } from "../portfolio-layouts/OrbitalTabs"
// Distinct Experience Layouts
import { DistinctGallery } from "../portfolio-layouts/DistinctGallery"
import { DistinctCarousel } from "../portfolio-layouts/DistinctCarousel"
// Game Title Selection Variants
import { GameTitleSelection1 } from "../portfolio-layouts/GameTitleSelection1"
import { GameTitleSelection2 } from "../portfolio-layouts/GameTitleSelection2"
import { GameTitleSelection3 } from "../portfolio-layouts/GameTitleSelection3"

type ConsoleInterfaceType = 'switch' | 'wii' | 'vita' | 'dreamcast'
type PortfolioLayoutType = 'deck' | 'gallery' | 'carousel' | 'masonry' | 'tabs' | 'full-portfolio'
type OrbitalLayoutType = 'orbital-deck' | 'orbital-tabs'
type DistinctLayoutType = 'distinct-gallery' | 'distinct-carousel'
type GameTitleSelectionType = 'game-title-1' | 'game-title-2' | 'game-title-3'
type InterfaceType = ConsoleInterfaceType | PortfolioLayoutType | OrbitalLayoutType | DistinctLayoutType | GameTitleSelectionType

const portfolioLayouts = {
  deck: {
    name: "Card Deck Interface",
    icon: "🎴",
    description: "Navigate through projects like a deck of cards with 3D stacking and smooth transitions.",
    category: "Portfolio Layout",
    type: "Interactive Cards",
    features: ["3D Card Stack", "Smooth Transitions", "Project Details", "Navigation Controls"]
  },
  gallery: {
    name: "Gallery Wall",
    icon: "🖼️",
    description: "Art gallery inspired layout with multiple view modes: masonry, justified, and grid arrangements.",
    category: "Portfolio Layout",
    type: "Visual Gallery",
    features: ["Multiple Layouts", "Image Focus", "Filter System", "Gallery Feel"]
  },
  carousel: {
    name: "Carousel Slider",
    icon: "🎠",
    description: "Cinematic carousel with auto-play functionality and detailed project breakdowns.",
    category: "Portfolio Layout",
    type: "Slideshow",
    features: ["Auto-play", "Cinematic View", "Project Breakdown", "Navigation Dots"]
  },
  masonry: {
    name: "Masonry Grid",
    icon: "🧱",
    description: "Pinterest-style masonry layout with filtering capabilities and varied card sizes.",
    category: "Portfolio Layout",
    type: "Dynamic Grid",
    features: ["Dynamic Sizing", "Filter System", "Masonry Layout", "Category Sorting"]
  },
  tabs: {
    name: "Tabs Interface",
    icon: "📂",
    description: "Category-based tabbed navigation for organized portfolio sections and project types.",
    category: "Portfolio Layout",
    type: "Organized Tabs",
    features: ["Category Tabs", "Organized Sections", "Clean Navigation", "Project Grouping"]
  },
  "full-portfolio": {
    name: "Full Portfolio Section",
    icon: "🎯",
    description: "Complete 5-card fanned deck with mobile responsiveness and details panel integration.",
    category: "Portfolio Layout",
    type: "Complete Experience",
    features: ["5-Card Fan", "Mobile Responsive", "Details Panel", "Touch Navigation"]
  }
}

const orbitalLayouts = {
  "orbital-deck": {
    name: "Orbital Card Deck",
    icon: "🛸",
    description: "Card-based interface that integrates with orbital navigation, featuring smooth 3D transitions.",
    category: "Orbital Extension",
    type: "Card Navigation",
    features: ["3D Card Deck", "Orbital Aesthetics", "Smooth Transitions", "Brand Integration"]
  },
  "orbital-tabs": {
    name: "Orbital Tabs",
    icon: "⚙️",
    description: "Tabbed navigation that maintains orbital system continuity with orb-like tab controls.",
    category: "Orbital Extension", 
    type: "System Extension",
    features: ["Orbital Tabs", "Brand Consistency", "System Integration", "Seamless Transition"]
  }
}

const distinctLayouts = {
  "distinct-gallery": {
    name: "Gallery Experience",
    icon: "🏛️",
    description: "Museum-like portfolio experience with clean typography and professional presentation.",
    category: "Distinct Experience",
    type: "Gallery Mode",
    features: ["Museum Aesthetic", "Clean Typography", "Modal Viewing", "Professional Feel"]
  },
  "distinct-carousel": {
    name: "Cinematic Carousel", 
    icon: "🎬",
    description: "Full-screen cinematic presentation with storytelling focus and immersive experience.",
    category: "Distinct Experience",
    type: "Cinematic Mode",
    features: ["Full-Screen", "Storytelling", "Auto-Play", "Immersive Design"]
  }
}

const gameTitleSelectionLayouts = {
  "game-title-1": {
    name: "Side Preview Selection",
    icon: "🎮",
    description: "Game title screen with side previews - see previous and next projects with gradient overlays.",
    category: "Game Title Selection",
    type: "Side Preview",
    features: ["Side Previews", "Game Title Aesthetic", "Navigation Arrows", "Project Details"]
  },
  "game-title-2": {
    name: "Layered Stack Selection",
    icon: "🎯",
    description: "Cards stacked behind each other with scaling and opacity - gaming archive interface.",
    category: "Game Title Selection", 
    type: "Layered Stack",
    features: ["Card Stacking", "Archive Aesthetic", "3D Depth", "Gaming UI"]
  },
  "game-title-3": {
    name: "Split Screen Selection",
    icon: "🔀",
    description: "Split screen with previous, current, and next projects in distinct panels.",
    category: "Game Title Selection",
    type: "Split Screen",
    features: ["Split Layout", "Mission Selector", "Progress Indicators", "Gaming Controls"]
  }
}

const consoleInterfaces = {
  switch: {
    name: "Nintendo Switch Home",
    icon: "🔄",
    description: "Modern Switch dashboard with horizontal project tiles and detailed project pages with screenshots.",
    console: "Nintendo Switch",
    year: "2017",
    features: ["Horizontal tiles", "Recently played", "News feed", "Profile system"]
  },
  wii: {
    name: "Wii Channels Menu",
    icon: "📺",
    description: "Channel-based interface where each project is presented as an interactive TV channel with unique branding.",
    console: "Nintendo Wii",
    year: "2006",
    features: ["Channel metaphor", "Weather/News style", "Pointer interaction", "Casual aesthetics"]
  },
  vita: {
    name: "PS Vita LiveArea",
    icon: "✨",
    description: "Touch-optimized interface with live tiles, dynamic backgrounds, and swipe-based project exploration.",
    console: "Sony PlayStation Vita",
    year: "2011",
    features: ["Live tiles", "Touch gestures", "Dynamic content", "Social integration"]
  },
  dreamcast: {
    name: "Dreamcast VMU",
    icon: "💾",
    description: "Clean VMU-style interface with file browser aesthetics and Dreamcast's iconic swirl branding.",
    console: "Sega Dreamcast",
    year: "1998",
    features: ["File browser", "Memory management", "Clean design", "Swirl animations"]
  }
}

const allInterfaces = { ...consoleInterfaces, ...portfolioLayouts, ...orbitalLayouts, ...distinctLayouts, ...gameTitleSelectionLayouts }

export default function GamePortfolioShowcase() {
  const [activeInterface, setActiveInterface] = useState<InterfaceType>('full-portfolio')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString())
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleInterfaceChange = (newInterface: InterfaceType) => {
    if (newInterface === activeInterface) return
    
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveInterface(newInterface)
      setIsTransitioning(false)
    }, 300)
  }

  const renderInterface = () => {
    switch (activeInterface) {
      // Console Interfaces
      case 'switch':
        return <NintendoSwitchHome />
      case 'wii':
        return <WiiChannelsMenu />
      case 'vita':
        return <VitaLiveArea />
      case 'dreamcast':
        return <DreamcastVMU />
      // Portfolio Layouts
      case 'deck':
        return <CardDeckInterface />
      case 'gallery':
        return <GalleryWallInterface />
      case 'carousel':
        return <CarouselSlider />
      case 'masonry':
        return <MasonryGrid />
      case 'tabs':
        return <TabsInterface />
      case 'full-portfolio':
        return <FullPortfolioSection />
      // Orbital-Native Layouts
      case 'orbital-deck':
        return <OrbitalCardDeck />
      case 'orbital-tabs':
        return <OrbitalTabs />
      // Distinct Experience Layouts
      case 'distinct-gallery':
        return <DistinctGallery />
      case 'distinct-carousel':
        return <DistinctCarousel />
      // Game Title Selection Variants
      case 'game-title-1':
        return <GameTitleSelection1 />
      case 'game-title-2':
        return <GameTitleSelection2 />
      case 'game-title-3':
        return <GameTitleSelection3 />
      default:
        return <NintendoSwitchHome />
    }
  }

  const currentInterface = allInterfaces[activeInterface]

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black rounded-lg p-8 mb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="font-orbitron text-3xl font-bold mb-4 text-brand-sky-light">
          🎨 Portfolio Layout Comparison
        </h2>
        <p className="text-brand-sky-light max-w-3xl mx-auto mb-4">
          Multiple portfolio approaches: <span className="text-yellow-400">Orbital Extensions</span> that feel like natural expansions of your navigation system, 
          <span className="text-cyan-400">Distinct Experiences</span> that create dedicated portfolio environments, and <span className="text-red-400">Game Title Selection</span> screens that blend deck/carousel concepts with gaming aesthetics.
        </p>
        <div className="flex justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <span className="text-yellow-400">Orbital Extension</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
            <span className="text-cyan-400">Distinct Experience</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
            <span className="text-purple-400">Console Inspired</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span className="text-green-400">Portfolio Layout</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <span className="text-red-400">Game Title Selection</span>
          </div>
        </div>
      </motion.div>

      {/* Console Interface Selector */}
      <div className="mb-8">
        <div className="bg-black/50 rounded-xl p-4 border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {Object.entries(allInterfaces).map(([key, interfaceData]) => {
              const getButtonColor = () => {
                if ('category' in interfaceData) {
                  if (interfaceData.category === 'Orbital Extension') return 'yellow'
                  if (interfaceData.category === 'Distinct Experience') return 'cyan'
                  if (interfaceData.category === 'Portfolio Layout') return 'green'
                  if (interfaceData.category === 'Game Title Selection') return 'red'
                }
                return 'purple' // Console interfaces
              }
              
              const color = getButtonColor()
              const isActive = activeInterface === key
              
              return (
                <motion.button
                  key={key}
                  onClick={() => handleInterfaceChange(key as InterfaceType)}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                    isActive
                      ? `border-${color}-400 bg-${color}-500/20 text-${color}-400`
                      : 'border-gray-600 bg-gray-800/30 text-gray-300 hover:border-gray-500 hover:bg-gray-700/30'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-2xl mb-2">{interfaceData.icon}</div>
                  <div className="text-sm font-semibold">{interfaceData.name}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    {'year' in interfaceData ? interfaceData.year : interfaceData.type}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Current Interface Info */}
      <motion.div
        key={activeInterface}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 bg-gray-900/50 rounded-lg p-4 border border-gray-700"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{currentInterface.icon}</span>
                             <div>
                 <h3 className="text-white font-bold text-lg">{currentInterface.name}</h3>
                 <p className="text-blue-400 text-sm">
                   {'console' in currentInterface 
                     ? `${currentInterface.console} (${currentInterface.year})`
                     : `${currentInterface.category} - ${currentInterface.type}`
                   }
                 </p>
               </div>
            </div>
            <p className="text-gray-300 text-sm mb-3">{currentInterface.description}</p>
            <div className="flex flex-wrap gap-2">
              {currentInterface.features.map((feature, index) => (
                <span
                  key={index}
                  className="bg-blue-500/20 text-blue-300 text-xs px-2 py-1 rounded border border-blue-500/30"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
          
                     <div className="text-right">
             <div className="text-green-400 font-mono text-sm">
               {'console' in currentInterface ? 'SYSTEM READY' : 'LAYOUT READY'}
             </div>
             <div className="text-gray-400 text-xs">
               {'console' in currentInterface ? 'Press ○ to navigate' : 'Click to interact'}
             </div>
           </div>
        </div>
      </motion.div>

      {/* Console Interface Viewport */}
      <div className="relative min-h-[600px] bg-black rounded-lg border-4 border-gray-700 overflow-hidden">
        {/* Console Screen Effect */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div 
            className="h-full w-full" 
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.03) 2px, rgba(0,255,0,0.03) 4px)',
            }} 
          />
        </div>

        {/* Interface Transition Overlay */}
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black z-20 flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="text-4xl mb-4"
                >
                  🎮
                </motion.div>
                                 <div className="text-green-400 font-mono text-lg">
                   {'console' in currentInterface ? 'LOADING SYSTEM...' : 'LOADING LAYOUT...'}
                 </div>
                 <div className="text-gray-400 text-sm mt-2">
                   Switching to {'console' in currentInterface ? currentInterface.console : currentInterface.type}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Console Interface */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeInterface}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full"
          >
            {renderInterface()}
          </motion.div>
        </AnimatePresence>

        {/* Interface Status Bar */}
        <div className="absolute top-2 left-2 text-green-400 font-mono text-xs opacity-60">
          {'console' in currentInterface ? currentInterface.console.toUpperCase() : currentInterface.type.toUpperCase()}
        </div>
        <div className="absolute top-2 right-2 text-green-400 font-mono text-xs opacity-60">
          {currentTime}
        </div>
        <div className="absolute bottom-2 left-2 text-green-400 font-mono text-xs opacity-60">
          USER: PORTFOLIO_VISITOR
        </div>
        <div className="absolute bottom-2 right-2 text-green-400 font-mono text-xs opacity-60">
          SELECT - OPTIONS
        </div>
      </div>

             {/* Interface Instructions */}
       <div className="mt-6 bg-gray-900/30 rounded-lg p-4 border border-gray-700">
         <div className="text-center">
           <div className="text-brand-sky-light font-semibold mb-3">🎨 Portfolio Integration Comparison</div>
           <div className="text-gray-300 text-sm space-y-2">
             <div><span className="text-yellow-400">●</span> <strong>Orbital Extensions:</strong> Feel like natural expansions of your navigation system</div>
             <div><span className="text-cyan-400">●</span> <strong>Distinct Experiences:</strong> Create dedicated, immersive portfolio environments</div>
             <div><span className="text-green-400">●</span> <strong>Portfolio Layouts:</strong> Clean, modern interfaces for project presentation</div>
             <div><span className="text-purple-400">●</span> <strong>Console Inspired:</strong> Gaming nostalgia with tile/card-based navigation</div>
           </div>
           <div className="text-gray-400 text-xs mt-3">
             Compare how each approach would feel when integrated into your orbital portfolio section
           </div>
         </div>
       </div>
    </div>
  )
}