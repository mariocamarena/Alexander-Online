export default function ImageGlassOrb() {
  return (
    <div className="relative w-64 h-64">
      {/* Base orb using background-image approach */}
      <div 
        className="glass-orb-image w-full h-full rounded-full relative overflow-hidden"
        style={{
          // In real implementation, this would be: backgroundImage: "url('/glass-orb-reference.png')"
          // For now, using CSS gradient that matches the uploaded image
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* CSS enhancements over the background image */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-slate-900/10" />
        
        {/* Primary highlight enhancement */}
        <div className="absolute top-4 left-6 w-20 h-24 bg-white rounded-full opacity-30 blur-md" />
        
        {/* Secondary highlight */}
        <div className="absolute top-8 left-12 w-8 h-12 bg-white rounded-full opacity-50 blur-sm" />
        
        {/* Rim enhancement */}
        <div className="absolute inset-1 rounded-full border border-white/20" />
        
        {/* Additional depth */}
        <div className="absolute bottom-4 right-4 w-16 h-12 bg-slate-900 rounded-full opacity-10 blur-lg" />
      </div>
      
      {/* Enhanced drop shadow */}
      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-52 h-8 bg-black/30 rounded-full blur-xl" />
    </div>
  )
}