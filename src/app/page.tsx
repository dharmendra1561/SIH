"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  ArrowRight, 
  BarChart3, 
  Database, 
  Fish, 
  Leaf, 
  Microscope, 
  Waves, 
  Globe,
  TrendingUp,
  Users,
  Award
} from "lucide-react"
import { HeroSection } from "@/components/hero-section"
import { FeatureCard } from "@/components/feature-card"
import { StatsSection } from "@/components/stats-section"
import { CTASection } from "@/components/cta-section"

const features = [
  {
    icon: Database,
    title: "Comprehensive Datasets",
    description: "Access extensive marine datasets including oceanographic data, species taxonomy, and environmental monitoring records.",
    color: "ocean-blue",
    href: "/datasets"
  },
  {
    icon: BarChart3,
    title: "Interactive Visualizations",
    description: "Explore marine data through dynamic charts, maps, and real-time dashboards powered by advanced analytics.",
    color: "ocean-light",
    href: "/dashboard"
  },
  {
    icon: Fish,
    title: "Taxonomy Explorer",
    description: "Discover marine species with our comprehensive taxonomic database and identification tools.",
    color: "seaweed",
    href: "/taxonomy"
  },
  {
    icon: Microscope,
    title: "eDNA Analysis",
    description: "Upload and analyze environmental DNA samples to identify marine biodiversity in your samples.",
    color: "coral",
    href: "/edna"
  }
]

const stats = [
  {
    icon: Database,
    value: "10,000+",
    label: "Marine Records",
    description: "Comprehensive database of marine species and observations"
  },
  {
    icon: Globe,
    value: "500+",
    label: "Research Areas",
    description: "Covering major marine ecosystems across Indian waters"
  },
  {
    icon: Users,
    value: "1,200+",
    label: "Researchers",
    description: "Active scientists and researchers using our platform"
  },
  {
    icon: Award,
    value: "50+",
    label: "Publications",
    description: "Research papers published using our datasets"
  }
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-ocean-blue to-seaweed bg-clip-text text-transparent">
              Explore Marine Data Like Never Before
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform provides comprehensive tools for marine research, 
              from data visualization to species identification.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection stats={stats} />

      {/* Mission Section */}
      <section className="py-24 bg-gradient-to-r from-ocean-blue/5 to-seaweed/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Mission: 
                <span className="bg-gradient-to-r from-ocean-blue to-seaweed bg-clip-text text-transparent">
                  Sustainable Ocean Research
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We are dedicated to advancing marine science through innovative data analysis, 
                AI-powered insights, and collaborative research platforms. Our mission is to 
                support sustainable ocean management and marine biodiversity conservation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-ocean-blue rounded-full" />
                  <span className="text-muted-foreground">AI-powered species identification and classification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-seaweed rounded-full" />
                  <span className="text-muted-foreground">Real-time oceanographic data analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-coral rounded-full" />
                  <span className="text-muted-foreground">Collaborative research platform for scientists</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-ocean-blue/10 to-seaweed/10 rounded-2xl p-8 backdrop-blur-sm border border-border">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-ocean-blue mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Data Analytics</h3>
                    <p className="text-sm text-muted-foreground">Advanced AI algorithms for pattern recognition</p>
                  </div>
                  <div className="text-center">
                    <Waves className="h-12 w-12 text-ocean-light mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Ocean Monitoring</h3>
                    <p className="text-sm text-muted-foreground">Real-time environmental data collection</p>
                  </div>
                  <div className="text-center">
                    <Fish className="h-12 w-12 text-seaweed mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Biodiversity</h3>
                    <p className="text-sm text-muted-foreground">Comprehensive species documentation</p>
                  </div>
                  <div className="text-center">
                    <Leaf className="h-12 w-12 text-coral mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Sustainability</h3>
                    <p className="text-sm text-muted-foreground">Conservation-focused research initiatives</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-ocean-blue to-ocean-light rounded-full opacity-20"
              />
              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-seaweed to-coral rounded-full opacity-20"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}
