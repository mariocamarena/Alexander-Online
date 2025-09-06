import { motion, AnimatePresence } from "framer-motion"
import { getPreviewAnimation } from "../lib/animations/previewAnimations"
import { useTypewriter } from "../hooks/useTypewriter"

interface CompanionPreviewProps {
  hovered: string | null
  expanded: string | null
  isMobile: boolean
  hoveredPreview: string | undefined
}

// Section descriptions for the terminal typewriter effect
const sectionDescriptions: Record<string, string> = {
  home: "Welcome to Alexander's digital portfolio. Navigate through the orbital interface to explore different sections of my professional journey.",
  about: "Personal background, interests, and the story behind my passion for technology and innovation. Get to know the person behind the code.",
  resume: "Professional experience, technical skills, education history, and career achievements. A comprehensive overview of my qualifications.",
  portfolio: "Featured projects, case studies, and technical demonstrations. Showcasing real-world applications of my development expertise.",
  contact: "Connect with me through various channels. Let's discuss opportunities, collaborations, or just have a conversation about technology."
}

export function CompanionPreview({
  hovered,
  expanded,
  isMobile,
  hoveredPreview
}: CompanionPreviewProps) {
  const currentDescription = hovered ? sectionDescriptions[hovered] || '' : ''
  const currentFileName = hovered ? `${hovered.toUpperCase()}.TXT` : 'WELCOME.TXT'
  
  const { displayText, isTyping } = useTypewriter({ 
    text: currentDescription, 
    speed: 25, // Faster typing - 25ms per character
    startDelay: 100 // Reduced delay for snappier transitions
  })

  return (
    <AnimatePresence>
      {hovered && !expanded && !isMobile && (
        <motion.div
          key={hovered} // Force remount when hovered item changes
          {...getPreviewAnimation()}
          className="absolute z-40 backdrop-blur-sm bg-slate-900/20 border rounded-lg overflow-hidden border-brand-periwinkle/30"
          style={{
            right: '1%',
            bottom: '72px',
            width: '48%',
            height: '140px',
          }}
        >
          {/* Terminal Header */}
          <div className="h-8 border-b-2 border-brand-periwinkle/60 flex items-center px-3">
            {/* File Path */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-brand-periwinkle">C://ALEXANDER_ONLINE/</span>
              <span className="text-brand-sky-light">{currentFileName}</span>
            </div>
          </div>

          {/* Terminal Content */}
          <div className="p-4 font-mono text-sm h-full leading-5">
            <div className="inline-block">
              <span className="text-brand-periwinkle mr-2 align-top">$</span>
              <span className="text-white align-top">{displayText}</span>
              {/* Blinking Cursor */}
              <motion.span
                key={`cursor-${hovered}`} // Reset cursor animation when orb changes
                className="inline-block w-2 h-5 ml-1 bg-brand-periwinkle align-top"
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}