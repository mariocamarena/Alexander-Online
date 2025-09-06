"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const portfolioFiles = [
  { id: 1, name: "ECOMMERCE_SITE", type: "PROJECT", size: "245 KB", date: "12/15/2023" },
  { id: 2, name: "BRAND_SYSTEM", type: "DESIGN", size: "189 KB", date: "11/28/2023" },
  { id: 3, name: "FITNESS_APP", type: "MOBILE", size: "312 KB", date: "12/08/2023" },
  { id: 4, name: "DATA_DASHBOARD", type: "WEBAPP", size: "278 KB", date: "12/01/2023" },
  { id: 5, name: "PORTFOLIO_WEB", type: "WEBSITE", size: "156 KB", date: "11/15/2023" },
  { id: 6, name: "CHAT_ASSISTANT", type: "AI_APP", size: "423 KB", date: "10/30/2023" }
]

export function DreamcastVMU() {
  const [selectedFile, setSelectedFile] = useState(0)

  const currentFile = portfolioFiles[selectedFile]

  return (
    <div className="w-full h-[600px] bg-gradient-to-br from-blue-600 via-orange-500 to-blue-700 relative overflow-hidden">
      {/* Dreamcast Swirl Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-full h-full flex items-center justify-center"
        >
          <div className="w-96 h-96 border-8 border-white rounded-full relative">
            <div className="absolute inset-8 border-4 border-white rounded-full">
              <div className="absolute inset-4 border-2 border-white rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* VMU Screen */}
      <div className="relative max-w-2xl mx-auto mt-8 bg-gray-900 rounded-lg border-4 border-gray-700 shadow-2xl">
        {/* VMU Header */}
        <div className="bg-blue-600 text-white p-4 rounded-t-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">DC</span>
              </div>
              <span className="font-bold">Dreamcast Portfolio VMU</span>
            </div>
            <div className="text-sm">128KB Memory</div>
          </div>
        </div>

        {/* File Browser */}
        <div className="bg-white text-black">
          {/* Toolbar */}
          <div className="border-b border-gray-300 p-2 bg-gray-100">
            <div className="flex justify-between items-center text-sm">
              <span>Portfolio Files</span>
              <span>{portfolioFiles.length} items • 1.8MB used</span>
            </div>
          </div>

          {/* File List Headers */}
          <div className="border-b border-gray-300 p-2 bg-gray-50 text-xs font-bold">
            <div className="grid grid-cols-4 gap-4">
              <span>NAME</span>
              <span>TYPE</span>
              <span>SIZE</span>
              <span>DATE</span>
            </div>
          </div>

          {/* File List */}
          <div className="max-h-80 overflow-y-auto">
            {portfolioFiles.map((file, index) => (
              <motion.div
                key={file.id}
                className={`grid grid-cols-4 gap-4 p-3 border-b border-gray-200 cursor-pointer transition-colors ${
                  selectedFile === index ? 'bg-blue-100 border-blue-300' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedFile(index)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">📁</span>
                  </div>
                  <span className="text-sm font-medium truncate">{file.name}</span>
                </div>
                <span className="text-sm text-gray-600">{file.type}</span>
                <span className="text-sm text-gray-600">{file.size}</span>
                <span className="text-sm text-gray-600">{file.date}</span>
              </motion.div>
            ))}
          </div>

          {/* File Details Panel */}
          <div className="border-t border-gray-300 p-4 bg-gray-50">
            <h3 className="font-bold text-lg mb-2">File Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold">Name:</span>
                <div className="mt-1">{currentFile.name}</div>
              </div>
              <div>
                <span className="font-semibold">Type:</span>
                <div className="mt-1">{currentFile.type}</div>
              </div>
              <div>
                <span className="font-semibold">Size:</span>
                <div className="mt-1">{currentFile.size}</div>
              </div>
              <div>
                <span className="font-semibold">Modified:</span>
                <div className="mt-1">{currentFile.date}</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-gray-300 p-4 bg-white">
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition-colors"
              >
                Load Project
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-orange-500 text-white rounded font-semibold hover:bg-orange-600 transition-colors"
              >
                Copy to Main
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gray-500 text-white rounded font-semibold hover:bg-gray-600 transition-colors"
              >
                Properties
              </motion.button>
            </div>
          </div>
        </div>

        {/* VMU Status Bar */}
        <div className="bg-gray-800 text-white p-2 rounded-b-lg text-xs">
          <div className="flex justify-between items-center">
            <span>Dreamcast Portfolio System v1.0</span>
            <div className="flex items-center gap-4">
              <span>Memory: 126KB Free</span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>VMU Connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dreamcast Branding */}
      <div className="absolute bottom-4 left-4 text-white/80 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">DC</span>
          </div>
          <span>Dreamcast Portfolio Browser</span>
        </div>
      </div>
    </div>
  )
}

