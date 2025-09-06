import Image from "next/image"
import { OrbSvg } from "../../../components/svg/orb"

export default function SyncFloatGlowSection() {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-orbitron mb-8 text-center">Sync Float + Glow on Orb</h2>
      <p className="text-brand-sky-light text-center mb-12 max-w-3xl mx-auto">
        Your logo with the elegant synchronized float & glow effect integrated on the orb component at different scales.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Original Sync Float + Glow (Logo Only) */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">Sync Float + Glow</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <img 
              src="/AlexanderLogo-01.svg" 
              alt="Sync Float + Glow Logo" 
              className="w-20 h-20 object-contain animate-float-glow-sync"
            />
          </div>
          <p className="text-sm text-brand-sky-light">
            Logo only: Glow peaks when logo floats highest
          </p>
        </div>

        {/* XL Orb + Sync Float + Glow Logo */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">XL Orb Integration</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="relative w-40 h-40">
              <OrbSvg size={160} className="animate-pulse-glow" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src="/AlexanderLogo-01.svg" 
                  alt="XL Orb Logo" 
                  className="w-20 h-20 object-contain animate-float-glow-sync"
                />
              </div>
            </div>
          </div>
          <p className="text-sm text-brand-sky-light">
            160px orb with 80px animated logo
          </p>
        </div>

        {/* Production Scale Integration */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-lg font-orbitron mb-4 text-brand-periwinkle">Production Scale</h3>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="relative w-48 h-48">
              <OrbSvg size={192} className="animate-pulse-glow" />
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src="/AlexanderLogo-01.svg" 
                  alt="Production Orb Logo" 
                  className="w-24 h-24 object-contain animate-float-glow-sync"
                />
              </div>
            </div>
          </div>
          <p className="text-sm text-brand-sky-light">
            192px orb with 96px animated logo
          </p>
        </div>
      </div>
    </div>
  )
}