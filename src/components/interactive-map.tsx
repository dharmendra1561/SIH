"use client"

import { motion } from "framer-motion"
import { MapPin, Activity, AlertCircle } from "lucide-react"

// Simplified map component (in a real app, you would use a proper mapping library)
const stations = [
  { id: 1, name: "Kochi Station", lat: 10.0261, lng: 76.3105, status: "active", type: "primary" },
  { id: 2, name: "Mumbai Station", lat: 19.0760, lng: 72.8777, status: "active", type: "secondary" },
  { id: 3, name: "Chennai Station", lat: 13.0827, lng: 80.2707, status: "active", type: "primary" },
  { id: 4, name: "Visakhapatnam", lat: 17.6868, lng: 83.2185, status: "maintenance", type: "secondary" },
  { id: 5, name: "Goa Station", lat: 15.2993, lng: 74.1240, status: "active", type: "primary" },
  { id: 6, name: "Kolkata Station", lat: 22.5726, lng: 88.3639, status: "inactive", type: "secondary" },
]

export function InteractiveMap() {
  return (
    <div className="relative h-96 bg-gradient-to-br from-ocean-blue/10 to-seaweed/10 rounded-lg overflow-hidden">
      {/* Simplified map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-blue/5 to-ocean-light/5">
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full"
          style={{
            background: "radial-gradient(circle at 30% 30%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)"
          }}
        >
          {/* Coastline representation */}
          <path
            d="M 0 150 Q 100 120, 200 140 T 400 130"
            stroke="#0ea5e9"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
          <path
            d="M 0 180 Q 150 160, 300 170 T 400 165"
            stroke="#10b981"
            strokeWidth="1"
            fill="none"
            opacity="0.2"
          />
        </svg>
      </div>

      {/* Station markers */}
      <div className="absolute inset-0">
        {stations.map((station, index) => {
          const getStatusColor = (status: string) => {
            switch (status) {
              case "active": return "bg-seaweed"
              case "maintenance": return "bg-coral"
              case "inactive": return "bg-muted-foreground"
              default: return "bg-muted-foreground"
            }
          }

          const getStatusIcon = (status: string) => {
            switch (status) {
              case "active": return <Activity className="h-3 w-3 text-white" />
              case "maintenance": return <AlertCircle className="h-3 w-3 text-white" />
              default: return <MapPin className="h-3 w-3 text-white" />
            }
          }

          // Convert lat/lng to relative positions (simplified)
          const x = ((station.lng - 70) / 20) * 100 // Normalize longitude
          const y = ((25 - station.lat) / 15) * 100  // Normalize latitude

          return (
            <motion.div
              key={station.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="absolute group cursor-pointer"
              style={{
                left: `${Math.max(5, Math.min(95, x))}%`,
                top: `${Math.max(5, Math.min(95, y))}%`,
                transform: "translate(-50%, -50%)"
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className={`w-8 h-8 rounded-full ${getStatusColor(station.status)} flex items-center justify-center shadow-lg`}
              >
                {getStatusIcon(station.status)}
              </motion.div>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-background border border-border rounded-lg px-3 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                <div className="text-sm font-medium">{station.name}</div>
                <div className="text-xs text-muted-foreground capitalize">{station.status}</div>
                <div className="text-xs text-muted-foreground">{station.type} station</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-background"></div>
              </div>

              {/* Pulse animation for active stations */}
              {station.status === "active" && (
                <motion.div
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.7, 0, 0.7]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                  className="absolute inset-0 bg-seaweed rounded-full"
                />
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm border border-border rounded-lg p-3">
        <h4 className="text-sm font-medium mb-2">Station Status</h4>
        <div className="space-y-1">
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 bg-seaweed rounded-full mr-2"></div>
            <span>Active ({stations.filter(s => s.status === "active").length})</span>
          </div>
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 bg-coral rounded-full mr-2"></div>
            <span>Maintenance ({stations.filter(s => s.status === "maintenance").length})</span>
          </div>
          <div className="flex items-center text-xs">
            <div className="w-3 h-3 bg-muted-foreground rounded-full mr-2"></div>
            <span>Inactive ({stations.filter(s => s.status === "inactive").length})</span>
          </div>
        </div>
      </div>
    </div>
  )
}