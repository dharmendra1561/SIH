"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  color: string
  href: string
}

interface FeatureCardProps {
  feature: Feature
  index: number
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = feature.icon
  
  const colorClasses = {
    "ocean-blue": "from-ocean-blue to-ocean-light",
    "ocean-light": "from-ocean-light to-ocean-blue",
    "seaweed": "from-seaweed to-seaweed-light",
    "coral": "from-coral to-coral-light",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        y: -10,
        transition: { type: "spring", stiffness: 300 }
      }}
      className="group"
    >
      <Link href={feature.href}>
        <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300 hover:border-ocean-blue/50">
          <div className="flex flex-col h-full">
            {/* Icon */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={cn(
                "w-16 h-16 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-r",
                colorClasses[feature.color as keyof typeof colorClasses] || "from-ocean-blue to-ocean-light"
              )}
            >
              <Icon className="h-8 w-8 text-white" />
            </motion.div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-3 group-hover:text-ocean-blue transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {feature.description}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-center text-ocean-blue group-hover:text-ocean-dark transition-colors">
              <span className="font-medium">Learn More</span>
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}