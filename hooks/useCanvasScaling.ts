import { useState, useEffect } from 'react'
import { BASE_CANVAS, CENTRAL_ANCHOR, MOBILE_CANVAS_X_OFFSET, MOBILE_CANVAS_Y_OFFSET } from '../lib/config/layout'
import type { CanvasTranslate } from '../lib/types'

/**
 * Custom hook for handling canvas scaling and positioning on mobile
 * Maintains desktop layout composition by scaling the entire canvas
 */
export function useCanvasScaling(isMobile: boolean) {
  const [canvasScale, setCanvasScale] = useState(1)
  const [canvasTranslate, setCanvasTranslate] = useState<CanvasTranslate>({ x: 0, y: 0 })

  useEffect(() => {
    const updateScale = () => {
      if (!isMobile) {
        setCanvasScale(1)
        setCanvasTranslate({ x: 0, y: 0 })
        return
      }
      
      const width = window.innerWidth
      const height = window.innerHeight
      
      // Scale to cover viewport (like background-size: cover) so the composition matches desktop
      const scale = Math.max(width / BASE_CANVAS.width, height / BASE_CANVAS.height)
      setCanvasScale(scale)
      
      const anchorX = BASE_CANVAS.width * CENTRAL_ANCHOR.x
      const anchorY = BASE_CANVAS.height * CENTRAL_ANCHOR.y
      const x = width / 2 - anchorX * scale + MOBILE_CANVAS_X_OFFSET
      const y = height / 2 - anchorY * scale + MOBILE_CANVAS_Y_OFFSET
      
      setCanvasTranslate({ x, y })
    }
    
    updateScale()
    window.addEventListener('resize', updateScale)
    
    return () => window.removeEventListener('resize', updateScale)
  }, [isMobile])

  return { canvasScale, canvasTranslate }
}