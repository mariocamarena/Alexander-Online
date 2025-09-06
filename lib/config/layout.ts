import type { CanvasConfig, AnchorPoint } from '../types'

// Canvas configuration for desktop layout
export const BASE_CANVAS: CanvasConfig = { width: 1920, height: 1080 }

// Central anchor point for consistent positioning
export const CENTRAL_ANCHOR: AnchorPoint = { x: 0.213, y: 0.519 }

// Mobile canvas positioning offsets
export const MOBILE_CANVAS_X_OFFSET = -40 // px left shift on mobile
export const MOBILE_CANVAS_Y_OFFSET = -50 // px up shift on mobile

// Mobile scaling factors
export const MOBILE_ORB_SCALE = 0.6 // 40% smaller orbs on mobile
export const MOBILE_SATELLITE_RADIUS_SCALE = 0.65 // Satellite radius scaling on mobile