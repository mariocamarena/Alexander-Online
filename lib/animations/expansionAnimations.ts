import type { PreviewAnimationType } from '../types'

/**
 * Console-Specific Expansion Animations for Full Screen
 * Returns Framer Motion animation configuration for expanding sections to fullscreen
 */
export function getExpansionAnimation(previewAnimation: PreviewAnimationType) {
  const baseInitial = {
    opacity: 0,
    borderRadius: "12px",
    right: "5%",
    top: "160px",
    width: "40%",
    height: "calc(90vh - 288px)",
    position: "fixed" as const
  }
  
  const baseAnimate = {
    opacity: 1,
    borderRadius: "0px",
    right: "0%",
    top: "0px",
    width: "100%",
    height: "100vh"
  }
  
  const baseExit = {
    opacity: 0,
    borderRadius: "12px",
    right: "5%",
    top: "160px",
    width: "40%",
    height: "calc(90vh - 288px)"
  }

  switch (previewAnimation) {
    case "ps2":
      // PS2: Screen warming up expansion like CRT boot
      return {
        initial: {
          ...baseInitial,
          scale: 0.3,
          filter: "blur(20px) brightness(0.2) contrast(3)",
          transformOrigin: "center center"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "blur(0px) brightness(1) contrast(1)"
        },
        exit: {
          ...baseExit,
          scale: 0.3,
          filter: "blur(20px) brightness(0.2) contrast(3)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 60,
          damping: 20,
          duration: 1.2
        }
      }

    case "glow":
      // Glow: Light burst expansion
      return {
        initial: {
          ...baseInitial,
          scale: 0.4,
          boxShadow: "0 0 0px rgba(0, 100, 255, 0)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          boxShadow: "0 0 100px rgba(0, 100, 255, 0.6), 0 0 200px rgba(0, 100, 255, 0.3)"
        },
        exit: {
          ...baseExit,
          scale: 0.4,
          boxShadow: "0 0 0px rgba(0, 100, 255, 0)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 90,
          damping: 12,
          duration: 0.9
        }
      }

    case "blur":
      // Blur: Camera focus pull expansion
      return {
        initial: {
          ...baseInitial,
          scale: 1.4,
          filter: "blur(25px)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "blur(0px)"
        },
        exit: {
          ...baseExit,
          scale: 1.4,
          filter: "blur(25px)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 100,
          damping: 10,
          duration: 0.7
        }
      }

    case "portal":
      // Portal: Interdimensional gateway expanding to reality
      return {
        initial: {
          ...baseInitial,
          scale: 0,
          filter: "brightness(0.1) contrast(8) hue-rotate(270deg) blur(10px)",
          transformOrigin: "center center"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "brightness(1.2) contrast(1.1) hue-rotate(0deg) blur(0px)"
        },
        exit: {
          ...baseExit,
          scale: 0,
          filter: "brightness(0.1) contrast(8) hue-rotate(270deg) blur(10px)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 65,
          damping: 14,
          duration: 1.0
        }
      }

    case "breathe":
      // Breathe: Organic breathing expansion like living interface
      return {
        initial: {
          ...baseInitial,
          scale: 0.6,
          filter: "brightness(0.7) saturate(0.8)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "brightness(1.1) saturate(1.1)"
        },
        exit: {
          ...baseExit,
          scale: 0.6,
          filter: "brightness(0.7) saturate(0.8)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 30,
          damping: 20,
          duration: 1.3
        }
      }

    case "emerge":
      // Emerge: Gentle upward emergence to full interface
      return {
        initial: {
          ...baseInitial,
          scale: 0.8,
          y: 40,
          filter: "blur(6px) brightness(0.5)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          y: 0,
          filter: "blur(0px) brightness(1.1)"
        },
        exit: {
          ...baseExit,
          scale: 0.8,
          y: -20,
          filter: "blur(6px) brightness(0.5)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 60,
          damping: 18,
          duration: 1.0
        }
      }

    case "drift":
      // Drift: Gentle floating expansion like underwater interface
      return {
        initial: {
          ...baseInitial,
          scale: 0.7,
          x: -30,
          filter: "blur(5px) saturate(0.7)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          x: 0,
          filter: "blur(0px) saturate(1.2)"
        },
        exit: {
          ...baseExit,
          scale: 0.7,
          x: 30,
          filter: "blur(5px) saturate(0.7)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 40,
          damping: 25,
          duration: 1.2
        }
      }

    case "shimmer":
      // Shimmer: Gentle brightness expansion like glass materializing
      return {
        initial: {
          ...baseInitial,
          scale: 0.85,
          filter: "brightness(0.6) saturate(0.7) contrast(0.8)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "brightness(1.2) saturate(1.1) contrast(1.05)"
        },
        exit: {
          ...baseExit,
          scale: 0.85,
          filter: "brightness(0.6) saturate(0.7) contrast(0.8)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 70,
          damping: 15,
          duration: 0.9
        }
      }

    case "depth":
      // Depth: Camera focus expansion like PS2 interface focus
      return {
        initial: {
          ...baseInitial,
          scale: 1.3,
          filter: "blur(15px) brightness(0.6)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "blur(0px) brightness(1.1)"
        },
        exit: {
          ...baseExit,
          scale: 1.2,
          filter: "blur(12px) brightness(0.6)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 80,
          damping: 12,
          duration: 0.8
        }
      }

    case "warm":
      // Warm: Nostalgic warmth expansion like CRT interface glow
      return {
        initial: {
          ...baseInitial,
          scale: 0.75,
          filter: "brightness(0.7) sepia(0.3) hue-rotate(-15deg)"
        },
        animate: {
          ...baseAnimate,
          scale: 1,
          filter: "brightness(1.1) sepia(0.1) hue-rotate(0deg)"
        },
        exit: {
          ...baseExit,
          scale: 0.75,
          filter: "brightness(0.7) sepia(0.3) hue-rotate(-15deg)"
        },
        transition: {
          type: "spring" as const,
          stiffness: 50,
          damping: 22,
          duration: 0.7
        }
      }

    default:
      // Default spring animation
      return {
        initial: baseInitial,
        animate: baseAnimate,
        exit: baseExit,
        transition: {
          type: "spring" as const,
          stiffness: 80,
          damping: 15,
          duration: 0.8
        }
      }
  }
}