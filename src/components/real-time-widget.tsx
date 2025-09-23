"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Activity,
  Thermometer,
  Droplets,
  Wind,
  Waves,
  RefreshCw
} from "lucide-react"

interface RealTimeData {
  temperature: number
  salinity: number
  waveHeight: number
  windSpeed: number
  lastUpdate: Date
}

export function RealTimeWidget() {
  const [data, setData] = useState<RealTimeData>({
    temperature: 24.8,
    salinity: 35.2,
    waveHeight: 1.2,
    windSpeed: 12.5,
    lastUpdate: new Date()
  })

  const [isUpdating, setIsUpdating] = useState(false)

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        temperature: +(prev.temperature + (Math.random() - 0.5) * 0.2).toFixed(1),
        salinity: +(prev.salinity + (Math.random() - 0.5) * 0.1).toFixed(1),
        waveHeight: +(prev.waveHeight + (Math.random() - 0.5) * 0.1).toFixed(1),
        windSpeed: +(prev.windSpeed + (Math.random() - 0.5) * 2).toFixed(1),
        lastUpdate: new Date()
      }))
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const refreshData = () => {
    setIsUpdating(true)
    setTimeout(() => {
      setData(prev => ({
        temperature: +(24.8 + (Math.random() - 0.5) * 2).toFixed(1),
        salinity: +(35.2 + (Math.random() - 0.5) * 1).toFixed(1),
        waveHeight: +(1.2 + (Math.random() - 0.5) * 0.5).toFixed(1),
        windSpeed: +(12.5 + (Math.random() - 0.5) * 5).toFixed(1),
        lastUpdate: new Date()
      }))
      setIsUpdating(false)
    }, 1000)
  }

  const metrics = [
    {
      icon: Thermometer,
      label: "Temperature",
      value: `${data.temperature}°C`,
      color: "coral",
      unit: "°C"
    },
    {
      icon: Droplets,
      label: "Salinity", 
      value: `${data.salinity} PSU`,
      color: "ocean-blue",
      unit: "PSU"
    },
    {
      icon: Waves,
      label: "Wave Height",
      value: `${data.waveHeight} m`,
      color: "ocean-light",
      unit: "m"
    },
    {
      icon: Wind,
      label: "Wind Speed",
      value: `${data.windSpeed} km/h`,
      color: "seaweed",
      unit: "km/h"
    }
  ]

  return (
    <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center">
          <Activity className="h-5 w-5 mr-2 text-seaweed" />
          Real-time Data
        </h3>
        
        <button
          onClick={refreshData}
          disabled={isUpdating}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <RefreshCw className={`h-4 w-4 text-muted-foreground ${isUpdating ? "animate-spin" : ""}`} />
        </button>
      </div>

      <div className="space-y-4 mb-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          const colorClass = {
            "coral": "text-coral bg-coral/10",
            "ocean-blue": "text-ocean-blue bg-ocean-blue/10",
            "ocean-light": "text-ocean-light bg-ocean-light/10",
            "seaweed": "text-seaweed bg-seaweed/10"
          }[metric.color]

          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${colorClass}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-medium text-sm">{metric.label}</span>
              </div>
              
              <motion.div
                key={metric.value}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="font-bold text-lg"
              >
                {metric.value}
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* Status Indicator */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-2">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-seaweed rounded-full"
          />
          <span className="text-muted-foreground">Live Data</span>
        </div>
        
        <span className="text-muted-foreground">
          Updated {data.lastUpdate.toLocaleTimeString()}
        </span>
      </div>
    </div>
  )
}