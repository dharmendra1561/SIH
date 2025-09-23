"""
Database models for CMLRE Marine Research Platform
"""
from datetime import datetime
from typing import Optional, List, Dict, Any
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, Text, ForeignKey, JSON, LargeBinary, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID, JSONB
from geoalchemy2 import Geometry
import uuid
import enum

Base = declarative_base()

class UserRole(str, enum.Enum):
    ADMIN = "admin"
    SCIENTIST = "scientist"
    GUEST = "guest"

class DatasetType(str, enum.Enum):
    OCEANOGRAPHY = "oceanography"
    TAXONOMY = "taxonomy"
    OTOLITHS = "otoliths"
    EDNA = "edna"
    ECOSYSTEM = "ecosystem"
    CLIMATE = "climate"

class AccessLevel(str, enum.Enum):
    PUBLIC = "public"
    RESTRICTED = "restricted"
    PRIVATE = "private"

class ConservationStatus(str, enum.Enum):
    LEAST_CONCERN = "least_concern"
    NEAR_THREATENED = "near_threatened"
    VULNERABLE = "vulnerable"
    ENDANGERED = "endangered"
    CRITICALLY_ENDANGERED = "critically_endangered"
    EXTINCT = "extinct"

class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    username = Column(String(100), unique=True, nullable=False, index=True)
    full_name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), default=UserRole.GUEST, nullable=False)
    organization = Column(String(255))
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login = Column(DateTime)
    
    # Relationships
    datasets = relationship("Dataset", back_populates="created_by_user")
    uploads = relationship("FileUpload", back_populates="uploaded_by")

class Dataset(Base):
    __tablename__ = "datasets"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String(500), nullable=False)
    description = Column(Text)
    dataset_type = Column(Enum(DatasetType), nullable=False)
    access_level = Column(Enum(AccessLevel), default=AccessLevel.PUBLIC)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Metadata
    tags = Column(JSONB)
    metadata = Column(JSONB)
    size_bytes = Column(Integer)
    record_count = Column(Integer)
    format_types = Column(JSONB)  # ["CSV", "JSON", "NetCDF"]
    
    # Geographic bounds
    bbox_north = Column(Float)
    bbox_south = Column(Float)
    bbox_east = Column(Float)
    bbox_west = Column(Float)
    
    # Temporal bounds
    temporal_start = Column(DateTime)
    temporal_end = Column(DateTime)
    
    # Statistics
    download_count = Column(Integer, default=0)
    view_count = Column(Integer, default=0)
    
    # Relationships
    created_by_user = relationship("User", back_populates="datasets")
    files = relationship("FileUpload", back_populates="dataset")
    oceanographic_data = relationship("OceanographicData", back_populates="dataset")
    taxonomy_data = relationship("TaxonomyData", back_populates="dataset")

class FileUpload(Base):
    __tablename__ = "file_uploads"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    filename = Column(String(500), nullable=False)
    original_filename = Column(String(500), nullable=False)
    file_path = Column(String(1000), nullable=False)
    file_size = Column(Integer, nullable=False)
    mime_type = Column(String(100))
    file_hash = Column(String(64))  # SHA-256
    
    uploaded_by_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    dataset_id = Column(UUID(as_uuid=True), ForeignKey("datasets.id"))
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    
    # File metadata
    metadata = Column(JSONB)
    processing_status = Column(String(50), default="pending")  # pending, processing, completed, failed
    
    # Relationships
    uploaded_by = relationship("User", back_populates="uploads")
    dataset = relationship("Dataset", back_populates="files")

class OceanographicData(Base):
    __tablename__ = "oceanographic_data"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    dataset_id = Column(UUID(as_uuid=True), ForeignKey("datasets.id"), nullable=False)
    
    # Spatial data (PostGIS)
    location = Column(Geometry('POINT', srid=4326), nullable=False, index=True)
    depth_m = Column(Float)
    station_name = Column(String(200))
    
    # Temporal data
    measurement_datetime = Column(DateTime, nullable=False, index=True)
    
    # Measurements
    temperature_c = Column(Float)
    salinity_psu = Column(Float)
    dissolved_oxygen_mg_l = Column(Float)
    ph = Column(Float)
    turbidity_ntu = Column(Float)
    chlorophyll_a_ug_l = Column(Float)
    conductivity = Column(Float)
    pressure_dbar = Column(Float)
    
    # Additional measurements (flexible JSONB)
    additional_measurements = Column(JSONB)
    
    # Quality control
    qc_flags = Column(JSONB)
    data_quality = Column(String(50))  # excellent, good, questionable, bad
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    dataset = relationship("Dataset", back_populates="oceanographic_data")

