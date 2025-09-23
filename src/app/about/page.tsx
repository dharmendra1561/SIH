"use client"

import { motion } from "framer-motion"
import { 
  Users, 
  Target, 
  Eye, 
  Award,
  Waves,
  Fish,
  Microscope,
  Globe,
  Heart,
  Lightbulb,
  Shield,
  Zap
} from "lucide-react"

const teamMembers = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Director & Chief Scientist",
    image: "/api/placeholder/150/150",
    description: "Leading marine biologist with 25+ years of experience in oceanographic research."
  },
  {
    name: "Dr. Priya Sharma",
    role: "Head of Data Science",
    image: "/api/placeholder/150/150", 
    description: "AI and machine learning expert specializing in marine data analysis."
  },
  {
    name: "Dr. Arun Nair",
    role: "Marine Taxonomy Lead",
    image: "/api/placeholder/150/150",
    description: "Taxonomist with expertise in Indian Ocean marine biodiversity."
  },
  {
    name: "Dr. Meera Pillai",
    role: "eDNA Research Head",
    image: "/api/placeholder/150/150",
    description: "Molecular biologist pioneering environmental DNA research in marine ecosystems."
  }
]

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Pioneering cutting-edge research methodologies and technological solutions"
  },
  {
    icon: Heart,
    title: "Sustainability",
    description: "Committed to ocean conservation and sustainable marine resource management"
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Maintaining highest standards of scientific rigor and data quality"
  },
  {
    icon: Zap,
    title: "Impact",
    description: "Creating meaningful change through actionable marine research insights"
  }
]

const achievements = [
  {
    icon: Award,
    title: "50+ Research Publications",
    description: "Published in leading marine science journals"
  },
  {
    icon: Globe,
    title: "International Collaborations",
    description: "Partnerships with 20+ global research institutions"
  },
  {
    icon: Fish,
    title: "10,000+ Species Documented",
    description: "Comprehensive marine biodiversity database"
  },
  {
    icon: Waves,
    title: "15 Years of Ocean Monitoring",
    description: "Continuous environmental data collection"
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-ocean-blue/5 to-seaweed/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-full">
                <Users className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About
              <span className="block bg-gradient-to-r from-ocean-blue to-seaweed bg-clip-text text-transparent">
                CMLRE
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              The Centre for Marine Living Resources and Ecology (CMLRE) is India's premier marine research institute, 
              dedicated to advancing our understanding of ocean ecosystems and promoting sustainable marine resource management 
              through innovative AI-powered research platforms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-lg mr-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To conduct world-class marine research that generates actionable insights for ocean conservation, 
                sustainable fisheries management, and climate change adaptation. We leverage advanced AI and data science 
                to transform how marine ecosystems are studied and protected.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-seaweed to-seaweed-light rounded-lg mr-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the leading center of excellence in marine research, recognized globally for innovative 
                data-driven solutions that ensure healthy oceans and sustainable marine resources for future generations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide our research and drive our commitment to marine conservation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
                >
                  <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-xl flex items-center justify-center">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the dedicated scientists and researchers leading CMLRE's mission.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-full flex items-center justify-center">
                  <Users className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{member.name}</h3>
                <p className="text-ocean-blue font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gradient-to-r from-ocean-blue/5 to-seaweed/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Recognizing our contributions to marine science and ocean conservation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-r from-coral to-coral-light rounded-xl flex items-center justify-center">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
                  <p className="text-muted-foreground">{achievement.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}