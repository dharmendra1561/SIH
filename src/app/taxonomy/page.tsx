"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Search,
  Filter,
  Fish,
  Eye,
  Download,
  MapPin,
  Calendar,
  BookOpen,
  Microscope,
  Camera,
  Grid3X3,
  List,
  Loader2,
  AlertCircle
} from "lucide-react"
import { apiClient, Species } from "@/lib/api"

export default function TaxonomyPage() {
  const [species, setSpecies] = useState<Species[]>([])
  const [families, setFamilies] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFamily, setSelectedFamily] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Fetch species data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [speciesResponse, familiesResponse] = await Promise.all([
          apiClient.getSpecies({
            search: searchQuery || undefined,
            family: selectedFamily || undefined,
            conservation_status: selectedStatus || undefined
          }),
          apiClient.getTaxonomicFamilies()
        ])
        
        const speciesData = Array.isArray(speciesResponse) 
          ? speciesResponse 
          : (speciesResponse as any)?.items || []
        setSpecies(speciesData)
        
        const familiesData = Array.isArray(familiesResponse)
          ? familiesResponse
          : (familiesResponse as any)?.families || []
        setFamilies(familiesData)
      } catch (err: any) {
        setError(err.message || 'Failed to fetch species data')
        console.error('Error fetching species:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [searchQuery, selectedFamily, selectedStatus])

  const statuses = ["Least Concern", "Near Threatened", "Vulnerable", "Endangered", "Critically Endangered"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Least Concern": return "text-seaweed bg-seaweed/10"
      case "Near Threatened": return "text-coral bg-coral/10"
      case "Vulnerable": return "text-orange-500 bg-orange-500/10"
      case "Endangered": return "text-red-600 bg-red-600/10"
      default: return "text-muted-foreground bg-muted"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-ocean-blue/5 to-seaweed/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-seaweed to-seaweed-light rounded-full">
                <Fish className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Marine Species
              <span className="block bg-gradient-to-r from-seaweed to-ocean-blue bg-clip-text text-transparent">
                Taxonomy
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Explore our comprehensive database of marine species found in Indian waters. 
              Search, filter, and discover detailed taxonomic information with morphological characteristics.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-seaweed mb-1">
                  {species.length}
                </div>
                <div className="text-sm text-muted-foreground">Species Catalogued</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-ocean-blue mb-1">
                  {families.length}
                </div>
                <div className="text-sm text-muted-foreground">Families</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-coral mb-1">
                  {species.reduce((acc: number, s: Species) => acc + (s.specimens_count || 0), 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Specimens</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              {/* Search */}
              <div className="lg:col-span-5">
                <label className="block text-sm font-medium mb-2">Search Species</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search by scientific name, common name, or family..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-seaweed"
                  />
                </div>
              </div>

              {/* Family Filter */}
              <div className="lg:col-span-3">
                <label className="block text-sm font-medium mb-2">Family</label>
                <select
                  value={selectedFamily}
                  onChange={(e) => setSelectedFamily(e.target.value)}
                  className="w-full px-3 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-seaweed"
                >
                  <option value="">All Families</option>
                  {families.map(family => (
                    <option key={family} value={family}>{family}</option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div className="lg:col-span-3">
                <label className="block text-sm font-medium mb-2">Conservation Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-3 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-seaweed"
                >
                  <option value="">All Status</option>
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              {/* View Toggle */}
              <div className="lg:col-span-1">
                <div className="flex bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === "grid" ? "bg-background shadow-sm" : "hover:bg-background/50"
                    }`}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === "list" ? "bg-background shadow-sm" : "hover:bg-background/50"
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Showing {species.length} species
              </p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Filter className="h-4 w-4" />
                <span>{(selectedFamily || selectedStatus) ? "Filters applied" : "No filters"}</span>
              </div>
            </div>
          </div>

          {/* Species Grid/List */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-seaweed" />
              <span className="ml-2 text-muted-foreground">Loading species...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Error Loading Species</h3>
                <p className="text-muted-foreground mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-seaweed text-white rounded-lg hover:bg-seaweed/90 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : species.length === 0 ? (
            <div className="text-center py-12">
              <Fish className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Species Found</h3>
              <p className="text-muted-foreground">Try adjusting your search filters</p>
            </div>
          ) : (
            <div className={
              viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                : "space-y-6"
            }>
              {species.map((speciesItem: Species, index: number) => (
              <motion.div
                key={speciesItem.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                {/* Species Image Placeholder */}
                <div className="w-full h-48 bg-gradient-to-br from-seaweed/10 to-ocean-blue/10 rounded-lg mb-6 flex items-center justify-center">
                  <Fish className="h-12 w-12 text-seaweed/40" />
                </div>

                {/* Species Info */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2 italic">{speciesItem.scientific_name}</h3>
                    <p className="text-lg font-medium text-seaweed">{speciesItem.common_name}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Family:</span>
                      <p className="font-medium">{speciesItem.family}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Habitat:</span>
                      <p className="font-medium">{speciesItem.habitat}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Max Length:</span>
                      <p className="font-medium">{speciesItem.max_length_cm} cm</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Max Weight:</span>
                      <p className="font-medium">{speciesItem.max_weight_kg} kg</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(speciesItem.conservation_status)}`}>
                      {speciesItem.conservation_status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {speciesItem.specimens_count} specimens
                    </span>
                  </div>

                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="truncate">{speciesItem.distribution}</span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {speciesItem.description}
                  </p>

                  <div className="flex space-x-3 pt-4">
                    <button className="flex-1 bg-muted hover:bg-muted/80 text-foreground px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </button>
                    <button className="bg-gradient-to-r from-seaweed to-seaweed-light hover:from-seaweed-dark hover:to-seaweed text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span>Export</span>
                    </button>
                  </div>
                </div>
              </motion.div>
              ))}
            </div>
          )}

          {/* Load More */}
          {!loading && !error && species.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <button className="bg-gradient-to-r from-seaweed to-ocean-blue hover:from-seaweed-dark hover:to-ocean-dark text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                Load More Species
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}