"""
Database configuration and session management
"""
import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
import redis
from motor.motor_asyncio import AsyncIOMotorClient
from minio import Minio
from typing import Generator
import logging

# Environment variables with defaults
DATABASE_URL = os.getenv(
    "DATABASE_URL", 
    "postgresql://cmlre_user:cmlre_password@localhost:5432/cmlre_db"
)
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
MONGODB_DATABASE = os.getenv("MONGODB_DATABASE", "cmlre_docs")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
MINIO_ENDPOINT = os.getenv("MINIO_ENDPOINT", "localhost:9000")
MINIO_ACCESS_KEY = os.getenv("MINIO_ACCESS_KEY", "minioaccess")
MINIO_SECRET_KEY = os.getenv("MINIO_SECRET_KEY", "miniosecret")
MINIO_SECURE = os.getenv("MINIO_SECURE", "false").lower() == "true"

# PostgreSQL with PostGIS
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    pool_size=20,
    max_overflow=30,
    pool_recycle=3600
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# MongoDB for semi-structured data
mongodb_client = AsyncIOMotorClient(MONGODB_URL)
mongodb_database = mongodb_client[MONGODB_DATABASE]

# Redis for caching and session management
redis_client = redis.Redis.from_url(REDIS_URL, decode_responses=True)

# MinIO for file storage
minio_client = Minio(
    MINIO_ENDPOINT,
    access_key=MINIO_ACCESS_KEY,
    secret_key=MINIO_SECRET_KEY,
    secure=MINIO_SECURE
)

# Ensure bucket exists
BUCKET_NAME = "cmlre-data"
try:
    if not minio_client.bucket_exists(BUCKET_NAME):
        minio_client.make_bucket(BUCKET_NAME)
        logging.info(f"Created MinIO bucket: {BUCKET_NAME}")
except Exception as e:
    logging.warning(f"Could not create MinIO bucket: {e}")

