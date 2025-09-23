"""
Simple database configuration for development testing
"""
import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from typing import Generator
import logging

# Simple SQLite configuration for development
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./cmlre_dev.db")

# Create engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Simple in-memory cache instead of Redis
simple_cache = {}

def get_db() -> Generator:
    """Database dependency for FastAPI"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_cache():
    """Simple cache for development"""
    return simple_cache

# Database initialization
def init_db():
    """Initialize database tables"""
    # Import models to create tables
    from app.models.simple_models import Base
    Base.metadata.create_all(bind=engine)
    logging.info("Database tables created successfully")

def create_sample_data():
    """Create sample data for development"""
    from app.models.simple_models import User, Dataset
    from passlib.context import CryptContext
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
                role="admin",
                organization="Centre for Marine Living Resources and Ecology",
                is_verified=True
            )
            db.add(admin_user)
            db.commit()
        
        # Create sample datasets
        sample_datasets = [
            {
                "title": "Indian Ocean Oceanographic Data",
                "description": "Comprehensive oceanographic measurements including temperature, salinity, pH, and dissolved oxygen levels.",
                "dataset_type": "oceanography",
                "access_level": "public",
                "created_by": admin_user.id,
                "record_count": 125000,
                "size_bytes": 15728640,
                "format_types": '["CSV", "NetCDF", "JSON"]',
                "tags": '["temperature", "salinity", "pH", "dissolved oxygen"]'
            },
            {
                "title": "Marine Species Taxonomy Database",
                "description": "Detailed taxonomic information for marine species found in Indian waters.",
                "dataset_type": "taxonomy",
                "access_level": "public",
                "created_by": admin_user.id,
                "record_count": 5240,
                "size_bytes": 8913920,
                "format_types": '["CSV", "XML", "JSON"]',
                "tags": '["species", "morphology", "genetics", "classification"]'
            },
            {
                "title": "Fish Otolith Image Collection",
                "description": "High-resolution images of fish otoliths with associated metadata.",
                "dataset_type": "otoliths",
                "access_level": "restricted",
                "created_by": admin_user.id,
                "record_count": 12400,
                "size_bytes": 16106127360,
                "format_types": '["TIFF", "JPEG", "Metadata CSV"]',
                "tags": '["images", "age analysis", "morphometrics", "species ID"]'
            },
            {
                "title": "Environmental DNA Sequences",
                "description": "Metabarcoding data from water samples for biodiversity assessment.",
                "dataset_type": "edna",
                "access_level": "public",
                "created_by": admin_user.id,
                "record_count": 89000,
                "size_bytes": 9216000,
                "format_types": '["FASTA", "FASTQ", "Biom"]',
                "tags": '["metabarcoding", "biodiversity", "16S rRNA", "COI"]'
            }
        ]
        
        for dataset_data in sample_datasets:
            existing = db.query(Dataset).filter(Dataset.title == dataset_data["title"]).first()
            if not existing:
                dataset = Dataset(**dataset_data)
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
    create_sample_data()