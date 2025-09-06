import { motion } from "framer-motion"

export function CornerText() {
  return (
    <>
      {/* Bottom-left corner text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute z-30 bottom-6 left-6 text-[10px] md:text-xs font-mono text-white/95"
        style={{ textShadow: '0 2px 6px rgba(0,0,0,0.85), 0 0 8px rgba(255,255,255,0.2)', WebkitTextStroke: '0.3px rgba(0,0,0,0.35)' }}
      >
        <div>ALEXANDER ONLINE v2.0</div>
        <div className="mt-0.5">© 2025 Alexander Martinez</div>
      </motion.div>

      {/* Bottom-right corner text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute z-30 bottom-6 right-6 text-[10px] md:text-xs font-mono text-white/95 text-right"
        style={{ textShadow: '0 2px 6px rgba(0,0,0,0.85), 0 0 8px rgba(255,255,255,0.2)', WebkitTextStroke: '0.3px rgba(0,0,0,0.35)' }}
      >
        <div>BUILD 24.12.01</div>
        <div className="mt-0.5">SYSTEM READY</div>
      </motion.div>
    </>
  )
}