import Image from "next/image"
import Link from "next/link"

export function Logo() {
  return (
    <div className="absolute z-40 top-12 left-4">
      <Link href="/">
        <Image src="/logo.png" alt="Alexander Online Logo" width={240} height={48} priority />
      </Link>
    </div>
  )
}