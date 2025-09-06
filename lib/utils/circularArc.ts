export interface Position {
  left: string
  top: string
}

// Create smooth arc using predefined curve points
export function generateManualArc(
  startPos: Position,
  endPos: Position,
  manualPoints?: string[] // Array like ["10%,40%", "5%,35%", "15%,30%"]
): Position[] {
  if (manualPoints && manualPoints.length > 0) {
    const points = [startPos]
    // Parse each curve point and add to path
    manualPoints.forEach((point) => {
      const [left, top] = point.split(',')
      points.push({ left: left.trim(), top: top.trim() })
    })
    points.push(endPos)
    return points
  }
  return generateSimpleFallbackArc(startPos, endPos)
}

// Simple 3-point arc when we don't have custom curve data
export function generateSimpleFallbackArc(
  startPos: Position,
  endPos: Position
): Position[] {
  const startLeft = parseFloat(startPos.left.replace('%', ''))
  const startTop = parseFloat(startPos.top.replace('%', ''))
  const endLeft = parseFloat(endPos.left.replace('%', ''))
  const endTop = parseFloat(endPos.top.replace('%', ''))

  // Create a curve point slightly left and above the midpoint
  const midLeft = Math.min(startLeft, endLeft) - 10
  const midTop = (startTop + endTop) / 2 - 5

  return [
    startPos,
    { left: `${midLeft}%`, top: `${midTop}%` },
    endPos
  ]
}

// Main function to generate smooth arc between two points
export function generateCircularArcKeyframes(
  startPos: Position,
  endPos: Position,
  centralPos?: Position,
  arcIntensity?: number,
  forceLeftDirection?: boolean,
  manualOverride?: string[]
): Position[] {
  // Use custom curve points if provided, otherwise fallback to simple arc
  if (manualOverride) {
    return generateManualArc(startPos, endPos, manualOverride)
  }
  return generateSimpleFallbackArc(startPos, endPos)
}

// Get current viewport size or fallback to default values for SSR
export function getResponsiveViewport(isMobile: boolean = false): { width: number; height: number } {
  if (typeof window !== 'undefined') {
    return {
      width: window.innerWidth,
      height: window.innerHeight
    }
  }
  // Default dimensions for server-side rendering
  return isMobile
    ? { width: 390, height: 844 }
    : { width: 1920, height: 1080 }
}