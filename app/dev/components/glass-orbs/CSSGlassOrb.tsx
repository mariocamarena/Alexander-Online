export default function CSSGlassOrb() {
  return (
    <div className="relative w-64 h-64">
      {/* Main orb body */}
      <div className="glass-orb-css w-full h-full rounded-full relative overflow-hidden">
        {/* Primary highlight */}
        <div className="absolute top-8 left-12 w-16 h-20 bg-white rounded-full opacity-40 blur-sm" />
        
        {/* Secondary highlight */}
        <div className="absolute top-6 left-8 w-8 h-10 bg-white rounded-full opacity-60 blur-xs" />
        
        {/* Rim light */}
        <div className="absolute inset-2 rounded-full border border-white/20" />
        
        {/* Inner glow */}
        <div className="absolute inset-4 rounded-full bg-gradient-radial from-white/10 to-transparent" />
      </div>
      
      {/* Drop shadow */}
      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-6 bg-black/20 rounded-full blur-md" />
    </div>
  )
}