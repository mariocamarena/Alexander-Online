import { Bar2CSS } from "./Bar2CSS"
import { SocialMedia } from "./SocialMedia"
import { SystemClock } from "./SystemClock"

interface TopBarProps {
  isMobile: boolean
}

export function TopBar({ isMobile }: TopBarProps) {
  return (
    <div className="absolute top-0 left-0 w-full z-35 h-[160px]" style={{ top: "0%" }}>
      <Bar2CSS />
      {/* Clean content positioned between the white lines */}
      <div
        className={`absolute z-40 flex items-center ${isMobile ? 'gap-6 right-4' : 'gap-8 right-10'}`}
        style={{ top: '50%', transform: 'translateY(-50%)' }}
      >
        <SocialMedia isMobile={isMobile} />
        <SystemClock isMobile={isMobile} />
      </div>
    </div>
  )
}