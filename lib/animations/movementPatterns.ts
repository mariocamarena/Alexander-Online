/**
 * Movement patterns for orb hover animations
 * Returns transformation values for gentle, meditative movement
 */
export function getMovementPattern(itemId: string) {
  const patterns = {
    about: { x: -1, y: -10, rotate: 0, scale: 1.06 },
    resume: { x: 0, y: -12, rotate: 1, scale: 1.06 },
    portfolio: { x: -2, y: -11, rotate: 0, scale: 1.06 },
    contact: { x: -1, y: -13, rotate: -1, scale: 1.06 },
  }
  return patterns[itemId as keyof typeof patterns] || { x: 0, y: 0, rotate: 0, scale: 1 }
}

/**
 * Central orb movement pattern for hover effects
 */
export function getCentralOrbMovement() {
  return { y: -10, rotate: 0, scale: 1.06 }
}

/**
 * Central orb animation timing configuration
 */
export function getCentralOrbAnimation() {
  return { duration: 2.2, ease: [0.23, 1, 0.32, 1] as const }
}