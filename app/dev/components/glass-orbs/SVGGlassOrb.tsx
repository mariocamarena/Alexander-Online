import { OrbSvg } from "../../../components/svg/orb"
import { LogoIcon } from "../../../components/svg/navigation-icons"

export default function SVGGlassOrb() {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Main SVG orb with floating animation */}
      <OrbSvg 
        size={256} 
        className="animate-pulse-glow animate-float" 
      />
      
      {/* Centered icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <LogoIcon size={64} className="drop-shadow-lg" />
      </div>
      
      {/* Additional glow effect for demo */}
      <div className="absolute inset-0 rounded-full bg-gradient-radial from-brand-periwinkle/20 via-transparent to-transparent pointer-events-none" />
    </div>
  )
}