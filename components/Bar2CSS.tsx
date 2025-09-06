"use client"

import React from 'react'

export function Bar2CSS() {
  return (
    <div 
      className="relative w-full overflow-hidden"
      style={{
        width: '100%',
        height: '100%',
        aspectRatio: '1920 / 184.62'
      }}
    >
      {/* Top Bar with Gradient */}
      <div 
        className="absolute"
        style={{
          top: '0%',
          left: '0%',
          width: '100%',
          height: '16%', // 29.54 / 184.62 = 16%
          background: `linear-gradient(to right, 
            #58677a 0%, 
            #6a798d 10%, 
            #9babc3 38%, 
            #afbfd8 52%, 
            #9fafc6 63%, 
            #76859a 85%, 
            #58677a 100%)`,
          opacity: 0.9
        }}
      />

      {/* Bottom Bar with Same Gradient */}
      <div 
        className="absolute"
        style={{
          bottom: '0%',
          left: '0%',
          width: '100%',
          height: '16%', // 29.54 / 184.62 = 16% (same as top bar)
          background: `linear-gradient(to right, 
            #58677a 0%, 
            #6a798d 10%, 
            #9babc3 38%, 
            #afbfd8 52%, 
            #9fafc6 63%, 
            #76859a 85%, 
            #58677a 100%)`,
          opacity: 0.9
        }}
      />

      {/* Semi-transparent White Middle Area */}
      <div 
        className="absolute"
        style={{
          top: '16%', // 29.54 / 184.62 = 16%
          left: '0%',
          width: '100%',
          height: '68%', // 125.79 / 184.62 = 68%
          backgroundColor: '#ffffff',
          opacity: 0.35
        }}
      />

      {/* Lines Container */}
      <svg 
        className="absolute"
        viewBox="0 0 1920 184.62"
        style={{
          top: '0px',
          left: '0px',
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      >
        {/* First White Line (no fill, white stroke) */}
        <line 
          x1="477.54" 
          y1="74.46" 
          x2="2520.62" 
          y2="74.46"
          stroke="#ffffff"
          strokeWidth="2"
          strokeMiterlimit="10"
          fill="none"
        />
        
        {/* Second Line (fill + white stroke) */}
        <line 
          x1="503.38" 
          y1="104" 
          x2="2637.54" 
          y2="104"
          stroke="#ffffff"
          strokeWidth="2"
          strokeMiterlimit="10"
          fill="#afbfd8"
        />
      </svg>
    </div>
  )
}