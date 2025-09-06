import { DemoType } from "../../hooks/useActiveDemo"

interface DemoToggleProps {
  activeDemo: DemoType
  setActiveDemo: (demo: DemoType) => void
}

export default function DemoToggle({ activeDemo, setActiveDemo }: DemoToggleProps) {
  const getButtonClasses = (demo: DemoType) => 
    `px-6 py-3 rounded-lg font-medium transition-all ${
      activeDemo === demo
        ? "bg-brand-periwinkle text-brand-slate"
        : "bg-brand-slate text-brand-periwinkle hover:bg-brand-mauve"
    }`

  return (
    <div className="flex flex-wrap gap-4 mb-12">
      <button
        onClick={() => setActiveDemo("css")}
        className={getButtonClasses("css")}
      >
        Pure CSS Recreation
      </button>
      <button
        onClick={() => setActiveDemo("image")}
        className={getButtonClasses("image")}
      >
        Background-Image Approach
      </button>
      <button
        onClick={() => setActiveDemo("svg")}
        className={getButtonClasses("svg")}
      >
        SVG Vector Approach
      </button>
    </div>
  )
}