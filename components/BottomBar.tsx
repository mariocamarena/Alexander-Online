import Image from "next/image"

export function BottomBar() {
  return (
    <div className="absolute left-0 z-5 h-32 w-full" style={{ bottom: "10%" }}>
      <Image src="/Bar1.png" alt="" fill className="object-cover" />
    </div>
  )
}