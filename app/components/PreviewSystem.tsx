"use client"

import { PreviewWindow } from "../../components/PreviewWindow"
import { CompanionPreview } from "../../components/CompanionPreview"
import { ThumbnailGallery } from "../../components/ThumbnailGallery"
import type { PreviewAnimationType } from "../../lib/types"

interface PreviewSystemProps {
  hovered: string | null
  expanded: string | null
  selected: string | null
  isMobile: boolean
  previewAnimation: PreviewAnimationType
  hoveredPreview: any
  navItems: any[]
  centralOrb: any
  thumbnails: any[]
  onClosePreview: () => void
  onExpandSection: (id: string) => void
}

export function PreviewSystem({
  hovered,
  expanded,
  selected,
  isMobile,
  previewAnimation,
  hoveredPreview,
  navItems,
  centralOrb,
  thumbnails,
  onClosePreview,
  onExpandSection
}: PreviewSystemProps) {
  return (
    <>
      {/* Right Projection Preview */}
      <PreviewWindow
        hovered={hovered}
        expanded={expanded}
        isMobile={isMobile}
        previewAnimation={previewAnimation}
        hoveredPreview={hoveredPreview}
        navItems={navItems}
        centralOrb={centralOrb}
        onClosePreview={onClosePreview}
        onExpandSection={onExpandSection}
      />

      {/* Secondary (companion) Preview */}
      <CompanionPreview
        hovered={hovered}
        expanded={expanded}
        isMobile={isMobile}
        hoveredPreview={hoveredPreview}
      />

      {/* Bottom Right Thumbnails */}
      <ThumbnailGallery
        selected={selected}
        expanded={expanded}
        thumbnails={thumbnails}
      />
    </>
  )
}