class TaxonomyData(Base):
    __tablename__ = "taxonomy_data"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    dataset_id = Column(UUID(as_uuid=True), ForeignKey("datasets.id"))
    
    # Taxonomic hierarchy
    kingdom = Column(String(100))
    phylum = Column(String(100))
    class_name = Column(String(100))  # 'class' is reserved keyword
    order = Column(String(100))
    family = Column(String(100))
    genus = Column(String(100))
    species = Column(String(200))
    subspecies = Column(String(200))
    
    # Names
    scientific_name = Column(String(300), nullable=False, index=True)
    common_name = Column(String(300))
    local_names = Column(JSONB)  # {"hindi": "name", "malayalam": "name"}
    
    # Classification codes
    gbif_id = Column(String(50))
    worms_id = Column(String(50))
    fishbase_id = Column(String(50))
    
    # Conservation
    conservation_status = Column(Enum(ConservationStatus))
    iucn_red_list_category = Column(String(50))
    
    # Morphological data
    max_length_cm = Column(Float)
    max_weight_kg = Column(Float)
    morphological_traits = Column(JSONB)
    
    # Ecological data
    habitat_type = Column(String(100))  # pelagic, demersal, reef, etc.
    depth_range_min_m = Column(Float)
    depth_range_max_m = Column(Float)
    distribution = Column(Text)
    feeding_type = Column(String(100))
    
    # Geographic distribution (can have multiple polygons)
    distribution_geometry = Column(Geometry('MULTIPOLYGON', srid=4326))
    
    # Additional data
    description = Column(Text)
    additional_data = Column(JSONB)
    
    # Images and references
    image_urls = Column(JSONB)
    reference_specimens = Column(JSONB)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    dataset = relationship("Dataset", back_populates="taxonomy_data")
    molecular_data = relationship("MolecularData", back_populates="species")
    otolith_data = relationship("OtolithData", back_populates="species")

class MolecularData(Base):
    __tablename__ = "molecular_data"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    species_id = Column(UUID(as_uuid=True), ForeignKey("taxonomy_data.id"))
    dataset_id = Column(UUID(as_uuid=True), ForeignKey("datasets.id"))
    
    # Sample information
    sample_id = Column(String(200), nullable=False)
    sample_type = Column(String(100))  # tissue, water, sediment
    collection_date = Column(DateTime)
    collection_location = Column(Geometry('POINT', srid=4326))
    collection_depth_m = Column(Float)
    
    # Molecular markers
    gene_region = Column(String(50))  # COI, 16S, 18S, etc.
    sequence_data = Column(Text)  # DNA/RNA sequence
    sequence_length = Column(Integer)
    sequence_quality = Column(Float)
    
    # GenBank/NCBI information
    genbank_accession = Column(String(50))
    ncbi_taxonomy_id = Column(String(50))
    
    # Analysis results
    blast_match_percentage = Column(Float)
    confidence_score = Column(Float)
    identification_method = Column(String(100))
    
    # Environmental DNA specific
    read_count = Column(Integer)
    relative_abundance = Column(Float)
    
    # Additional data
    metadata = Column(JSONB)
    analysis_parameters = Column(JSONB)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    species = relationship("TaxonomyData", back_populates="molecular_data")
    dataset = relationship("Dataset")

