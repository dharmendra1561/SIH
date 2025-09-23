"""
FastAPI main application for development testing
"""
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.core.simple_database import get_db, init_db, create_sample_data
from app.models.simple_models import User, Dataset, Species, EDNASample
from pydantic import BaseModel
from typing import List, Optional
import json
import logging

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title="CMLRE Marine Data Platform API",
    description="AI-powered marine research data platform",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class DatasetResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    dataset_type: str
    access_level: str
    created_at: str
    updated_at: str
    tags: Optional[List[str]] = []
    size_bytes: Optional[int] = None
    record_count: Optional[int] = None
    format_types: Optional[List[str]] = []
    download_count: int = 0
    view_count: int = 0

    class Config:
        from_attributes = True

class SpeciesResponse(BaseModel):
    id: int
    scientific_name: str
    common_name: Optional[str] = None
    family: Optional[str] = None
    habitat: Optional[str] = None
    distribution: Optional[str] = None
    conservation_status: Optional[str] = None
    max_length_cm: Optional[float] = None
    max_weight_kg: Optional[float] = None
    description: Optional[str] = None
    specimens_count: int = 0

    class Config:
        from_attributes = True

class EDNASampleResponse(BaseModel):
    id: int
    sample_name: str
    location: str
    status: str
    species_detected: int
    sequences: int
    upload_date: str

    class Config:
        from_attributes = True

# Initialize database on startup
@app.on_event("startup")
async def startup_event():
    init_db()
    create_sample_data()
    logger.info("Database initialized")

