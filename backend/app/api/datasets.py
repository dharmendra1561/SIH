"""
Dataset API routes
"""
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, func, text
from app.core.database import get_db
from app.core.security import get_current_active_user, require_scientist, require_admin
from app.models.database import Dataset, User, DatasetType, AccessLevel
from app.schemas.dataset import (
    DatasetCreate, 
    DatasetUpdate, 
    DatasetResponse, 
    DatasetList,
    DatasetFilter
)

router = APIRouter()

@router.get("/", response_model=DatasetList)
async def get_datasets(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    dataset_type: Optional[DatasetType] = None,
    access_level: Optional[AccessLevel] = None,
    search: Optional[str] = None,
    tags: Optional[str] = Query(None, description="Comma-separated tags"),
    created_after: Optional[str] = None,
    created_before: Optional[str] = None,
    bbox_north: Optional[float] = Query(None, ge=-90, le=90),
    bbox_south: Optional[float] = Query(None, ge=-90, le=90),
    bbox_east: Optional[float] = Query(None, ge=-180, le=180),
    bbox_west: Optional[float] = Query(None, ge=-180, le=180),
    sort_by: str = Query("created_at", description="Sort field"),
    sort_order: str = Query("desc", regex="^(asc|desc)$"),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_active_user)
):
    """Get paginated list of datasets with filtering and search"""
    
    query = db.query(Dataset)
    
    # Apply filters
    filters = []
    
    if dataset_type:
        filters.append(Dataset.dataset_type == dataset_type)
    
    if access_level:
        filters.append(Dataset.access_level == access_level)
    elif not current_user or current_user.role.value == "guest":
        # Guests can only see public datasets
        filters.append(Dataset.access_level == AccessLevel.PUBLIC)
    
    if search:
        # Full-text search on title and description
        search_filter = or_(
            Dataset.title.ilike(f"%{search}%"),
            Dataset.description.ilike(f"%{search}%"),
            func.array_to_string(Dataset.tags, ',').ilike(f"%{search}%")
        )
        filters.append(search_filter)
    
    if tags:
        tag_list = [tag.strip() for tag in tags.split(",")]
        filters.append(Dataset.tags.op('@>')(tag_list))
    
    if created_after:
        filters.append(Dataset.created_at >= created_after)
    
    if created_before:
        filters.append(Dataset.created_at <= created_before)
    
    # Bounding box filter
    if all([bbox_north, bbox_south, bbox_east, bbox_west]):
        bbox_filter = and_(
            Dataset.bbox_north <= bbox_north,
            Dataset.bbox_south >= bbox_south,
            Dataset.bbox_east <= bbox_east,
            Dataset.bbox_west >= bbox_west
        )
        filters.append(bbox_filter)
    
    if filters:
        query = query.filter(and_(*filters))
    
    # Sorting
    sort_column = getattr(Dataset, sort_by, Dataset.created_at)
    if sort_order == "desc":
        query = query.order_by(sort_column.desc())
    else:
        query = query.order_by(sort_column.asc())
    
    # Count total records
    total = query.count()
    
    # Apply pagination
    offset = (page - 1) * size
    datasets = query.offset(offset).limit(size).all()
    
    return DatasetList(
        datasets=datasets,
        total=total,
        page=page,
        size=size
    )

@router.get("/{dataset_id}", response_model=DatasetResponse)
async def get_dataset(
    dataset_id: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_active_user)
):
    """Get a specific dataset by ID"""
    
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    if not dataset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dataset not found"
        )
    
    # Check access permissions
    if dataset.access_level == AccessLevel.PRIVATE:
        if not current_user or (current_user.id != dataset.created_by and current_user.role.value != "admin"):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied"
            )
    elif dataset.access_level == AccessLevel.RESTRICTED:
        if not current_user or current_user.role.value == "guest":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied. Scientist role or higher required."
            )
    
    # Increment view count
    dataset.view_count += 1
    db.commit()
    
    return dataset

@router.post("/", response_model=DatasetResponse, status_code=status.HTTP_201_CREATED)
async def create_dataset(
    dataset_data: DatasetCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_scientist)
):
    """Create a new dataset"""
    
    # Create new dataset
    db_dataset = Dataset(
        **dataset_data.dict(),
        created_by=current_user.id
    )
    
    db.add(db_dataset)
    db.commit()
    db.refresh(db_dataset)
    
    return db_dataset

@router.put("/{dataset_id}", response_model=DatasetResponse)
async def update_dataset(
    dataset_id: str,
    dataset_data: DatasetUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update an existing dataset"""
    
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    if not dataset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dataset not found"
        )
    
    # Check permissions
    if current_user.id != dataset.created_by and current_user.role.value != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this dataset"
        )
    
    # Update dataset
    update_data = dataset_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(dataset, field, value)
    
    db.commit()
    db.refresh(dataset)
    
    return dataset

@router.delete("/{dataset_id}")
async def delete_dataset(
    dataset_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Delete a dataset"""
    
    dataset = db.query(Dataset).filter(Dataset.id == dataset_id).first()
    if not dataset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dataset not found"
        )
    
    # Check permissions
    if current_user.id != dataset.created_by and current_user.role.value != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this dataset"
        )
    
    db.delete(dataset)
    db.commit()
    
    return {"message": "Dataset deleted successfully"}

@router.get("/stats/summary")
async def get_dataset_stats(
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_active_user)
):
    """Get dataset statistics summary"""
    
    base_query = db.query(Dataset)
    
    # Apply access restrictions for non-authenticated users
    if not current_user or current_user.role.value == "guest":
        base_query = base_query.filter(Dataset.access_level == AccessLevel.PUBLIC)
    
    total_datasets = base_query.count()
    total_records = base_query.with_entities(func.sum(Dataset.record_count)).scalar() or 0
    total_downloads = base_query.with_entities(func.sum(Dataset.download_count)).scalar() or 0
    
    # Dataset type breakdown
    type_stats = (
        base_query
        .with_entities(Dataset.dataset_type, func.count(Dataset.id))
        .group_by(Dataset.dataset_type)
        .all()
    )
    
    return {
        "total_datasets": total_datasets,
        "total_records": total_records,
        "total_downloads": total_downloads,
        "type_breakdown": {str(dtype): count for dtype, count in type_stats}
    }