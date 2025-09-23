"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Database, 
  Search, 
  Filter, 
  Download,
  Eye,
  Calendar,
  MapPin,
  BarChart3,
  Fish,
  Waves,
  Microscope,
  Leaf,
  Globe,
  TrendingUp,
  Loader2,
  AlertCircle
} from "lucide-react"
import { DatasetCard } from "@/components/dataset-card"
import { SearchFilters } from "@/components/search-filters"
import { apiClient, Dataset } from "@/lib/api"

// Icon mapping for dataset types
const getDatasetIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'oceanography':
      return Waves
    case 'taxonomy':
      return Fish
    case 'otoliths':
      return Microscope
    case 'edna':
      return Leaf
    case 'ecosystem':
      return Globe
    case 'climate':
      return TrendingUp
    default:
      return Database
  }
}

// Color mapping for dataset types  
const getDatasetColor = (type: string) => {
  switch (type.toLowerCase()) {
    case 'oceanography':
      return 'ocean-blue'
    case 'taxonomy':
      return 'seaweed'
    case 'otoliths':
      return 'coral'
    case 'edna':
      return 'seaweed'
    case 'ecosystem':
      return 'ocean-light'
    case 'climate':
      return 'coral'
    default:
      return 'ocean-blue'
  }
}

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState<Dataset[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stats, setStats] = useState({
    totalDatasets: 0,
    totalRecords: 0,
    totalDownloads: 0
  })
  const [filters, setFilters] = useState({
    search: '',
    dataset_type: '',
    access_level: '',
    page: 1,
    size: 20
  })

  // Fetch datasets from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [datasetsResponse, statsResponse] = await Promise.all([
          apiClient.getDatasets(filters),
          apiClient.getDatasetStats()
        ])
        
        // Handle datasets response
        const datasets = Array.isArray(datasetsResponse) 
          ? datasetsResponse 
          : (datasetsResponse as any)?.items || []
        setDatasets(datasets)
        
        // Handle stats response
        const stats = statsResponse as any
        if (stats) {
          setStats({
            totalDatasets: stats.total_datasets || datasets.length || 0,
            totalRecords: stats.total_records || 0,
            totalDownloads: stats.total_downloads || 0
          })
        }
      } catch (err: any) {
        setError(err.message || 'Failed to fetch datasets')
        console.error('Error fetching datasets:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [filters])

  // Transform dataset for display
  const transformDataset = (dataset: Dataset) => ({
    id: dataset.id,
    title: dataset.title,
    description: dataset.description || 'No description available',
    category: dataset.dataset_type.charAt(0).toUpperCase() + dataset.dataset_type.slice(1),
    icon: getDatasetIcon(dataset.dataset_type),
    size: dataset.size_bytes ? `${(dataset.size_bytes / (1024 * 1024 * 1024)).toFixed(1)} GB` : 'Unknown',
    records: dataset.record_count?.toLocaleString() || '0',
    lastUpdated: new Date(dataset.updated_at).toLocaleDateString(),
    location: 'Indian Ocean Region', // Default location
    tags: dataset.tags || [],
    downloadCount: dataset.download_count || 0,
    accessLevel: dataset.access_level.charAt(0).toUpperCase() + dataset.access_level.slice(1),
    format: dataset.format_types || ['CSV'],
    color: getDatasetColor(dataset.dataset_type)
  })

  const categories = [
    { name: "All", count: stats.totalDatasets, icon: Database },
    { name: "Oceanography", count: datasets.filter(d => d.dataset_type === "oceanography").length, icon: Waves },
    { name: "Taxonomy", count: datasets.filter(d => d.dataset_type === "taxonomy").length, icon: Fish },
    { name: "Otoliths", count: datasets.filter(d => d.dataset_type === "otoliths").length, icon: Microscope },
    { name: "eDNA", count: datasets.filter(d => d.dataset_type === "edna").length, icon: Leaf },
    { name: "Ecosystem", count: datasets.filter(d => d.dataset_type === "ecosystem").length, icon: Globe },
    { name: "Climate", count: datasets.filter(d => d.dataset_type === "climate").length, icon: TrendingUp },
  ]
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
              <div className="p-4 bg-gradient-to-r from-ocean-blue to-ocean-light rounded-full">
                <Database className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Marine Research
              <span className="block bg-gradient-to-r from-ocean-blue to-seaweed bg-clip-text text-transparent">
                Datasets
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Access comprehensive marine datasets for research, analysis, and conservation efforts. 
              Our collection includes oceanographic data, species information, and environmental monitoring records.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-ocean-blue mb-1">
                  {stats.totalDatasets}
                </div>
                <div className="text-sm text-muted-foreground">Total Datasets</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-seaweed mb-1">
                  {stats.totalRecords > 1000000 ? `${(stats.totalRecords / 1000000).toFixed(1)}M` : stats.totalRecords.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Total Records</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-coral mb-1">
                  {stats.totalDownloads.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Downloads</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchFilters categories={categories} />
        </div>
      </section>

      {/* Datasets Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-ocean-blue" />
              <span className="ml-2 text-muted-foreground">Loading datasets...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Error Loading Datasets</h3>
                <p className="text-muted-foreground mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-ocean-blue text-white rounded-lg hover:bg-ocean-blue/90 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : datasets.length === 0 ? (
            <div className="text-center py-12">
              <Database className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Datasets Found</h3>
              <p className="text-muted-foreground">Try adjusting your search filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {datasets.map((dataset, index) => (
                <DatasetCard 
                  key={dataset.id} 
                  dataset={transformDataset(dataset)}
                  index={index} 
                />
              ))}
            </div>
          )}

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <button className="bg-gradient-to-r from-ocean-blue to-ocean-light hover:from-ocean-dark hover:to-ocean-blue text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
              Load More Datasets
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}