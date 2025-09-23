"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  Download, 
  Eye, 
  Calendar, 
  MapPin, 
  BarChart3,
  Shield,
  ShieldCheck,
  type LucideIcon
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Dataset {
  id: string
  title: string
  description: string
  category: string
  icon: LucideIcon
  size: string
  records: string
  lastUpdated: string
  location: string
  tags: string[]
  downloadCount: number
  accessLevel: string
  format: string[]
  color: string
}

interface DatasetCardProps {
  dataset: Dataset
  index: number
}

export function DatasetCard({ dataset, index }: DatasetCardProps) {
  const Icon = dataset.icon
  
  const colorClasses = {
    "ocean-blue": "from-ocean-blue to-ocean-light",
    "ocean-light": "from-ocean-light to-ocean-blue", 
    "seaweed": "from-seaweed to-seaweed-light",
    "coral": "from-coral to-coral-light",
  }

  const getAccessIcon = (level: string) => {
    return level === "Public" ? ShieldCheck : Shield
  }

  const AccessIcon = getAccessIcon(dataset.accessLevel)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300 hover:border-ocean-blue/50">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={cn(
                "w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-r",
                colorClasses[dataset.color as keyof typeof colorClasses] || "from-ocean-blue to-ocean-light"
              )}
            >
              <Icon className="h-7 w-7 text-white" />
            </motion.div>

            <div className="flex items-center space-x-2">
              <AccessIcon className={cn(
                "h-4 w-4",
                dataset.accessLevel === "Public" ? "text-seaweed" : "text-coral"
              )} />
              <span className={cn(
                "text-xs font-medium px-2 py-1 rounded-full",
                dataset.accessLevel === "Public" 
                  ? "bg-seaweed/10 text-seaweed" 
                  : "bg-coral/10 text-coral"
              )}>
                {dataset.accessLevel}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-ocean-blue bg-ocean-blue/10 px-2 py-1 rounded-full">
                {dataset.category}
              </span>
              <span className="text-xs text-muted-foreground">
                {dataset.downloadCount.toLocaleString()} downloads
              </span>
            </div>

            <h3 className="text-xl font-semibold mb-3 group-hover:text-ocean-blue transition-colors line-clamp-2">
              {dataset.title}
            </h3>

            <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
              {dataset.description}
            </p>

            {/* Metadata */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <BarChart3 className="h-4 w-4 mr-2 text-ocean-blue" />
                <span>{dataset.records} records • {dataset.size}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2 text-seaweed" />
                <span>{dataset.location}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2 text-coral" />
                <span>Updated {new Date(dataset.lastUpdated).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {dataset.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {dataset.tags.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{dataset.tags.length - 3} more
                </span>
              )}
            </div>

            {/* Formats */}
            <div className="mb-6">
              <span className="text-xs font-medium text-muted-foreground mb-2 block">
                Available Formats:
              </span>
              <div className="flex flex-wrap gap-1">
                {dataset.format.map((format) => (
                  <span
                    key={format}
                    className="text-xs bg-background border border-border px-2 py-1 rounded"
                  >
                    {format}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <Link
              href={`/datasets/${dataset.id}`}
              className="flex-1 bg-muted hover:bg-muted/80 text-foreground px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <Eye className="h-4 w-4" />
              <span>View Details</span>
            </Link>
            <button className="bg-gradient-to-r from-ocean-blue to-ocean-light hover:from-ocean-dark hover:to-ocean-blue text-white px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}