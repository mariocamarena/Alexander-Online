"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useActiveDemo } from "./hooks/useActiveDemo"
import { CSSGlassOrb, ImageGlassOrb, SVGGlassOrb } from "./components/glass-orbs"
import DemoToggle from "./components/sections/DemoToggle"
import ComparisonGrid from "./components/sections/ComparisonGrid"
import IconAnimationExamples from "./components/icon-animations/IconAnimationExamples"
import ImplementationExamples from "./components/sections/ImplementationExamples"
import SyncFloatGlowSection from "./components/sections/SyncFloatGlowSection"
import HoverAnimationShowcase from "./components/sections/HoverAnimationShowcase"
import PreviewAnimationShowcase from "./components/sections/PreviewAnimationShowcase"
import GamePortfolioShowcase from "./components/sections/GamePortfolioShowcase"

export default function DevPage() {
  const { activeDemo, setActiveDemo } = useActiveDemo()

  const getDemoContent = () => {
    switch (activeDemo) {
      case "css": return <CSSGlassOrb />
      case "image": return <ImageGlassOrb />
      case "svg": return <SVGGlassOrb />
    }
  }

  const getDemoDescription = () => {
    switch (activeDemo) {
      case "css": return "Recreated using only CSS gradients, shadows, and pseudo-elements"
      case "image": return "Using optimized background-image with CSS enhancements"
      case "svg": return "Scalable vector graphics with gradients, filters, and perfect animations"
    }
  }

  const getDemoTitle = () => {
    switch (activeDemo) {
      case "css": return "Pure CSS Glass Orb"
      case "image": return "Background-Image Glass Orb"
      case "svg": return "SVG Vector Glass Orb"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-8">
      {/* Navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-brand-bg-light hover:text-white transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        <span>Back to Home</span>
      </Link>

      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <h1 className="font-orbitron text-4xl font-bold mb-4">Dev Playground</h1>
        <p className="text-brand-sky-light mb-8">
          Experimenting with different approaches to recreate the glass orb design
        </p>

        {/* Demo Toggle */}
        <DemoToggle activeDemo={activeDemo} setActiveDemo={setActiveDemo} />

        {/* Demo Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Demo */}
          <div className="flex flex-col items-center justify-center min-h-[500px]">
            <h2 className="text-2xl font-orbitron mb-8">{getDemoTitle()}</h2>
            {getDemoContent()}
            <p className="text-brand-sky-light mt-8 text-center max-w-md">
              {getDemoDescription()}
            </p>
          </div>

          {/* Right Side - Original Reference */}
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-2xl font-orbitron mb-8">Original Reference</h2>
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 flex items-center justify-center">
              <span className="text-slate-600 text-sm">Original Orb Reference</span>
            </div>
            <p className="text-brand-sky-light mt-8 text-center max-w-md">
              Target design: Glass-like orb with realistic highlights, shadows, and depth
            </p>
          </div>
        </div>

        {/* Modular Sections */}
        <ComparisonGrid />
        <IconAnimationExamples />
        <ImplementationExamples />
        <SyncFloatGlowSection />
        <HoverAnimationShowcase />
        <PreviewAnimationShowcase />
        <GamePortfolioShowcase />
      </div>
    </div>
  )
} 