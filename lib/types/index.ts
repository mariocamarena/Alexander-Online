export type PreviewAnimationType = "ps2" | "glow" | "blur" | "portal" | "breathe" | "emerge" | "drift" | "shimmer" | "depth" | "warm"

export interface IconSizeConfig {
  desktop: number
  mobile: number
}

export interface IconSizes {
  central: IconSizeConfig
  about: IconSizeConfig
  portfolio: IconSizeConfig
  resume: IconSizeConfig
  contact: IconSizeConfig
}

export interface Position {
  left: string
  top: string
  width: string
  height: string
}

export interface NavigationItem {
  id: string
  name: string
  iconType: "about" | "resume" | "portfolio" | "contact"
  href: string
  previewImage: string
  position: Position
  iconSize: number
  animationClasses: string
}

export interface CentralOrb {
  id: string
  name: string
  iconType: "logo"
  previewImage: string
  position: Position
  iconSize: number
}

export interface Thumbnail {
  id: number
  src: string
}

export interface CanvasConfig {
  width: number
  height: number
}

export interface AnchorPoint {
  x: number
  y: number
}

export interface CanvasTranslate {
  x: number
  y: number
}