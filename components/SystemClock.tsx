"use client"

import React, { useState, useEffect } from 'react'

interface SystemClockProps {
  isMobile?: boolean
}

export function SystemClock({ isMobile = false }: SystemClockProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [sessionTime, setSessionTime] = useState(0)

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timeInterval)
  }, [])

  // Track session time
  useEffect(() => {
    const sessionStart = Date.now()
    
    const sessionInterval = setInterval(() => {
      setSessionTime(Math.floor((Date.now() - sessionStart) / 1000))
    }, 1000)

    return () => clearInterval(sessionInterval)
  }, [])

  // Format time to HH:MM:SS
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  // Format session duration
  const formatSessionTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className={`font-mono ${isMobile ? 'text-xs' : 'text-sm'} flex items-center space-x-4`}>
      {/* System Clock */}
      <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-brand-sky-light rounded-full animate-pulse" />
        <span 
          className="text-brand-sky-light font-bold"
          style={{ 
            filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 1)) drop-shadow(0 0 8px rgba(0, 0, 0, 0.8))'
          }}
        >
          SYS
        </span>
        <span 
          className="text-white font-bold tracking-wider"
          style={{ 
            filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 1)) drop-shadow(0 0 6px rgba(255, 255, 255, 0.3))'
          }}
        >
          {formatTime(currentTime)}
        </span>
      </div>

      {/* Session Timer */}
      <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-brand-periwinkle rounded-full animate-pulse" />
        <span 
          className="text-brand-periwinkle font-bold"
          style={{ 
            filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 1)) drop-shadow(0 0 8px rgba(0, 0, 0, 0.8))'
          }}
        >
          SES
        </span>
        <span 
          className="text-white font-bold tracking-wider"
          style={{ 
            filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 1)) drop-shadow(0 0 6px rgba(255, 255, 255, 0.3))'
          }}
        >
          {formatSessionTime(sessionTime)}
        </span>
      </div>
    </div>
  )
}