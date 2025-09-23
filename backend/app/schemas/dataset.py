"""
Dataset schemas for API serialization
"""
from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, validator
from app.models.database import DatasetType, AccessLevel

class DatasetBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=500)
    description: Optional[str] = None
    dataset_type: DatasetType
    access_level: AccessLevel = AccessLevel.PUBLIC
    tags: Optional[List[str]] = []
    
class DatasetCreate(DatasetBase):
    metadata: Optional[Dict[str, Any]] = {}
    bbox_north: Optional[float] = Field(None, ge=-90, le=90)
    bbox_south: Optional[float] = Field(None, ge=-90, le=90) 
    bbox_east: Optional[float] = Field(None, ge=-180, le=180)
    bbox_west: Optional[float] = Field(None, ge=-180, le=180)
    temporal_start: Optional[datetime] = None
    temporal_end: Optional[datetime] = None
    
    @validator('bbox_north', 'bbox_south', 'bbox_east', 'bbox_west')
    def validate_bbox(cls, v, values):
        if 'bbox_north' in values and 'bbox_south' in values:
            if values['bbox_north'] <= values['bbox_south']:
                raise ValueError('bbox_north must be greater than bbox_south')
        return v

class DatasetUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=500)
    description: Optional[str] = None
    access_level: Optional[AccessLevel] = None
    tags: Optional[List[str]] = None
    metadata: Optional[Dict[str, Any]] = None

class DatasetResponse(DatasetBase):
    id: str
    created_by: str
    created_at: datetime
    updated_at: datetime
    size_bytes: Optional[int] = None
    record_count: Optional[int] = None
    format_types: Optional[List[str]] = []
    download_count: int = 0
    view_count: int = 0
    bbox_north: Optional[float] = None
    bbox_south: Optional[float] = None
    bbox_east: Optional[float] = None
    bbox_west: Optional[float] = None
    temporal_start: Optional[datetime] = None
    temporal_end: Optional[datetime] = None
    metadata: Optional[Dict[str, Any]] = {}
    
    class Config:
        from_attributes = True

class DatasetList(BaseModel):
    datasets: List[DatasetResponse]
    total: int
    page: int
    size: int
    
class DatasetFilter(BaseModel):
    dataset_type: Optional[DatasetType] = None
    access_level: Optional[AccessLevel] = None
    tags: Optional[List[str]] = []
    created_after: Optional[datetime] = None
    created_before: Optional[datetime] = None
    bbox_north: Optional[float] = None
    bbox_south: Optional[float] = None
    bbox_east: Optional[float] = None
    bbox_west: Optional[float] = None
    search: Optional[str] = None