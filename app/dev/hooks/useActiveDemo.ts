import { useState } from "react"

export type DemoType = "css" | "image" | "svg"

export function useActiveDemo(initialDemo: DemoType = "css") {
  const [activeDemo, setActiveDemo] = useState<DemoType>(initialDemo)
  
  return {
    activeDemo,
    setActiveDemo,
    isActive: (demo: DemoType) => activeDemo === demo
  }
}