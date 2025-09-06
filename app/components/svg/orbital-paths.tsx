"use client"

import { cn } from "@/lib/utils"
import { useId } from "react"

type OrbitalPathsProps = {
  className?: string
  width?: number
  height?: number
}

export function OrbitalPaths({ className, width = 400, height = 600 }: OrbitalPathsProps) {
  const uniqueId = useId()
  
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 400 600"
      className={cn("orbital-paths", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Path gradient */}
        <linearGradient id={`pathGradient-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#afbfd8" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#7f84a0" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#58677a" stopOpacity="0.2" />
        </linearGradient>
        
        {/* Glow filter */}
        <filter id={`pathGlow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>
      </defs>
      
      {/* Central hub to satellites paths */}
      <g filter={`url(#pathGlow-${uniqueId})`}>
        {/* Path to top-left (About) */}
        <path
          d="M200 300 Q150 200 120 150"
          fill="none"
          stroke={`url(#pathGradient-${uniqueId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="5,3"
          className="animate-pulse"
        />
        
        {/* Path to bottom-left (Contact) */}
        <path
          d="M200 300 Q100 400 80 480"
          fill="none"
          stroke={`url(#pathGradient-${uniqueId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="5,3"
          className="animate-pulse"
        />
        
        {/* Path to right (Portfolio) */}
        <path
          d="M200 300 Q280 300 320 310"
          fill="none"
          stroke={`url(#pathGradient-${uniqueId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="5,3"
          className="animate-pulse"
        />
        
        {/* Path to bottom-right (Resume) */}
        <path
          d="M200 300 Q250 400 280 450"
          fill="none"
          stroke={`url(#pathGradient-${uniqueId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="5,3"
          className="animate-pulse"
        />
      </g>
      
      {/* Orbital rings around central hub */}
      <g opacity="0.3">
        <circle
          cx="200"
          cy="300"
          r="100"
          fill="none"
          stroke="#afbfd8"
          strokeWidth="0.5"
          strokeDasharray="3,6"
        />
        <circle
          cx="200"
          cy="300"
          r="150"
          fill="none"
          stroke="#7f84a0"
          strokeWidth="0.3"
          strokeDasharray="2,8"
        />
      </g>
    </svg>
  )
} 