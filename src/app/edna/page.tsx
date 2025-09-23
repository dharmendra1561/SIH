"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Upload,
  Leaf,
  Search,
  FileText,
  Download,
  Clock,
  CheckCircle,
  AlertCircle,
  Microscope,
  Database,
  BarChart3,
  Camera,
  RefreshCw,
  Loader2
} from "lucide-react"
import { apiClient } from "@/lib/api"

export default function EDNAPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [sampleName, setSampleName] = useState('')
  const [sampleLocation, setSampleLocation] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [samples, setSamples] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch existing samples
  useEffect(() => {
    const fetchSamples = async () => {
      try {
        setLoading(true)
        const samplesData = await apiClient.getEDNASamples()
        setSamples(Array.isArray(samplesData) ? samplesData : (samplesData as any)?.samples || [])
      } catch (err: any) {
        setError(err.message || 'Failed to fetch samples')
        console.error('Error fetching samples:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchSamples()
  }, [])

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleUpload = async () => {
    if (!selectedFile || !sampleName || !sampleLocation) {
      alert('Please provide all required information')
      return
    }

    try {
      setIsUploading(true)
      setUploadProgress(0)

      // Simulate progress for user feedback
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return prev
          }
          return prev + 10
        })
      }, 200)

      const response = await apiClient.uploadEDNASample(selectedFile, sampleName, sampleLocation)
      
      clearInterval(progressInterval)
      setUploadProgress(100)
      
      // Refresh samples list
      const samplesData = await apiClient.getEDNASamples()
      setSamples(Array.isArray(samplesData) ? samplesData : (samplesData as any)?.samples || [])
      
      // Reset form
      setSelectedFile(null)
      setSampleName('')
      setSampleLocation('')
      setUploadProgress(0)
      
      alert('Sample uploaded successfully! Analysis will begin shortly.')
    } catch (err: any) {
      alert('Upload failed: ' + (err.message || 'Unknown error'))
    } finally {
      setIsUploading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-5 w-5 text-seaweed" />
      case "processing": return <RefreshCw className="h-5 w-5 text-coral animate-spin" />
      case "failed": return <AlertCircle className="h-5 w-5 text-red-600" />
      default: return <Clock className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-seaweed bg-seaweed/10"
      case "processing": return "text-coral bg-coral/10"
      case "failed": return "text-red-600 bg-red-600/10"
      default: return "text-muted-foreground bg-muted"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-seaweed/5 to-ocean-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-seaweed to-seaweed-light rounded-full">
                <Leaf className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Environmental DNA
              <span className="block bg-gradient-to-r from-seaweed to-ocean-blue bg-clip-text text-transparent">
                Analysis
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Upload your water samples for advanced eDNA metabarcoding analysis. 
              Identify marine biodiversity through genetic sequences with our AI-powered identification system.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-seaweed mb-1">
                  {samples.length}
                </div>
                <div className="text-sm text-muted-foreground">Samples Analyzed</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-ocean-blue mb-1">
                  {samples.reduce((acc: number, s: any) => acc + (s.species_detected || 0), 0)}
                </div>
                <div className="text-sm text-muted-foreground">Species Detected</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-coral mb-1">
                  {samples.reduce((acc: number, s: any) => acc + (s.sequences || 0), 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Sequences</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8 mb-12"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Upload className="h-6 w-6 mr-3 text-seaweed" />
              Upload Sample for Analysis
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Area */}
              <div>
                {/* Sample Info Form */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Sample Name</label>
                    <input
                      type="text"
                      value={sampleName}
                      onChange={(e) => setSampleName(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-seaweed focus:border-transparent bg-background"
                      placeholder="Enter sample name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input
                      type="text"
                      value={sampleLocation}
                      onChange={(e) => setSampleLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-seaweed focus:border-transparent bg-background"
                      placeholder="Enter sampling location"
                    />
                  </div>
                </div>

                <div 
                  className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-seaweed transition-colors cursor-pointer"
                  onClick={() => document.getElementById("file-upload")?.click()}
                >
                  <div className="mx-auto mb-4 w-16 h-16 bg-seaweed/10 rounded-full flex items-center justify-center">
                    <Upload className="h-8 w-8 text-seaweed" />
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2">Upload DNA Sequence File</h3>
                  <p className="text-muted-foreground mb-4">
                    Supported formats: FASTA, FASTQ, CSV (max 50MB)
                  </p>
                  
                  <input
                    id="file-upload"
                    type="file"
                    accept=".fasta,.fastq,.csv,.txt"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  
                  <button type="button" className="bg-seaweed hover:bg-seaweed-dark text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Choose File
                  </button>
                </div>

                {selectedFile && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 p-4 bg-muted rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-medium">{selectedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <FileText className="h-8 w-8 text-seaweed" />
                    </div>

                    {isUploading && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Uploading...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-border rounded-full h-2">
                          <div 
                            className="bg-seaweed h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handleUpload}
                      disabled={isUploading}
                      className="w-full bg-gradient-to-r from-seaweed to-seaweed-light hover:from-seaweed-dark hover:to-seaweed disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                    >
                      {isUploading ? "Uploading..." : "Start Analysis"}
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Analysis Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Analysis Process</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-seaweed/10 rounded-full flex items-center justify-center">
                        <span className="text-seaweed font-semibold text-sm">1</span>
                      </div>
                      <span className="text-sm">Quality control and sequence validation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-seaweed/10 rounded-full flex items-center justify-center">
                        <span className="text-seaweed font-semibold text-sm">2</span>
                      </div>
                      <span className="text-sm">Taxonomic assignment using reference databases</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-seaweed/10 rounded-full flex items-center justify-center">
                        <span className="text-seaweed font-semibold text-sm">3</span>
                      </div>
                      <span className="text-sm">Species identification and confidence scoring</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-seaweed/10 rounded-full flex items-center justify-center">
                        <span className="text-seaweed font-semibold text-sm">4</span>
                      </div>
                      <span className="text-sm">Biodiversity analysis and reporting</span>
                    </div>
                  </div>
                </div>

                <div className="bg-ocean-blue/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 flex items-center">
                    <Microscope className="h-4 w-4 mr-2 text-ocean-blue" />
                    Sample Guidelines
                  </h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Water samples should be filtered through 0.22μm filters</li>
                    <li>• DNA extraction using standard protocols</li>
                    <li>• PCR amplification with universal primers</li>
                    <li>• High-quality sequencing data (Illumina/PacBio)</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sample History */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              <Database className="h-5 w-5 mr-2 text-ocean-blue" />
              Recent Samples
            </h3>

            <div className="space-y-4">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-seaweed" />
                  <span className="ml-2 text-muted-foreground">Loading samples...</span>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <p className="text-muted-foreground">{error}</p>
                </div>
              ) : samples.length === 0 ? (
                <div className="text-center py-8">
                  <Database className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No samples uploaded yet</p>
                </div>
              ) : (
                samples.map((sample: any, index: number) => (
                  <motion.div
                    key={sample.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{sample.sample_name || sample.name}</h4>
                      {getStatusIcon(sample.status)}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-muted-foreground">Location:</span>
                        <p className="font-medium truncate">{sample.location}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Upload Date:</span>
                        <p className="font-medium">{new Date(sample.upload_date || sample.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4 text-xs">
                        <span className="text-muted-foreground">
                          <strong>{sample.species_detected || 0}</strong> species
                        </span>
                        <span className="text-muted-foreground">
                          <strong>{sample.sequences || 0}</strong> sequences
                        </span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(sample.status)}`}>
                        {sample.status}
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}