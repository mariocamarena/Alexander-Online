"use client"

import { useDesktopScaling } from "../../hooks/useDesktopScaling"

// Common styles for debug panels
const debugPanelStyle = {
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(0, 0, 0, 0.8)'
}

const debugButtonStyle = {
  fontFamily: 'monospace',
  fontSize: '12px',
  backdropFilter: 'blur(8px)',
  backgroundColor: 'rgba(0, 0, 0, 0.7)'
}

interface DebugControlsProps {
  expanded: string | null
  isDarkCircles: boolean
  showOrbitalBoundary: boolean
  orbitalControls: {
    centerX: number
    centerY: number
    radius: number
    strokeWidth: number
  }
  setIsDarkCircles: (value: boolean) => void
  setShowOrbitalBoundary: (value: boolean) => void
  setOrbitalControls: (value: any) => void
}

export function DebugControls({
  expanded,
  isDarkCircles,
  showOrbitalBoundary,
  orbitalControls,
  setIsDarkCircles,
  setShowOrbitalBoundary,
  setOrbitalControls
}: DebugControlsProps) {
  const scaling = useDesktopScaling()
  
  // Don't show debug controls when a section is expanded
  if (expanded) return null

  const toggleCircles = () => setIsDarkCircles(!isDarkCircles)
  const toggleOrbital = () => setShowOrbitalBoundary(!showOrbitalBoundary)

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs">
      {/* Quick toggles */}
      <div className="flex gap-2">
        <button
          onClick={toggleCircles}
          className="px-3 py-2 bg-gray-800 text-white text-sm rounded-lg border border-gray-600 hover:bg-gray-700 transition-colors"
          style={debugButtonStyle}
        >
          Circles: {isDarkCircles ? 'Dark' : 'Light'}
        </button>
        <button
          onClick={toggleOrbital}
          className="px-3 py-2 bg-gray-800 text-white text-sm rounded-lg border border-gray-600 hover:bg-gray-700 transition-colors"
          style={debugButtonStyle}
        >
          Orbital: {showOrbitalBoundary ? 'On' : 'Off'}
        </button>
      </div>

      {/* Orbital boundary tweaks */}
      {showOrbitalBoundary && (
        <div className="bg-gray-800 p-3 rounded-lg border border-gray-600" style={debugPanelStyle}>
          <div className="text-white text-xs mb-2" style={{ fontFamily: 'monospace' }}>
            Orbital Controls
          </div>
          
          <div className="mb-2">
            <label className="text-white text-xs block mb-1" style={{ fontFamily: 'monospace' }}>
              Center X: {orbitalControls.centerX}%
            </label>
            <input
              type="range"
              min="10"
              max="90"
              value={orbitalControls.centerX}
              onChange={(e) => setOrbitalControls((prev: typeof orbitalControls) => ({ 
                ...prev, 
                centerX: parseInt(e.target.value) 
              }))}
              className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Center Y */}
          <div className="mb-2">
            <label className="text-white text-xs block mb-1" style={{ fontFamily: 'monospace' }}>
              Center Y: {orbitalControls.centerY}%
            </label>
            <input
              type="range"
              min="10"
              max="90"
              value={orbitalControls.centerY}
              onChange={(e) => setOrbitalControls((prev: typeof orbitalControls) => ({ 
                ...prev, 
                centerY: parseInt(e.target.value) 
              }))}
              className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Radius */}
          <div className="mb-2">
            <label className="text-white text-xs block mb-1" style={{ fontFamily: 'monospace' }}>
              Radius: {orbitalControls.radius}%
            </label>
            <input
              type="range"
              min="15"
              max="60"
              value={orbitalControls.radius}
              onChange={(e) => setOrbitalControls((prev: typeof orbitalControls) => ({ 
                ...prev, 
                radius: parseInt(e.target.value) 
              }))}
              className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Stroke Width */}
          <div>
            <label className="text-white text-xs block mb-1" style={{ fontFamily: 'monospace' }}>
              Thickness: {orbitalControls.strokeWidth}px
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={orbitalControls.strokeWidth}
              onChange={(e) => setOrbitalControls((prev: typeof orbitalControls) => ({ 
                ...prev, 
                strokeWidth: parseInt(e.target.value) 
              }))}
              className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Reset to defaults */}
          <button
            onClick={() => setOrbitalControls({ 
              centerX: 23, 
              centerY: 55, 
              radius: 22, 
              strokeWidth: 2 
            })}
            className="mt-2 px-2 py-1 bg-gray-700 text-white text-xs rounded border border-gray-500 hover:bg-gray-600 transition-colors w-full"
            style={{ fontFamily: 'monospace' }}
          >
            Reset
          </button>
        </div>
      )}

      {/* Scaling info */}
      <div className="bg-gray-800 p-3 rounded-lg border border-gray-600" style={debugPanelStyle}>
        <div className="text-white text-xs mb-2" style={{ fontFamily: 'monospace' }}>
          Desktop Scaling Debug
        </div>
        
        <div className="text-white text-xs space-y-1" style={{ fontFamily: 'monospace' }}>
          <div>Viewport: {scaling.viewportWidth}x{scaling.viewportHeight}</div>
          <div>Desktop Mode: {scaling.isDesktop ? 'Yes' : 'No'}</div>
          
          {!scaling.isDesktop && scaling.viewportWidth >= 1024 && (
            <div className="text-red-400">⚠ Height below 600px threshold</div>
          )}
          
          <div>Scale Factor: {scaling.backdropScale.toFixed(3)}</div>
          <div>Reference: 1920x911</div>
          
          {scaling.backdropScale === 1.0 && (
            <div className="text-green-400">✓ Perfect scaling!</div>
          )}
          
          {scaling.viewportWidth === 1920 && scaling.viewportHeight === 911 && (
            <div className="text-yellow-400">🎯 Reference resolution</div>
          )}
          
          {/* Show scaling type if it's being applied */}
          {scaling.backdropScale < 1.0 && (
            <div className="text-blue-400">
              {(() => {
                const rawScale = Math.min(scaling.viewportWidth/1920, scaling.viewportHeight/911)
                if (rawScale <= 0.75) return "↓ Gentle scaling"
                if (rawScale <= 0.85) return "↓ Moderate scaling" 
                return "↓ Light scaling"
              })()}
            </div>
          )}
          
          {/* Show current backdrop sizes */}
          {scaling.isDesktop && (
            <>
              <div className="text-gray-400 mt-2">Current backdrop sizes:</div>
              <div>Central: {scaling.backdropScale === 1.0 ? '500px' : `${Math.round(500 * scaling.backdropScale)}px`}</div>
              <div>Main orb: {scaling.backdropScale === 1.0 ? '230px' : `${Math.round(230 * scaling.backdropScale)}px`}</div>
              <div>Others: {scaling.backdropScale === 1.0 ? '190px' : `${Math.round(190 * scaling.backdropScale)}px`}</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}


