"""
Taxonomy data API routes
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from typing import Optional

router = APIRouter()

@router.get("/species")
async def get_species(
    search: Optional[str] = None,
    family: Optional[str] = None,
    conservation_status: Optional[str] = None,
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get marine species with filtering"""
    # Mock data matching frontend
    species_data = [
        {
            "id": "tuna-001",
            "scientific_name": "Thunnus albacares",
            "common_name": "Yellowfin Tuna",
            "family": "Scombridae",
            "habitat": "Pelagic",
            "distribution": "Indian Ocean, Arabian Sea",
            "conservation_status": "Near Threatened",
            "max_length_cm": 200,
            "max_weight_kg": 200,
            "description": "Large pelagic fish found in tropical and subtropical oceans worldwide.",
            "specimens_count": 45
        },
        {
            "id": "grouper-002",
            "scientific_name": "Epinephelus lanceolatus", 
            "common_name": "Giant Grouper",
            "family": "Serranidae",
            "habitat": "Coral Reefs",
            "distribution": "Indo-Pacific",
            "conservation_status": "Vulnerable",
            "max_length_cm": 270,
            "max_weight_kg": 400,
            "description": "Largest species of grouper, inhabiting coral reefs and rocky areas.",
            "specimens_count": 12
        }
    ]
    
    # Apply basic filtering
    if search:
        species_data = [s for s in species_data if 
                       search.lower() in s["scientific_name"].lower() or 
                       search.lower() in s["common_name"].lower()]
    
    if family:
        species_data = [s for s in species_data if s["family"] == family]
    
    if conservation_status:
        species_data = [s for s in species_data if s["conservation_status"] == conservation_status]
    
    return {
        "species": species_data,
        "total": len(species_data),
        "page": page,
        "size": size
    }

@router.get("/families")
async def get_taxonomic_families(db: Session = Depends(get_db)):
    """Get list of taxonomic families"""
    return {
        "families": [
            {"name": "Scombridae", "count": 145},
            {"name": "Carangidae", "count": 98}, 
            {"name": "Lutjanidae", "count": 76},
            {"name": "Serranidae", "count": 63},
            {"name": "Labridae", "count": 45}
        ]
    }