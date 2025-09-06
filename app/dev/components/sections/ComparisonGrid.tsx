import { CSSGlassOrb, ImageGlassOrb, SVGGlassOrb } from "../glass-orbs"

export default function ComparisonGrid() {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-orbitron mb-8 text-center">All Approaches Comparison</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* CSS Approach */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-xl font-orbitron mb-4 text-brand-periwinkle">Pure CSS</h3>
          <div className="flex justify-center mb-4">
            <div className="scale-75">
              <CSSGlassOrb />
            </div>
          </div>
          <ul className="text-sm text-brand-sky-light space-y-2">
            <li>✅ No external files needed</li>
            <li>✅ Fully customizable</li>
            <li>⚠️ Complex gradients</li>
            <li>⚠️ Browser compatibility</li>
          </ul>
        </div>

        {/* Image Approach */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-xl font-orbitron mb-4 text-brand-periwinkle">Background-Image</h3>
          <div className="flex justify-center mb-4">
            <div className="scale-75">
              <ImageGlassOrb />
            </div>
          </div>
          <ul className="text-sm text-brand-sky-light space-y-2">
            <li>✅ Photorealistic result</li>
            <li>✅ Easy to implement</li>
            <li>⚠️ File size considerations</li>
            <li>⚠️ Scaling limitations</li>
          </ul>
        </div>

        {/* SVG Approach */}
        <div className="bg-brand-slate/20 rounded-xl p-6 text-center">
          <h3 className="text-xl font-orbitron mb-4 text-brand-periwinkle">SVG Vector</h3>
          <div className="flex justify-center mb-4">
            <div className="scale-75">
              <SVGGlassOrb />
            </div>
          </div>
          <ul className="text-sm text-brand-sky-light space-y-2">
            <li>✅ Infinitely scalable</li>
            <li>✅ Perfect animations</li>
            <li>✅ Small file size</li>
            <li>✅ Full CSS control</li>
          </ul>
        </div>
      </div>
    </div>
  )
}