# Health check
@app.get("/")
async def root():
    return {"message": "CMLRE Marine Data Platform API", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": "2024-01-01T00:00:00Z"}

# Dataset endpoints
@app.get("/api/datasets", response_model=List[DatasetResponse])
async def get_datasets(
    page: int = 1,
    size: int = 20,
    dataset_type: Optional[str] = None,
    access_level: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Dataset)
    
    if dataset_type:
        query = query.filter(Dataset.dataset_type == dataset_type)
    
    if access_level:
        query = query.filter(Dataset.access_level == access_level)
    
    if search:
        query = query.filter(Dataset.title.contains(search))
    
    datasets = query.offset((page - 1) * size).limit(size).all()
    
    # Convert to response format
    result = []
    for dataset in datasets:
        dataset_dict = {
            "id": dataset.id,
            "title": dataset.title,
            "description": dataset.description,
            "dataset_type": dataset.dataset_type,
            "access_level": dataset.access_level,
            "created_at": dataset.created_at.isoformat(),
            "updated_at": dataset.updated_at.isoformat(),
            "tags": json.loads(dataset.tags) if dataset.tags else [],
            "size_bytes": dataset.size_bytes,
            "record_count": dataset.record_count,
            "format_types": json.loads(dataset.format_types) if dataset.format_types else [],
            "download_count": dataset.download_count,
            "view_count": dataset.view_count
        }
        result.append(DatasetResponse(**dataset_dict))
    
    return result

@app.get("/api/datasets/stats/summary")
async def get_dataset_stats(db: Session = Depends(get_db)):
    total_datasets = db.query(Dataset).count()
    total_records = db.query(Dataset).with_entities(Dataset.record_count).all()
    total_downloads = db.query(Dataset).with_entities(Dataset.download_count).all()
    
    return {
        "total_datasets": total_datasets,
        "total_records": sum([r[0] or 0 for r in total_records]),
        "total_downloads": sum([d[0] or 0 for d in total_downloads])
    }

# Species endpoints
@app.get("/api/taxonomy/species", response_model=List[SpeciesResponse])
async def get_species(
    search: Optional[str] = None,
    family: Optional[str] = None,
    conservation_status: Optional[str] = None,
    page: int = 1,
    size: int = 20,
    db: Session = Depends(get_db)
):
    # Create sample species data if none exists
    if db.query(Species).count() == 0:
        sample_species = [
            Species(
                scientific_name="Thunnus albacares",
                common_name="Yellowfin Tuna",
                family="Scombridae",
                habitat="Pelagic",
                distribution="Indian Ocean, Arabian Sea",
                conservation_status="Near Threatened",
                max_length_cm=200.0,
                max_weight_kg=200.0,
                description="Large pelagic fish found in tropical and subtropical oceans worldwide.",
                specimens_count=45
            ),
            Species(
                scientific_name="Epinephelus lanceolatus",
                common_name="Giant Grouper",
                family="Serranidae",
                habitat="Coral Reefs",
                distribution="Indo-Pacific",
                conservation_status="Vulnerable",
                max_length_cm=270.0,
                max_weight_kg=400.0,
                description="Largest species of grouper, inhabiting coral reefs and rocky areas.",
                specimens_count=12
            ),
            Species(
                scientific_name="Lutjanus bohar",
                common_name="Red Snapper",
                family="Lutjanidae",
                habitat="Coral Reefs",
                distribution="Indo-Pacific",
                conservation_status="Least Concern",
                max_length_cm=90.0,
                max_weight_kg=12.0,
                description="Popular commercial fish species inhabiting coral reef environments.",
                specimens_count=67
            )
        ]
        
        for species in sample_species:
            db.add(species)
        db.commit()
    
    query = db.query(Species)
    
    if search:
        query = query.filter(Species.scientific_name.contains(search) | Species.common_name.contains(search))
    
    if family:
        query = query.filter(Species.family == family)
    
    if conservation_status:
        query = query.filter(Species.conservation_status == conservation_status)
    
    species = query.offset((page - 1) * size).limit(size).all()
    return species

@app.get("/api/taxonomy/families")
async def get_taxonomic_families(db: Session = Depends(get_db)):
    families = db.query(Species.family).distinct().all()
    return [f[0] for f in families if f[0]]

# eDNA endpoints
@app.post("/api/edna/upload")
async def upload_edna_sample(
    sample_name: str,
    location: str,
    db: Session = Depends(get_db)
):
    # Simulate sample upload
    sample = EDNASample(
        sample_name=sample_name,
        location=location,
        status="processing",
        species_detected=0,
        sequences=0,
        created_by=1  # Default admin user
    )
    
    db.add(sample)
    db.commit()
    db.refresh(sample)
    
    return {"message": "Sample uploaded successfully", "sample_id": sample.id}

@app.get("/api/edna/samples", response_model=List[EDNASampleResponse])
async def get_edna_samples(db: Session = Depends(get_db)):
    # Create sample data if none exists
    if db.query(EDNASample).count() == 0:
        sample_data = [
            EDNASample(
                sample_name="Kochi Harbor Water Sample",
                location="Kochi Harbor, Kerala",
                status="completed",
                species_detected=34,
                sequences=2847,
                created_by=1
            ),
            EDNASample(
                sample_name="Mangalore Coastal Sample",
                location="Mangalore Coast, Karnataka",
                status="processing",
                species_detected=0,
                sequences=0,
                created_by=1
            )
        ]
        
        for sample in sample_data:
            db.add(sample)
        db.commit()
    
    samples = db.query(EDNASample).all()
    
    # Convert to response format
    result = []
    for sample in samples:
        sample_dict = {
            "id": sample.id,
            "sample_name": sample.sample_name,
            "location": sample.location,
            "status": sample.status,
            "species_detected": sample.species_detected,
            "sequences": sample.sequences,
            "upload_date": sample.upload_date.isoformat()
        }
        result.append(EDNASampleResponse(**sample_dict))
    
    return result

# Additional mock endpoints
@app.get("/api/oceanographic/")
async def get_oceanographic_data():
    return {"message": "Oceanographic data endpoint", "data": []}

@app.get("/api/oceanographic/stats")
async def get_oceanographic_stats():
    return {"temperature_avg": 26.5, "salinity_avg": 35.2, "ph_avg": 8.1}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)