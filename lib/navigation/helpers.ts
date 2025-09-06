import type { NavigationItem, CentralOrb } from '../types'

/**
 * Get the preview image for the currently active item
 */
export function getActivePreview(
  activeItem: string | null,
  navItems: NavigationItem[],
  centralOrb: CentralOrb
): string | undefined {
  return navItems.find((item) => item.id === activeItem)?.previewImage || 
    (activeItem === centralOrb.id ? centralOrb.previewImage : undefined)
}

/**
 * Get the preview image for the currently hovered item
 */
export function getHoveredPreview(
  hovered: string | null,
  navItems: NavigationItem[],
  centralOrb: CentralOrb
): string | undefined {
  return navItems.find((item) => item.id === hovered)?.previewImage || 
    (hovered === centralOrb.id ? centralOrb.previewImage : undefined)
}