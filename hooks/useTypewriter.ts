import { useState, useEffect, useRef } from 'react'

interface UseTypewriterOptions {
  text: string
  speed?: number // milliseconds per character
  startDelay?: number // delay before starting to type
}

export function useTypewriter({ text, speed = 50, startDelay = 0 }: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  
  // Use refs to track active timers for proper cleanup
  const startTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const typeIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Clear any existing timers
    if (startTimeoutRef.current) {
      clearTimeout(startTimeoutRef.current)
      startTimeoutRef.current = null
    }
    if (typeIntervalRef.current) {
      clearInterval(typeIntervalRef.current)
      typeIntervalRef.current = null
    }

    // Reset state immediately
    setDisplayText('')
    setIsTyping(false)
    setIsComplete(false)

    if (!text) return

    startTimeoutRef.current = setTimeout(() => {
      setIsTyping(true)
      let index = 0

      typeIntervalRef.current = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1))
          index++
        } else {
          if (typeIntervalRef.current) {
            clearInterval(typeIntervalRef.current)
            typeIntervalRef.current = null
          }
          setIsTyping(false)
          setIsComplete(true)
        }
      }, speed)
    }, startDelay)

    // Cleanup function
    return () => {
      if (startTimeoutRef.current) {
        clearTimeout(startTimeoutRef.current)
        startTimeoutRef.current = null
      }
      if (typeIntervalRef.current) {
        clearInterval(typeIntervalRef.current)
        typeIntervalRef.current = null
      }
    }
  }, [text, speed, startDelay])

  return { displayText, isTyping, isComplete }
}