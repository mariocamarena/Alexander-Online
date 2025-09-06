import { useEffect, useRef } from 'react'

/**
 * Custom hook for auto-hiding preview window after 30 seconds of inactivity
 * @param hovered - The currently hovered item ID
 * @param setHovered - Function to clear the hovered state
 */
export function useAutoHidePreview(
  hovered: string | null,
  setHovered: (value: string | null) => void
) {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // If there's a hovered orb, set a 30-second timer to clear it
    if (hovered) {
      timeoutRef.current = setTimeout(() => {
        setHovered(null)
      }, 30000) // 30 seconds
    }

    // Cleanup timeout on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [hovered, setHovered])

  return timeoutRef
}