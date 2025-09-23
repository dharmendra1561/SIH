"use client"

import { motion } from "framer-motion"
import { 
  BarChart3, 
  TrendingUp, 
  Map, 
  Thermometer,
  Waves,
  Fish,
  Activity,
  Globe,
  Calendar,
  RefreshCw
} from "lucide-react"
import { TemperatureChart } from "@/components/charts/temperature-chart"
import { SpeciesDistribution } from "@/components/charts/species-distribution"
import { OceanHealthMetrics } from "@/components/charts/ocean-health-metrics"
import { InteractiveMap } from "@/components/interactive-map"
import { RealTimeWidget } from "@/components/real-time-widget"
import { TrendAnalysis } from "@/components/charts/trend-analysis"

const dashboardStats = [
  {
    title: "Ocean Temperature",
    value: "24.8°C",
    change: "+0.3°C",
    trend: "up",
    icon: Thermometer,
    color: "coral"
  },
  {
    title: "Species Recorded",
    value: "1,247",
    change: "+23",
    trend: "up", 
    icon: Fish,
    color: "seaweed"
  },
  {
    title: "Active Monitoring Stations",
    value: "156",
    change: "+5",
    trend: "up",
    icon: Activity,
    color: "ocean-blue"
  },
  {
    title: "Data Points Today",
    value: "89.2K",
    change: "+12.5K",
    trend: "up",
    icon: BarChart3,
    color: "ocean-light"
  }
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-ocean-blue/5 to-seaweed/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row md:items-center justify-between"
          >
            <div>
              <div className="flex items-center mb-4">
                <div className="p-3 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-lg mr-4">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold">
                    Marine Data
                    <span className="block bg-gradient-to-r from-ocean-blue to-seaweed bg-clip-text text-transparent">
                      Dashboard
                    </span>
                  </h1>
                </div>
              </div>
              
              <p className="text-lg text-muted-foreground max-w-2xl">
                Real-time insights into marine ecosystems, oceanographic conditions, and biodiversity patterns across Indian waters.
              </p>
            </div>

            <div className="mt-6 md:mt-0 flex items-center space-x-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                <span>Last updated: {new Date().toLocaleString()}</span>
              </div>
              <button className="flex items-center space-x-2 bg-ocean-blue hover:bg-ocean-dark text-white px-4 py-2 rounded-lg font-medium transition-colors">
                <RefreshCw className="h-4 w-4" />
                <span>Refresh</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${
                      stat.color === "coral" ? "from-coral to-coral-light" :
                      stat.color === "seaweed" ? "from-seaweed to-seaweed-light" :
                      stat.color === "ocean-blue" ? "from-ocean-blue to-ocean-light" :
                      "from-ocean-light to-ocean-blue"
                    }`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <TrendingUp className={`h-4 w-4 ${
                      stat.trend === "up" ? "text-seaweed" : "text-coral"
                    }`} />
                  </div>
                  
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mb-2">{stat.title}</div>
                  <div className={`text-sm font-medium ${
                    stat.trend === "up" ? "text-seaweed" : "text-coral"
                  }`}>
                    {stat.change} from yesterday
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column - Charts */}
            <div className="lg:col-span-2 space-y-8">
              {/* Temperature Trends */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center">
                    <Thermometer className="h-5 w-5 mr-2 text-coral" />
                    Ocean Temperature Trends
                  </h3>
                  <select className="px-3 py-2 bg-muted border border-border rounded-lg text-sm">
                    <option>Last 30 Days</option>
                    <option>Last 3 Months</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <TemperatureChart />
              </motion.div>

              {/* Species Distribution */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center">
                    <Fish className="h-5 w-5 mr-2 text-seaweed" />
                    Species Distribution Analysis
                  </h3>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-ocean-blue text-white text-sm rounded-lg">Charts</button>
                    <button className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-lg">Table</button>
                  </div>
                </div>
                <SpeciesDistribution />
              </motion.div>

              {/* Interactive Map */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold flex items-center">
                    <Map className="h-5 w-5 mr-2 text-ocean-blue" />
                    Research Station Locations
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-seaweed rounded-full mr-2"></div>
                      Active
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-coral rounded-full mr-2"></div>
                      Inactive
                    </div>
                  </div>
                </div>
                <InteractiveMap />
              </motion.div>
            </div>

            {/* Right Column - Widgets */}
            <div className="space-y-8">
              {/* Real-time Data */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <RealTimeWidget />
              </motion.div>

              {/* Ocean Health Metrics */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold mb-6 flex items-center">
                  <Waves className="h-5 w-5 mr-2 text-ocean-light" />
                  Ocean Health Metrics
                </h3>
                <OceanHealthMetrics />
              </motion.div>

              {/* Trend Analysis */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold mb-6 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-coral" />
                  Data Trends
                </h3>
                <TrendAnalysis />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}