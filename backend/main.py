"""
Main FastAPI application
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
import logging
import uvicorn
from contextlib import asynccontextmanager

# Import API routers
from app.api.auth import router as auth_router
from app.api.datasets import router as datasets_router
from app.api.users import router as users_router
from app.api.oceanographic import router as oceanographic_router
from app.api.taxonomy import router as taxonomy_router
from app.api.edna import router as edna_router
from app.api.files import router as files_router

# Import database initialization
from app.core.database import init_db, create_indexes, create_sample_data

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan management"""
    # Startup
    logger.info("Starting CMLRE Marine Research Platform API")
    try:
        init_db()
        create_indexes()
        create_sample_data()
        logger.info("Database initialized successfully")
    except Exception as e:
        logger.error(f"Database initialization failed: {e}")
    
    yield
    
    # Shutdown
    logger.info("Shutting down CMLRE Marine Research Platform API")

# Create FastAPI application
app = FastAPI(
    title="CMLRE Marine Research Platform API",
    description="AI-powered marine data platform for the Centre for Marine Living Resources and Ecology",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js development
        "http://127.0.0.1:3000",
        "https://cmlre-platform.vercel.app",  # Production frontend
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Trusted host middleware
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["localhost", "127.0.0.1", "*.cmlre.gov.in", "*.vercel.app"]
)

# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    logger.error(f"Global exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"}
    )

# Health check endpoint
@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "CMLRE Marine Research Platform API",
        "version": "1.0.0"
    }

# Root endpoint
@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "CMLRE Marine Research Platform API",
        "version": "1.0.0",
        "docs": "/api/docs",
        "redoc": "/api/redoc"
    }

# Include API routers
app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(users_router, prefix="/api/users", tags=["Users"])
app.include_router(datasets_router, prefix="/api/datasets", tags=["Datasets"])
app.include_router(oceanographic_router, prefix="/api/oceanographic", tags=["Oceanographic Data"])
app.include_router(taxonomy_router, prefix="/api/taxonomy", tags=["Taxonomy"])
app.include_router(edna_router, prefix="/api/edna", tags=["eDNA Analysis"])
app.include_router(files_router, prefix="/api/files", tags=["File Management"])

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )