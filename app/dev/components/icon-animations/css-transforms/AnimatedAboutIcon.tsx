import { AboutIcon } from "../../../../components/svg/navigation-icons"

export default function AnimatedAboutIcon() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <AboutIcon size={48} className="animate-pulse hover:scale-110 transition-transform duration-300" />
    </div>
  )
}