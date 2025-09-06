import type React from "react"
import type { Metadata } from "next"
import { Orbitron, Raleway } from "next/font/google"
import "../styles/globals.css"
import { cn } from "@/lib/utils"

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
})

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
})

export const metadata: Metadata = {
  title: "Alexander Online",
  description: "Personal portfolio of Alexander Martinez",
  generator: 'alexander-online'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="m-0 p-0 w-full h-full">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no" />
      </head>
      <body className={cn("min-h-screen bg-background font-raleway antialiased m-0 p-0 w-full h-full overflow-x-hidden", orbitron.variable, raleway.variable)}>
        {children}
      </body>
    </html>
  )
}