def get_db() -> Generator:
    """
    Database dependency for FastAPI
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

async def get_mongodb():
    """
    MongoDB dependency for FastAPI
    """
    return mongodb_database

def get_redis():
    """
    Redis dependency for FastAPI
    """
    return redis_client

def get_minio():
    """
    MinIO dependency for FastAPI
    """
    return minio_client

# Database initialization
from app.models.database import Base

def init_db():
    """
    Initialize database tables
    """
    Base.metadata.create_all(bind=engine)
    
    # Create PostGIS extension if not exists
    from sqlalchemy import text
    with engine.connect() as conn:
        try:
            conn.execute(text("CREATE EXTENSION IF NOT EXISTS postgis;"))
            conn.execute(text("CREATE EXTENSION IF NOT EXISTS postgis_topology;"))
            conn.commit()
            logging.info("PostGIS extensions created successfully")
        except Exception as e:
            logging.error(f"Error creating PostGIS extensions: {e}")

def create_indexes():
    """
    Create additional database indexes for performance
    """
    from sqlalchemy import text
    
    indexes = [
        # Spatial indexes (handled by PostGIS automatically for geometry columns)
        "CREATE INDEX IF NOT EXISTS idx_oceanographic_data_location_gist ON oceanographic_data USING gist(location);",
        "CREATE INDEX IF NOT EXISTS idx_taxonomy_distribution_gist ON taxonomy_data USING gist(distribution_geometry);",
        "CREATE INDEX IF NOT EXISTS idx_molecular_location_gist ON molecular_data USING gist(collection_location);",
        "CREATE INDEX IF NOT EXISTS idx_otolith_location_gist ON otolith_data USING gist(collection_location);",
        "CREATE INDEX IF NOT EXISTS idx_research_station_location_gist ON research_stations USING gist(location);",
        
        # Text search indexes
        "CREATE INDEX IF NOT EXISTS idx_taxonomy_scientific_name_gin ON taxonomy_data USING gin(to_tsvector('english', scientific_name));",
        "CREATE INDEX IF NOT EXISTS idx_taxonomy_common_name_gin ON taxonomy_data USING gin(to_tsvector('english', common_name));",
        "CREATE INDEX IF NOT EXISTS idx_dataset_title_gin ON datasets USING gin(to_tsvector('english', title));",
        "CREATE INDEX IF NOT EXISTS idx_dataset_description_gin ON datasets USING gin(to_tsvector('english', description));",
        
        # JSONB indexes
        "CREATE INDEX IF NOT EXISTS idx_dataset_tags_gin ON datasets USING gin(tags);",
        "CREATE INDEX IF NOT EXISTS idx_oceanographic_additional_gin ON oceanographic_data USING gin(additional_measurements);",
        "CREATE INDEX IF NOT EXISTS idx_taxonomy_traits_gin ON taxonomy_data USING gin(morphological_traits);",
    ]
    
    with engine.connect() as conn:
        for index_sql in indexes:
            try:
                conn.execute(text(index_sql))
                logging.info(f"Created index: {index_sql}")
            except Exception as e:
                logging.error(f"Error creating index: {e}")
        conn.commit()

# Sample data for development
def create_sample_data():
    """
    Create sample data for development and testing
    """
    from sqlalchemy.orm import Session
    from app.models.database import User, Dataset, UserRole, DatasetType, AccessLevel
    from passlib.context import CryptContext
    import uuid
    from datetime import datetime, timedelta
    
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    
    db = SessionLocal()
    
    try:
        # Create admin user if not exists
        admin_user = db.query(User).filter(User.email == "admin@cmlre.gov.in").first()
        if not admin_user:
            admin_user = User(
                email="admin@cmlre.gov.in",
                username="admin",
                full_name="CMLRE Administrator",
                hashed_password=pwd_context.hash("admin123"),
                role=UserRole.ADMIN,
                organization="Centre for Marine Living Resources and Ecology",
                is_verified=True
            )
            db.add(admin_user)
        
        # Create sample scientist user
        scientist_user = db.query(User).filter(User.email == "scientist@cmlre.gov.in").first()
        if not scientist_user:
            scientist_user = User(
                email="scientist@cmlre.gov.in",
                username="scientist",
                full_name="Dr. Marine Researcher",
                hashed_password=pwd_context.hash("scientist123"),
                role=UserRole.SCIENTIST,
                organization="Marine Research Institute",
                is_verified=True
            )
            db.add(scientist_user)
        
        db.commit()
        
        # Create sample datasets
        sample_datasets = [
            {
                "title": "Indian Ocean Temperature and Salinity Measurements 2024",
                "description": "Comprehensive oceanographic measurements from research vessels across the Indian Ocean, including temperature, salinity, and dissolved oxygen data.",
                "dataset_type": DatasetType.OCEANOGRAPHY,
                "access_level": AccessLevel.PUBLIC,
                "tags": ["temperature", "salinity", "indian ocean", "2024"],
                "record_count": 125347,
                "size_bytes": 15728640,
                "format_types": ["CSV", "NetCDF", "JSON"]
            },
            {
                "title": "Marine Fish Species of Arabian Sea - Taxonomic Database",
                "description": "Detailed taxonomic information for marine fish species found in Arabian Sea waters, including morphological characteristics and distribution data.",
                "dataset_type": DatasetType.TAXONOMY,
                "access_level": AccessLevel.PUBLIC,
                "tags": ["taxonomy", "fish", "arabian sea", "morphology"],
                "record_count": 5240,
                "size_bytes": 8913920,
                "format_types": ["CSV", "JSON", "XML"]
            },
            {
                "title": "Fish Otolith Image Collection - Age Determination Study",
                "description": "High-resolution images of fish otoliths with associated metadata for age determination and species identification research.",
                "dataset_type": DatasetType.OTOLITHS,
                "access_level": AccessLevel.RESTRICTED,
                "tags": ["otoliths", "age determination", "morphometrics", "images"],
                "record_count": 12400,
                "size_bytes": 16106127360,
                "format_types": ["TIFF", "JPEG", "CSV"]
            },
            {
                "title": "Coastal Waters eDNA Metabarcoding Results",
                "description": "Environmental DNA sequences from water samples collected across various coastal habitats for marine biodiversity assessment.",
                "dataset_type": DatasetType.EDNA,
                "access_level": AccessLevel.PUBLIC,
                "tags": ["edna", "metabarcoding", "biodiversity", "coastal"],
                "record_count": 89156,
                "size_bytes": 9216000,
                "format_types": ["FASTA", "FASTQ", "BIOM"]
            }
        ]
        
        admin_id = admin_user.id if admin_user else scientist_user.id
        
        for dataset_data in sample_datasets:
            existing = db.query(Dataset).filter(Dataset.title == dataset_data["title"]).first()
            if not existing:
                dataset = Dataset(
                    **dataset_data,
                    created_by=admin_id,
                    temporal_start=datetime.utcnow() - timedelta(days=365),
                    temporal_end=datetime.utcnow(),
                    bbox_north=25.0,
                    bbox_south=5.0,
                    bbox_east=95.0,
                    bbox_west=65.0,
                    download_count=0,
                    view_count=0
                )
                db.add(dataset)
        
        db.commit()
        logging.info("Sample data created successfully")
        
    except Exception as e:
        logging.error(f"Error creating sample data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    init_db()
    create_indexes()
    create_sample_data()