import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import type { Thumbnail } from "../lib/types"

interface ThumbnailGalleryProps {
  selected: string | null
  expanded: string | null
  thumbnails: Thumbnail[]
}

export function ThumbnailGallery({ selected, expanded, thumbnails }: ThumbnailGalleryProps) {
  return (
    <AnimatePresence>
      {selected && !expanded && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.3 }}
          className="absolute z-20 flex"
          style={{
            right: "5%",
            bottom: "15%",
            gap: "0.35%",
          }}
        >
          {thumbnails.map((thumb) => (
            <motion.div
              key={thumb.id}
              whileHover={{ scale: 1.1, y: -10 }}
              className="bg-white/20 border-2 border-brand-periwinkle overflow-hidden cursor-pointer rounded-lg"
              style={{
                width: "7.65%",
                height: "9%",
                aspectRatio: "147/97",
              }}
            >
              <Image
                src={thumb.src || "/placeholder.svg"}
                alt={`Thumbnail ${thumb.id}`}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}