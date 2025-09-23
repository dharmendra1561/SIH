"""
Simplified database models for development testing
"""
from sqlalchemy import Column, Integer, String, DateTime, Boolean, Text, Float
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="guest")  # admin, scientist, guest
    organization = Column(String)
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Dataset(Base):
    __tablename__ = "datasets"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    description = Column(Text)
    dataset_type = Column(String, nullable=False)  # oceanography, taxonomy, otoliths, edna, ecosystem, climate
    access_level = Column(String, default="public")  # public, restricted, private
    created_by = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Metadata
    tags = Column(Text)  # JSON string
    size_bytes = Column(Integer)
    record_count = Column(Integer)
    format_types = Column(Text)  # JSON string
    download_count = Column(Integer, default=0)
    view_count = Column(Integer, default=0)

class Species(Base):
    __tablename__ = "species"
    
    id = Column(Integer, primary_key=True, index=True)
    scientific_name = Column(String, nullable=False, index=True)
    common_name = Column(String, index=True)
    family = Column(String, index=True)
    habitat = Column(String)
    distribution = Column(String)
    conservation_status = Column(String)
    max_length_cm = Column(Float)
    max_weight_kg = Column(Float)
    description = Column(Text)
    specimens_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

class EDNASample(Base):
    __tablename__ = "edna_samples"
    
    id = Column(Integer, primary_key=True, index=True)
    sample_name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    status = Column(String, default="processing")  # processing, completed, failed
    species_detected = Column(Integer, default=0)
    sequences = Column(Integer, default=0)
    upload_date = Column(DateTime, default=datetime.utcnow)
    created_by = Column(Integer)