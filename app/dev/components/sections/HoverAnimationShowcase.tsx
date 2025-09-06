import { OrbSvg } from "../../../components/svg/orb"

export default function HoverAnimationShowcase() {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-orbitron mb-8 text-center">Hover Animation Variations</h2>
      <p className="text-brand-sky-light text-center mb-12 max-w-3xl mx-auto">
        Testing subtle hover interactions for the orb, logo, and combined effects. Each maintains the elegant visual language while adding responsive delight.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* 1. 3D Tilt + Logo Scale */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">3D Tilt + Logo Scale</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="relative w-40 h-40 group cursor-pointer" style={{ perspective: "1000px" }}>
              <div 
                className="transition-transform duration-500 ease-out group-hover:rotate-12" 
                style={{ transformStyle: "preserve-3d" }}
              >
                <OrbSvg 
                  size={160} 
                  className="animate-pulse-glow" 
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center group-hover:scale-125 transition-transform duration-300 ease-out">
                <img 
                  src="/AlexanderLogo-01.svg" 
                  alt="3D Tilt Logo Scale" 
                  className="w-20 h-20 object-contain animate-float-glow-sync"
                />
              </div>
            </div>
          </div>
          <p className="text-sm text-brand-sky-light">
            Orb tilts in 3D space, logo grows
          </p>
        </div>

        {/* 2. Magnetic Pull Effect */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">Magnetic Pull Effect</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="relative w-40 h-40 group cursor-pointer">
              <OrbSvg 
                size={160} 
                className="animate-pulse-glow transition-transform duration-300 ease-out group-hover:scale-95" 
              />
              <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 group-hover:brightness-125 transition-all duration-300 ease-out">
                <img 
                  src="/AlexanderLogo-01.svg" 
                  alt="Magnetic Pull Effect" 
                  className="w-20 h-20 object-contain animate-float-glow-sync"
                />
              </div>
            </div>
          </div>
          <p className="text-sm text-brand-sky-light">
            Orb contracts as logo expands and brightens
          </p>
        </div>

        {/* 3. Ripple Wave Effect */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">Ripple Wave Effect</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="relative w-40 h-40 group cursor-pointer">
              <OrbSvg 
                size={160} 
                className="animate-pulse-glow" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src="/AlexanderLogo-01.svg" 
                  alt="Ripple Wave Effect" 
                  className="w-20 h-20 object-contain animate-float-glow-sync"
                />
              </div>
              {/* Ripple effect overlay */}
              <div className="absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 scale-100 opacity-0 transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-100 group-hover:border-brand-periwinkle/10"></div>
            </div>
          </div>
          <p className="text-sm text-brand-sky-light">
            Ripple expands outward from orb center
          </p>
        </div>

        {/* 4. Combined Effect - Ripple + Brightness + Scale */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center border-2 border-brand-periwinkle/30">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">✨ Ultimate Combination</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="relative w-40 h-40 group cursor-pointer">
              {/* Orb with ripple effect */}
              <OrbSvg 
                size={160} 
                className="animate-pulse-glow" 
              />
              {/* Logo with brightness + scale */}
              <div className="absolute inset-0 flex items-center justify-center group-hover:scale-125 group-hover:brightness-125 transition-all duration-400 ease-out">
                <img 
                  src="/AlexanderLogo-01.svg" 
                  alt="Ultimate Combination" 
                  className="w-20 h-20 object-contain animate-float-glow-sync"
                />
              </div>
              {/* Ripple effect overlay */}
              <div className="absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 scale-100 opacity-0 transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-100 group-hover:border-brand-periwinkle/10"></div>
            </div>
          </div>
          <p className="text-sm text-brand-sky-light">
            Ripple wave + logo brightness + logo scale combined
          </p>
        </div>

      </div>

      {/* New Section: Refined Ultimate Orb */}
      <div className="mt-16">
        <h2 className="text-3xl font-orbitron mb-8 text-center">🎯 Refined Ultimate Orb</h2>
        <p className="text-brand-sky-light text-center mb-12 max-w-3xl mx-auto">
          Taking the Ultimate Combination concept and refining it into a cohesive, production-ready orb component with enhanced glow effects.
        </p>

        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-brand-slate/30 to-brand-slate/10 rounded-2xl p-8 text-center border-2 border-brand-periwinkle/40 max-w-md">
            <h3 className="text-xl font-orbitron mb-6 text-brand-periwinkle">🌟 Refined Master Orb</h3>
            <div className="flex flex-col items-center gap-6 mb-6">
              <div className="relative w-48 h-48 group cursor-pointer">
                {/* Enhanced Orb with synchronized glow */}
                <OrbSvg 
                  size={192} 
                  className="animate-pulse-glow transition-all duration-500 ease-out group-hover:drop-shadow-[0_0_20px_rgba(175,191,216,0.4)]" 
                />
                
                {/* Enhanced Logo with full sync effects */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-[1.2] group-hover:brightness-125 transition-all duration-500 ease-out">
                  <img 
                    src="/AlexanderLogo-01.svg" 
                    alt="Refined Master Orb" 
                    className="w-24 h-24 object-contain animate-float-glow-sync transition-all duration-500 ease-out group-hover:drop-shadow-[0_0_15px_rgba(241,247,255,0.5)]"
                  />
                </div>
                
                {/* Primary Ripple Wave */}
                <div className="absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 scale-100 opacity-0 transition-all duration-600 ease-out group-hover:scale-[1.25] group-hover:opacity-100 group-hover:border-brand-periwinkle/12"></div>
                
                {/* Secondary Ripple Wave (delayed) */}
                <div className="absolute inset-0 rounded-full border border-brand-sky-light/20 scale-100 opacity-0 transition-all duration-800 delay-150 ease-out group-hover:scale-[1.35] group-hover:opacity-60 group-hover:border-brand-sky-light/8"></div>
              </div>
            </div>
            
            <div className="text-sm text-brand-sky-light space-y-2 text-left">
              <p><strong>✨ Refined Effects:</strong></p>
              <p>• Orb: Subtle glow enhancement (pulse-glow + gentle drop-shadow)</p>
              <p>• Logo: Scale 120% + brightness 125% + soft glow</p>
              <p>• Primary ripple: Scale 125% with periwinkle border</p>
              <p>• Secondary ripple: Scale 135% with sky-light border (delayed)</p>
              <p>• All effects synchronized with float-glow-sync</p>
            </div>
          </div>
        </div>
      </div>

      {/* New Section: Simplified Ultimate Orb */}
      <div className="mt-16">
        <h2 className="text-3xl font-orbitron mb-8 text-center">🎯 Simplified Ultimate Orb</h2>
        <p className="text-brand-sky-light text-center mb-12 max-w-3xl mx-auto">
          Clean, elegant version using the simple ripple effect from Ultimate Combination with refined sync glow effects.
        </p>

        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-brand-slate/20 to-brand-slate/5 rounded-2xl p-8 text-center border border-brand-sky-light/30 max-w-md">
            <h3 className="text-xl font-orbitron mb-6 text-brand-sky-light">🌊 Simplified Master Orb</h3>
            <div className="flex flex-col items-center gap-6 mb-6">
              <div className="relative w-48 h-48 group cursor-pointer">
                {/* Clean Orb with base glow */}
                <OrbSvg 
                  size={192} 
                  className="animate-pulse-glow" 
                />
                
                {/* Logo with moderate effects */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-125 group-hover:brightness-125 transition-all duration-400 ease-out">
                  <img 
                    src="/AlexanderLogo-01.svg" 
                    alt="Simplified Master Orb" 
                    className="w-24 h-24 object-contain animate-float-glow-sync"
                  />
                </div>
                
                {/* Single Ripple Effect (like Ultimate Combination) */}
                <div className="absolute inset-0 rounded-full border-2 border-brand-periwinkle/30 scale-100 opacity-0 transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-100 group-hover:border-brand-periwinkle/10"></div>
              </div>
            </div>
            
            <div className="text-sm text-brand-sky-light space-y-2 text-left">
              <p><strong>🌊 Simplified Effects:</strong></p>
              <p>• Orb: Clean pulse-glow animation (no hover enhancements)</p>
              <p>• Logo: Scale 125% + brightness 125%</p>
              <p>• Single ripple: Scale 125% with periwinkle border fade</p>
              <p>• Minimal, elegant interaction inspired by Ultimate Combination</p>
              <p>• Maintains float-glow-sync foundation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Note */}
      <div className="mt-12 bg-brand-slate/10 rounded-xl p-6">
        <h3 className="text-xl font-orbitron mb-4 text-brand-periwinkle">Hover Effect Evolution</h3>
        <div className="text-sm text-brand-sky-light space-y-2">
          <p>• <strong>3D Tilt + Logo Scale:</strong> Orb tilts in 3D space while logo grows to 125%</p>
          <p>• <strong>Magnetic Pull Effect:</strong> Orb contracts while logo expands and brightens</p>
          <p>• <strong>Ripple Wave Effect:</strong> Expanding circular ripple emanates from orb center</p>
          <p>• <strong>Ultimate Combination:</strong> All best aspects unified - ripple + brightness + scale</p>
          <p>• <strong>🌟 Refined Master Orb:</strong> Toned-down version with subtle glow effects and dual ripples</p>
          <p>• <strong>🌊 Simplified Master Orb:</strong> Clean, minimal version using single ripple effect from Ultimate Combination</p>
          <p>• All effects maintain the elegant float-glow-sync base animation from the original implementation</p>
        </div>
      </div>
    </div>
  )
}