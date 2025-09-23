"use client"

import { motion } from "framer-motion"
import { Waves } from "lucide-react"

export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="p-4 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-full mb-4"
      >
        <Waves className="h-8 w-8 text-white" />
      </motion.div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-muted-foreground"
      >
        Loading...
      </motion.p>
    </div>
  )
}