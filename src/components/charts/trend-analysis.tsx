"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

const trendData = [
  {
    title: "Data Collection",
    value: "+23%",
    trend: "up",
    timeframe: "vs last month",
    description: "Increased monitoring activity"
  },
  {
    title: "Species Diversity",
    value: "+8%",
    trend: "up", 
    timeframe: "vs last quarter",
    description: "New species identified"
  },
  {
    title: "Research Papers",
    value: "+15%",
    trend: "up",
    timeframe: "vs last year",
    description: "Publications using our data"
  },
  {
    title: "Temperature Anomaly",
    value: "-2.1°C",
    trend: "down",
    timeframe: "vs historical avg",
    description: "Below seasonal average"
  }
]

export function TrendAnalysis() {
  return (
    <div className="space-y-4">
      {trendData.map((item, index) => {
        const isPositive = item.trend === "up"
        const Icon = isPositive ? TrendingUp : TrendingDown
        
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-sm">{item.title}</h4>
              <Icon className={`h-4 w-4 ${isPositive ? "text-seaweed" : "text-coral"}`} />
            </div>
            
            <div className={`text-xl font-bold mb-1 ${isPositive ? "text-seaweed" : "text-coral"}`}>
              {item.value}
            </div>
            
            <div className="text-xs text-muted-foreground mb-1">
              {item.timeframe}
            </div>
            
            <div className="text-xs text-muted-foreground">
              {item.description}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}