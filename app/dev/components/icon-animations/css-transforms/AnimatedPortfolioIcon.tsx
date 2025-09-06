import { PortfolioIcon } from "../../../../components/svg/navigation-icons"

export default function AnimatedPortfolioIcon() {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <PortfolioIcon size={48} className="animate-spin-slow hover:animate-bounce" />
    </div>
  )
}