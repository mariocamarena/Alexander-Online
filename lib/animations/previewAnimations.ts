/**
 * Unified preview animation: Dimensional Gate motion with PS2 color palette
 * Returns Framer Motion animation configuration for preview windows
 */
export function getPreviewAnimation() {
  // Dimensional Gate motion with PS2 (blue) color palette
  return {
    initial: { 
      opacity: 0,
      scale: 0,
      x: 0,
      y: 0,
      filter: "brightness(0.2) contrast(5) blur(8px)",
      borderRadius: "50%",
      boxShadow: "0 0 0px transparent"
    },
    animate: { 
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      filter: "brightness(1.2) contrast(1.3) blur(0px)",
      borderRadius: "8px",
      boxShadow: "0 0 40px rgba(59, 130, 246, 0.55), inset 0 0 20px rgba(59, 130, 246, 0.25)"
    },
    exit: { 
      opacity: 0,
      scale: 0,
      filter: "brightness(0.2) contrast(5) blur(8px)",
      borderRadius: "50%",
      boxShadow: "0 0 0px transparent"
    },
    transition: { duration: 1.0, ease: [0.87, 0, 0.13, 1] as const }
  }
}