# ============================================
# NagarSeva - API v1 Routes
# ============================================

import io
import json
from datetime import datetime
from typing import Optional, List

from fastapi import APIRouter, HTTPException, UploadFile, File, Form, Query
from fastapi.responses import JSONResponse

from app.models.schemas import (
    ComplaintCreate, ComplaintResponse, ComplaintUpdate,
    Complaint, Severity, ComplaintStatus, DashboardStats,
    AIAnalysisRequest, AIAnalysisResponse, TrackingInfo,
    StatusUpdate, HealthResponse, TimelineEntry, Location,
)
from app.services.storage import storage
from app.services.ai_service import analyze_complaint

router = APIRouter()


# ============================================
# Health Check
# ============================================

@router.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(
        status="healthy",
        timestamp=datetime.now().isoformat(),
        version="1.0.0",
    )


# ============================================
# Complaints
# ============================================

@router.post("/complaints", response_model=ComplaintResponse)
async def create_complaint(
    title: str = Form(...),
    description: str = Form(...),
    category: str = Form(""),
    severity: str = Form("medium"),
    latitude: float = Form(0.0),
    longitude: float = Form(0.0),
    address: str = Form(""),
    is_anonymous: bool = Form(False),
    name: Optional[str] = Form(None),
    email: Optional[str] = Form(None),
    image: Optional[UploadFile] = File(None),
):
    """Create a new complaint."""
    data = ComplaintCreate(
        title=title,
        description=description,
        category=category,
        severity=severity,
        latitude=latitude,
        longitude=longitude,
        address=address,
        is_anonymous=is_anonymous,
        name=name,
        email=email,
    )

    complaint = storage.create_complaint(data)
    return ComplaintResponse(
        complaint=complaint,
        tracking_id=complaint.tracking_id,
    )


@router.get("/complaints")
async def list_complaints(
    status: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    severity: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
):
    """List complaints with optional filters."""
    status_enum = None
    if status:
        try:
            status_enum = ComplaintStatus(status)
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Invalid status: {status}")

    severity_enum = None
    if severity:
        try:
            severity_enum = Severity(severity)
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Invalid severity: {severity}")

    complaints, total = storage.list_complaints(
        status=status_enum,
        category=category,
        severity=severity_enum,
        department=department,
        page=page,
        limit=limit,
    )

    return {
        "complaints": complaints,
        "total": total,
        "page": page,
        "limit": limit,
    }


@router.get("/complaints/{complaint_id}")
async def get_complaint(complaint_id: str):
    """Get a single complaint by ID."""
    complaint = storage.get_complaint(complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return complaint


@router.patch("/complaints/{complaint_id}/status")
async def update_complaint_status(complaint_id: str, update: StatusUpdate):
    """Update complaint status."""
    complaint = storage.update_status(complaint_id, update.status, update.notes)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return complaint


@router.get("/complaints/track/{tracking_id}")
async def track_complaint(tracking_id: str):
    """Get tracking info for a complaint by tracking ID."""
    info = storage.get_tracking_info(tracking_id)
    if not info:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return info


# ============================================
# Dashboard
# ============================================

@router.get("/dashboard/stats")
async def dashboard_stats():
    """Get dashboard statistics."""
    stats = storage.get_dashboard_stats()
    return stats


# ============================================
# AI Analysis
# ============================================

@router.post("/ai/analyze", response_model=AIAnalysisResponse)
async def ai_analyze(request: AIAnalysisRequest):
    """Analyze a complaint and provide AI suggestions."""
    try:
        result = analyze_complaint(request.title, request.description, request.category)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.post("/ai/analyze-image")
async def ai_analyze_image(image: UploadFile = File(...)):
    """Analyze an image and provide AI suggestions."""
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    # Read file info for mock analysis
    contents = await image.read()
    filename = image.filename or ""
    
    # Mock analysis based on filename
    title = filename.replace("_", " ").replace("-", " ").replace(".", " ").split(".")[0]
    result = analyze_complaint(title, f"Image analysis of {filename}")
    result.confidence = min(0.85, result.confidence)
    result.summary = f"Image analyzed: {result.summary}"
    
    return result
