"use client"

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts"

const temperatureData = [
  { date: "Jan 1", temperature: 24.2, depth_10m: 23.8, depth_50m: 22.1 },
  { date: "Jan 5", temperature: 24.5, depth_10m: 24.1, depth_50m: 22.3 },
  { date: "Jan 10", temperature: 24.8, depth_10m: 24.4, depth_50m: 22.6 },
  { date: "Jan 15", temperature: 25.1, depth_10m: 24.7, depth_50m: 22.9 },
  { date: "Jan 20", temperature: 24.9, depth_10m: 24.5, depth_50m: 22.7 },
  { date: "Jan 25", temperature: 25.3, depth_10m: 24.9, depth_50m: 23.1 },
  { date: "Jan 30", temperature: 24.8, depth_10m: 24.4, depth_50m: 22.8 },
]

export function TemperatureChart() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={temperatureData}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#f97316" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="depth10Gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="depth50Gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="date" 
            stroke="#64748b"
            fontSize={12}
          />
          <YAxis 
            stroke="#64748b"
            fontSize={12}
            domain={["dataMin - 0.5", "dataMax + 0.5"]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
            }}
          />
          <Area
            type="monotone"
            dataKey="temperature"
            stroke="#f97316"
            strokeWidth={2}
            fill="url(#tempGradient)"
            name="Surface Temperature (°C)"
          />
          <Area
            type="monotone"
            dataKey="depth_10m"
            stroke="#0ea5e9"
            strokeWidth={2}
            fill="url(#depth10Gradient)"
            name="10m Depth (°C)"
          />
          <Area
            type="monotone"
            dataKey="depth_50m"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#depth50Gradient)"
            name="50m Depth (°C)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}