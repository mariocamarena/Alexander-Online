import type { IconSizes, Thumbnail } from '../types'

// Icon size configuration - responsive for mobile
export const iconSizes: IconSizes = {
  central: {
    desktop: 180,
    mobile: 120
  },
  about: {
    desktop: 50,
    mobile: 40
  },
  portfolio: {
    desktop: 50,
    mobile: 40
  },
  resume: {
    desktop: 50,
    mobile: 40
  },
  contact: {
    desktop: 50,
    mobile: 40
  },
}

// Thumbnail data for preview gallery
export const thumbnails: Thumbnail[] = [
  { id: 1, src: "/placeholder.svg?width=147&height=97" },
  { id: 2, src: "/placeholder.svg?width=147&height=97" },
  { id: 3, src: "/placeholder.svg?width=147&height=97" },
  { id: 4, src: "/placeholder.svg?width=147&height=97" },
  { id: 5, src: "/placeholder.svg?width=147&height=97" },
]