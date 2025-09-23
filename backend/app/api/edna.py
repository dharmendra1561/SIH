"""
eDNA analysis API routes
"""
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_active_user
import uuid

router = APIRouter()

@router.post("/upload")
async def upload_edna_sample(
    file: UploadFile = File(...),
    sample_name: str = "",
    location: str = "",
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    """Upload eDNA sample for analysis"""
    
    # Validate file type
    allowed_types = ["application/octet-stream", "text/plain", "text/csv"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Please upload FASTA, FASTQ, or CSV files."
        )
    
    # Mock analysis job creation
    job_id = str(uuid.uuid4())
    
    return {
        "job_id": job_id,
        "status": "queued",
        "message": "Sample uploaded successfully. Analysis will begin shortly.",
        "sample_name": sample_name or file.filename,
        "file_size": file.size
    }

@router.get("/samples")
async def get_edna_samples(
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    """Get user's eDNA samples"""
    
    # Mock sample data
    samples = [
        {
            "id": "sample-001",
            "name": "Kochi Harbor Water Sample",
            "upload_date": "2024-01-20T10:30:00Z",
            "status": "completed",
            "species_detected": 34,
            "sequences": 2847,
            "location": "Kochi Harbor, Kerala",
            "depth": "5m",
            "temperature": "28.2°C"
        },
        {
            "id": "sample-002",
            "name": "Mangalore Coastal Sample",
            "upload_date": "2024-01-18T14:15:00Z",
            "status": "processing",
            "species_detected": 0,
            "sequences": 0,
            "location": "Mangalore Coast, Karnataka",
            "depth": "2m",
            "temperature": "26.8°C"
        }
    ]
    
    return {"samples": samples}

@router.get("/results/{sample_id}")
async def get_edna_results(
    sample_id: str,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_active_user)
):
    """Get eDNA analysis results for a sample"""
    
    # Mock results data
    results = {
        "sample_id": sample_id,
        "status": "completed",
        "species_detected": [
            {
                "scientific_name": "Thunnus albacares",
                "common_name": "Yellowfin Tuna",
                "family": "Scombridae",
                "confidence": 98.5,
                "sequences": 156
            },
            {
                "scientific_name": "Lutjanus bohar",
                "common_name": "Red Snapper",
                "family": "Lutjanidae", 
                "confidence": 94.2,
                "sequences": 89
            }
        ],
        "summary": {
            "total_species": 34,
            "total_sequences": 2847,
            "analysis_date": "2024-01-20T15:45:00Z"
        }
    }
    
    return results