class OtolithData(Base):
    __tablename__ = "otolith_data"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    species_id = Column(UUID(as_uuid=True), ForeignKey("taxonomy_data.id"))
    dataset_id = Column(UUID(as_uuid=True), ForeignKey("datasets.id"))
    
    # Specimen information
    specimen_id = Column(String(200), nullable=False)
    fish_length_mm = Column(Float)
    fish_weight_g = Column(Float)
    age_years = Column(Integer)
    sex = Column(String(10))
    
    # Collection data
    collection_date = Column(DateTime)
    collection_location = Column(Geometry('POINT', srid=4326))
    collection_depth_m = Column(Float)
    gear_type = Column(String(100))
    
    # Otolith measurements
    otolith_length_mm = Column(Float)
    otolith_width_mm = Column(Float)
    otolith_thickness_mm = Column(Float)
    otolith_weight_mg = Column(Float)
    
    # Shape analysis
    perimeter_mm = Column(Float)
    area_mm2 = Column(Float)
    roundness = Column(Float)
    rectangularity = Column(Float)
    form_factor = Column(Float)
    
    # Advanced morphometrics (stored as JSON)
    fourier_descriptors = Column(JSONB)
    landmark_coordinates = Column(JSONB)
    shape_indices = Column(JSONB)
    
    # Image information
    image_file_id = Column(UUID(as_uuid=True), ForeignKey("file_uploads.id"))
    image_resolution_dpi = Column(Integer)
    image_scale_mm_per_pixel = Column(Float)
    
    # Additional data
    notes = Column(Text)
    metadata = Column(JSONB)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    species = relationship("TaxonomyData", back_populates="otolith_data")
    dataset = relationship("Dataset")
    image_file = relationship("FileUpload")

class VisualizationCache(Base):
    __tablename__ = "visualization_cache"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    cache_key = Column(String(500), nullable=False, unique=True, index=True)
    cache_type = Column(String(100), nullable=False)  # chart, map, stats
    data = Column(JSONB, nullable=False)
    
    # Metadata
    parameters = Column(JSONB)  # query parameters used to generate cache
    dataset_ids = Column(JSONB)  # datasets involved in this cache
    
    # Cache management
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    expires_at = Column(DateTime, index=True)
    access_count = Column(Integer, default=0)
    last_accessed = Column(DateTime, default=datetime.utcnow)

class ResearchStation(Base):
    __tablename__ = "research_stations"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(200), nullable=False)
    code = Column(String(50), unique=True, nullable=False)
    
    # Location
    location = Column(Geometry('POINT', srid=4326), nullable=False)
    depth_m = Column(Float)
    
    # Station information
    station_type = Column(String(50))  # primary, secondary, monitoring
    status = Column(String(50), default="active")  # active, inactive, maintenance
    installation_date = Column(DateTime)
    
    # Equipment and capabilities
    equipment = Column(JSONB)
    measurement_capabilities = Column(JSONB)
    
    # Contact and management
    responsible_organization = Column(String(200))
    contact_person = Column(String(200))
    contact_email = Column(String(200))
    
    # Additional information
    description = Column(Text)
    metadata = Column(JSONB)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class DataProcessingJob(Base):
    __tablename__ = "data_processing_jobs"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    job_type = Column(String(100), nullable=False)  # edna_analysis, species_classification, data_validation
    status = Column(String(50), default="queued")  # queued, running, completed, failed, cancelled
    
    # Input data
    input_file_id = Column(UUID(as_uuid=True), ForeignKey("file_uploads.id"))
    input_parameters = Column(JSONB)
    
    # Processing information
    started_at = Column(DateTime)
    completed_at = Column(DateTime)
    progress_percentage = Column(Float, default=0)
    
    # Results
    output_data = Column(JSONB)
    output_file_ids = Column(JSONB)  # List of output file IDs
    
    # Error handling
    error_message = Column(Text)
    retry_count = Column(Integer, default=0)
    
    # User and dataset context
    created_by_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    dataset_id = Column(UUID(as_uuid=True), ForeignKey("datasets.id"))
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    input_file = relationship("FileUpload")
    created_by = relationship("User")
    dataset = relationship("Dataset")

# Indexes for better performance
from sqlalchemy import Index

# Spatial indexes
Index('idx_oceanographic_location', OceanographicData.location)
Index('idx_taxonomy_distribution', TaxonomyData.distribution_geometry)
Index('idx_molecular_location', MolecularData.collection_location)
Index('idx_otolith_location', OtolithData.collection_location)
Index('idx_station_location', ResearchStation.location)

# Temporal indexes
Index('idx_oceanographic_datetime', OceanographicData.measurement_datetime)
Index('idx_molecular_collection_date', MolecularData.collection_date)
Index('idx_otolith_collection_date', OtolithData.collection_date)

# Compound indexes for common queries
Index('idx_dataset_type_access', Dataset.dataset_type, Dataset.access_level)
Index('idx_taxonomy_scientific_name', TaxonomyData.scientific_name)
Index('idx_user_role_active', User.role, User.is_active)