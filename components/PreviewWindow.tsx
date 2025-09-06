import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import type { PreviewAnimationType, NavigationItem, CentralOrb } from "../lib/types"
import { getPreviewAnimation } from "../lib/animations/previewAnimations"

interface PreviewWindowProps {
  hovered: string | null
  expanded: string | null
  isMobile: boolean
  previewAnimation: PreviewAnimationType
  hoveredPreview: string | undefined
  navItems: NavigationItem[]
  centralOrb: CentralOrb
  onClosePreview: () => void
  onExpandSection: (id: string) => void
}

export function PreviewWindow({
  hovered,
  expanded,
  isMobile,
  previewAnimation,
  hoveredPreview,
  navItems,
  centralOrb,
  onClosePreview,
  onExpandSection
}: PreviewWindowProps) {
  return (
    <AnimatePresence>
      {/* Disable preview window on mobile */}
      {hovered && !expanded && !isMobile && (
        <motion.div
          {...getPreviewAnimation()}
          className={`absolute z-20 backdrop-blur-lg border rounded-lg shadow-2xl p-4 overflow-hidden bg-blue-900/20 border-blue-400 shadow-blue-500/50`}
          style={{
            right: "1%",
            top: "160px",
            width: "48%",
            height: "calc(90vh - 288px)",
          }}
        >
          {/* Retro gaming scanlines effect for PS2 style */}
          {true && (
            <div className="absolute inset-0 opacity-20 pointer-events-none rounded-lg">
              <div className="h-full w-full" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
              }} />
            </div>
          )}

          {/* Minimal browser chrome overlay */}
          <div
            className="absolute top-0 left-0 right-0 h-10 px-2 flex items-center justify-between rounded-t-lg select-none overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, rgba(12,18,28,0.28), rgba(12,18,28,0.16))',
              borderBottom: '1px solid rgba(255,255,255,0.22)'
            }}
          >
            {/* Tabs - show site sections and highlight the active (hovered) */}
            <div className="flex items-center gap-2">
              {[
                { id: centralOrb.id, name: centralOrb.name },
                ...navItems.map(({ id, name }) => ({ id, name }))
              ].map((tab) => (
                <div
                  key={tab.id}
                  className={
                    `h-7 px-3 rounded-t-md text-[11px] flex items-center border ${
                      hovered === tab.id
                        ? 'bg-black/35 text-white border-white/50 shadow-sm -mb-px'
                        : 'bg-black/20 text-white/85 border-white/30'
                    }`
                  }
                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.85)', WebkitTextStroke: '0.2px rgba(0,0,0,0.35)' }}
                >
                  {tab.name}
                </div>
              ))}
            </div>

            {/* Window controls (minimize, maximize/restore, close) */}
            <div className="flex items-center gap-1 pr-1">
              {/* Minimize button - closes preview */}
              <button
                onClick={onClosePreview}
                className="w-8 h-8 rounded-md border border-white/25 bg-white/15 grid place-items-center hover:bg-white/35 hover:border-white/50 transition-all duration-200 cursor-pointer z-50"
                title="Close preview"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="5.5" width="8" height="1" fill="white" fillOpacity="0.9" />
                </svg>
              </button>
              {/* Maximize button - expands section */}
              <button
                onClick={() => hovered && onExpandSection(hovered)}
                className="w-8 h-8 rounded-md border border-white/25 bg-white/15 grid place-items-center hover:bg-white/35 hover:border-white/50 transition-all duration-200 cursor-pointer z-50"
                title="Expand section"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2.5" y="2.5" width="7" height="7" stroke="white" strokeOpacity="0.9" strokeWidth="1" />
                </svg>
              </button>
              {/* Close button - closes preview */}
              <button
                onClick={onClosePreview}
                className="w-8 h-8 rounded-md border border-white/25 bg-white/15 grid place-items-center hover:bg-white/35 hover:border-white/50 transition-all duration-200 cursor-pointer z-50"
                title="Close preview"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 3 L9 9 M9 3 L3 9" stroke="white" strokeOpacity="0.9" strokeWidth="1" />
                </svg>
              </button>
            </div>
          </div>

          {/* Portal energy rings */}
          {previewAnimation === 'portal' && (
            <div className="absolute inset-0 opacity-10 pointer-events-none rounded-lg">
              <div className="h-full w-full" style={{
                background: 'radial-gradient(circle at 50% 50%, transparent 20%, rgba(147,51,234,0.03) 25%, transparent 30%, rgba(147,51,234,0.03) 35%, transparent 40%)',
              }} />
            </div>
          )}
          
          <AnimatePresence mode="wait">
            {hoveredPreview && (
              <motion.div
                key={hovered}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full"
              >
                <Image
                  src={hoveredPreview || "/placeholder.svg"}
                  alt={`${hovered} preview`}
                  fill
                  className="object-cover rounded-md"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}