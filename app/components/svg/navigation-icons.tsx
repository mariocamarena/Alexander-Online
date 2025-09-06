"use client"

import { cn } from "@/lib/utils"
import { useId } from "react"

type IconProps = {
  className?: string
  size?: number
}

// About icon - user/person silhouette
export function AboutIcon({ className, size = 24 }: IconProps) {
  const uniqueId = useId()
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("nav-icon", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`aboutGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f7ff" />
          <stop offset="100%" stopColor="#afbfd8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="8" r="3" fill={`url(#aboutGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" fill="none" stroke={`url(#aboutGrad-${uniqueId})`} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

// Resume icon - document with lines
export function ResumeIcon({ className, size = 24 }: IconProps) {
  const uniqueId = useId()
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("nav-icon", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`resumeGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f7ff" />
          <stop offset="100%" stopColor="#afbfd8" />
        </linearGradient>
      </defs>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill={`url(#resumeGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
      <path d="M14,2 L14,8 L20,8" fill="none" stroke="#7f84a0" strokeWidth="1" strokeLinejoin="round"/>
      <line x1="16" y1="13" x2="8" y2="13" stroke="#58677a" strokeWidth="1"/>
      <line x1="16" y1="17" x2="8" y2="17" stroke="#58677a" strokeWidth="1"/>
      <line x1="10" y1="9" x2="8" y2="9" stroke="#58677a" strokeWidth="1"/>
    </svg>
  )
}

// Portfolio icon - grid/gallery
export function PortfolioIcon({ className, size = 24 }: IconProps) {
  const uniqueId = useId()
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("nav-icon", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`portfolioGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f7ff" />
          <stop offset="100%" stopColor="#afbfd8" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="7" height="7" rx="1" fill={`url(#portfolioGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1" fill={`url(#portfolioGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1" fill={`url(#portfolioGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1" fill={`url(#portfolioGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
    </svg>
  )
}

// Contact icon - message/mail
export function ContactIcon({ className, size = 24 }: IconProps) {
  const uniqueId = useId()
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("nav-icon", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`contactGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f7ff" />
          <stop offset="100%" stopColor="#afbfd8" />
        </linearGradient>
      </defs>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill={`url(#contactGrad-${uniqueId})`} stroke="#7f84a0" strokeWidth="1"/>
      <path d="M22 6l-10 7L2 6" fill="none" stroke="#58677a" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

// Logo icon - stylized "A" or orbital design
export function LogoIcon({ className, size = 24 }: IconProps) {
  const uniqueId = useId()
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={cn("nav-icon", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`logoGrad-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f7ff" />
          <stop offset="100%" stopColor="#afbfd8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="8" fill="none" stroke={`url(#logoGrad-${uniqueId})`} strokeWidth="2"/>
      <circle cx="12" cy="12" r="4" fill="none" stroke={`url(#logoGrad-${uniqueId})`} strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="1.5" fill={`url(#logoGrad-${uniqueId})`}/>
      <path d="M12 4v4M20 12h-4M12 20v-4M4 12h4" stroke={`url(#logoGrad-${uniqueId})`} strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
} 