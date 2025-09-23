"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const healthMetrics = [
  {
    metric: "pH Level",
    value: "8.1",
    status: "good",
    trend: "stable",
    description: "Optimal range"
  },
  {
    metric: "Dissolved Oxygen",
    value: "7.8 mg/L", 
    status: "excellent",
    trend: "up",
    description: "Above average"
  },
  {
    metric: "Chlorophyll-a",
    value: "2.1 µg/L",
    status: "good", 
    trend: "down",
    description: "Slightly decreasing"
  },
  {
    metric: "Turbidity",
    value: "1.5 NTU",
    status: "excellent",
    trend: "stable",
    description: "Clear waters"
  },
  {
    metric: "Salinity",
    value: "35.2 PSU",
    status: "good",
    trend: "up",
    description: "Normal levels"
  }
]

export function OceanHealthMetrics() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-seaweed bg-seaweed/10"
      case "good": return "text-ocean-blue bg-ocean-blue/10"
      case "warning": return "text-coral bg-coral/10"
      case "critical": return "text-red-600 bg-red-600/10"
      default: return "text-muted-foreground bg-muted"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-seaweed" />
      case "down": return <TrendingDown className="h-4 w-4 text-coral" />
      default: return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-4">
      {healthMetrics.map((metric, index) => (
        <motion.div
          key={metric.metric}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-sm">{metric.metric}</h4>
            {getTrendIcon(metric.trend)}
          </div>
          
          <div className="text-xl font-bold mb-1">{metric.value}</div>
          
          <div className="flex items-center justify-between">
            <span 
              className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(metric.status)}`}
            >
              {metric.status.toUpperCase()}
            </span>
            <span className="text-xs text-muted-foreground">
              {metric.description}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}