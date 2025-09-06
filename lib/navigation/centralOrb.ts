import type { CentralOrb } from '../types'
import { MOBILE_ORB_SCALE } from '../config/layout'
import { getIconSize } from './navItems'

// Create the central home orb with responsive sizing
export function getCentralOrb(isMobile: boolean): CentralOrb {
  return {
    id: "home",
    name: "Home",
    iconType: "logo" as const,
    previewImage: "/about-me.png",
    // Position stays fixed, but size scales down on mobile
    position: {
      left: "21.3%",
      top: "51.9%",
      width: isMobile ? `${33.2 * MOBILE_ORB_SCALE}%` : "33.2%",
      height: isMobile ? `${59 * MOBILE_ORB_SCALE}%` : "59%",
    },
    iconSize: getIconSize("central", isMobile),
  }
}