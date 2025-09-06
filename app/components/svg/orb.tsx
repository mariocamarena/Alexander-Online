"use client"

import { cn } from "@/lib/utils"
import { useId } from "react"

type OrbSvgProps = {
  className?: string
  size?: number
}

export function OrbSvg({ className, size = 100 }: OrbSvgProps) {
  // Use React's useId hook for consistent server/client IDs
  const uniqueId = useId()
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={cn("orb-svg", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Main orb gradient */}
        <radialGradient id={`orbGradient-${uniqueId}`} cx="0.3" cy="0.3" r="0.8">
          <stop offset="0%" stopColor="#f1f7ff" stopOpacity="0.9" />
          <stop offset="20%" stopColor="#daedff" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#afbfd8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#7f84a0" stopOpacity="0.9" />
        </radialGradient>
        
        {/* Inner highlight */}
        <radialGradient id={`innerHighlight-${uniqueId}`} cx="0.25" cy="0.25" r="0.4">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        
        {/* Outer glow filter */}
        <filter id={`outerGlow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>
        
        {/* Inner shadow */}
        <filter id={`innerShadow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
          <feOffset dx="1" dy="1" result="offset"/>
          <feFlood floodColor="#58677a" floodOpacity="0.3"/>
          <feComposite in2="offset" operator="in"/>
          <feMerge> 
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer glow circle */}
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="#afbfd8"
        strokeWidth="0.5"
        strokeOpacity="0.4"
        filter={`url(#outerGlow-${uniqueId})`}
      />
      
      {/* Main orb body */}
      <circle
        cx="50"
        cy="50"
        r="40"
        fill={`url(#orbGradient-${uniqueId})`}
        filter={`url(#innerShadow-${uniqueId})`}
      />
      
      {/* Inner highlight */}
      <circle
        cx="50"
        cy="50"
        r="35"
        fill={`url(#innerHighlight-${uniqueId})`}
      />
      
      {/* Rim highlight */}
      <circle
        cx="50"
        cy="50"
        r="39"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.8"
        strokeOpacity="0.3"
      />
    </svg>
  )
} 