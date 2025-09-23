"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Search, 
  Filter, 
  SlidersHorizontal,
  Calendar,
  MapPin,
  Download,
  BarChart3,
  X,
  type LucideIcon
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Category {
  name: string
  count: number
  icon: LucideIcon
}

interface SearchFiltersProps {
  categories: Category[]
}

export function SearchFilters({ categories }: SearchFiltersProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState({
    accessLevel: "",
    format: "",
    dateRange: "",
    location: ""
  })

  const accessLevels = ["Public", "Restricted", "Private"]
  const formats = ["CSV", "JSON", "NetCDF", "TIFF", "FASTA", "XML"]
  const dateRanges = ["Last Week", "Last Month", "Last 3 Months", "Last Year"]
  const locations = ["Indian Ocean", "Arabian Sea", "Bay of Bengal", "Coastal Waters"]

  const clearFilters = () => {
    setSelectedFilters({
      accessLevel: "",
      format: "",
      dateRange: "",
      location: ""
    })
  }

  const activeFiltersCount = Object.values(selectedFilters).filter(Boolean).length

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-2xl mx-auto"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search datasets by title, description, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-background/50 backdrop-blur-sm border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-ocean-blue focus:border-transparent text-lg"
          />
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-wrap gap-3 justify-center"
      >
        {categories.map((category) => {
          const Icon = category.icon
          const isSelected = selectedCategory === category.name
          
          return (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={cn(
                "flex items-center space-x-2 px-4 py-3 rounded-full font-medium transition-all duration-300 border",
                isSelected
                  ? "bg-gradient-to-r from-ocean-blue to-ocean-light text-white border-transparent shadow-lg"
                  : "bg-background/50 hover:bg-muted border-border text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{category.name}</span>
              <span className={cn(
                "text-xs px-2 py-1 rounded-full",
                isSelected
                  ? "bg-white/20 text-white"
                  : "bg-muted text-muted-foreground"
              )}>
                {category.count}
              </span>
            </button>
          )
        })}
      </motion.div>

      {/* Advanced Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        {/* Filter Toggle */}
        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className={cn(
            "flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 border",
            isFiltersOpen || activeFiltersCount > 0
              ? "bg-ocean-blue text-white border-ocean-blue"
              : "bg-background/50 border-border text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filters</span>
          {activeFiltersCount > 0 && (
            <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </button>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <button
            onClick={clearFilters}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-coral hover:bg-coral/10 transition-colors"
          >
            <X className="h-4 w-4" />
            <span>Clear Filters</span>
          </button>
        )}

        {/* Quick Actions */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <BarChart3 className="h-4 w-4" />
          <span>6 datasets found</span>
        </div>
      </motion.div>

      {/* Expanded Filters */}
      {isFiltersOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Access Level */}
            <div>
              <label className="block text-sm font-medium mb-3 flex items-center">
                <Filter className="h-4 w-4 mr-2 text-ocean-blue" />
                Access Level
              </label>
              <select
                value={selectedFilters.accessLevel}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, accessLevel: e.target.value }))}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
              >
                <option value="">All Levels</option>
                {accessLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            {/* Format */}
            <div>
              <label className="block text-sm font-medium mb-3 flex items-center">
                <Download className="h-4 w-4 mr-2 text-seaweed" />
                Format
              </label>
              <select
                value={selectedFilters.format}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, format: e.target.value }))}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
              >
                <option value="">All Formats</option>
                {formats.map(format => (
                  <option key={format} value={format}>{format}</option>
                ))}
              </select>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium mb-3 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-coral" />
                Updated
              </label>
              <select
                value={selectedFilters.dateRange}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, dateRange: e.target.value }))}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
              >
                <option value="">Any Time</option>
                {dateRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium mb-3 flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-ocean-light" />
                Location
              </label>
              <select
                value={selectedFilters.location}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, location: e.target.value }))}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}