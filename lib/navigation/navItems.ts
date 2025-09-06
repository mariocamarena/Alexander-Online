import type { NavigationItem } from '../types'
import { CENTRAL_ANCHOR, MOBILE_ORB_SCALE, MOBILE_SATELLITE_RADIUS_SCALE } from '../config/layout'
import { iconSizes } from '../config/navigation'

// Calculate icon size based on device - mobile icons are 40% smaller
export function getIconSize(iconType: keyof typeof iconSizes, isMobile: boolean) {
  const base = iconSizes[iconType].desktop
  return isMobile ? Math.round(base * MOBILE_ORB_SCALE) : base
}

// Create the navigation orbs with proper positioning for current device
export function getNavItems(isMobile: boolean): NavigationItem[] {
  // Helper to scale percentage values
  const scalePct = (value: string, factor: number) => {
    const num = parseFloat(value)
    return Number.isNaN(num) ? value : `${num * factor}%`
  }
  
  const scale = isMobile ? MOBILE_ORB_SCALE : 1
  const centerX = CENTRAL_ANCHOR.x * 100
  const centerY = CENTRAL_ANCHOR.y * 100
  
  // On mobile, pull orbs closer to center for better reach
  const insetPct = (value: string, anchor: number) => {
    if (!isMobile) return value
    const v = parseFloat(value)
    if (Number.isNaN(v)) return value
    const adjusted = anchor + (v - anchor) * MOBILE_SATELLITE_RADIUS_SCALE
    return `${adjusted}%`
  }

  const baseItems: NavigationItem[] = [
    {
      id: "about",
      name: "About",
      iconType: "about" as const,
      href: "/about",
      previewImage: "/placeholder.svg?width=400&height=300",
      // Use percentages to match central orb/container sizing across viewports
      position: { 
        left: insetPct("34.2%", centerX), 
        top: insetPct("29%", centerY), 
        width: scalePct("12%", scale), 
        height: scalePct("21.2%", scale) 
      },
      iconSize: getIconSize("about", isMobile),
      animationClasses: "animate-satellite-alpha",
    },
    {
      id: "resume",
      name: "Resume",
      iconType: "resume" as const,
      href: "/resume",
      previewImage: "/placeholder.svg?width=400&height=300",
      // Use percentages to match central orb/container sizing across viewports
      position: { 
        left: insetPct("35.1%", centerX), 
        top: insetPct("75%", centerY), 
        width: scalePct("12%", scale), 
        height: scalePct("21.2%", scale) 
      },
      iconSize: getIconSize("resume", isMobile),
      animationClasses: "animate-satellite-beta",
    },
    {
      id: "portfolio",
      name: "Portfolio",
      iconType: "portfolio" as const,
      href: "/portfolio",
      previewImage: "/placeholder.svg?width=400&height=300",
      // Use percentages to match central orb/container sizing across viewports
      position: { 
        left: insetPct("41%", centerX), 
        top: insetPct("52.1%", centerY), 
        width: scalePct("14.4%", scale), 
        height: scalePct("25.6%", scale) 
      },
      iconSize: getIconSize("portfolio", isMobile),
      animationClasses: "animate-satellite-gamma",
    },
    {
      id: "contact",
      name: "Contact",
      iconType: "contact" as const,
      href: "/contact",
      previewImage: "/placeholder.svg?width=400&height=300",
      // Use percentages to match central orb/container sizing across viewports
      position: { 
        left: insetPct("12.2%", centerX), 
        top: insetPct("80.1%", centerY), 
        width: scalePct("11%", scale), 
        height: scalePct("19.6%", scale) 
      },
      iconSize: getIconSize("contact", isMobile),
      animationClasses: "animate-satellite-delta",
    },
  ]
  
  return baseItems
}