# ============================================
# NagarSeva - Pydantic Schemas
# ============================================

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum


class Severity(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"


class ComplaintStatus(str, Enum):
    SUBMITTED = "submitted"
    ASSIGNED = "assigned"
    IN_PROGRESS = "in_progress"
    RESOLVED = "resolved"
    REJECTED = "rejected"


class Location(BaseModel):
    latitude: float = 0.0
    longitude: float = 0.0
    address: str = ""


class ComplaintCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=2000)
    category: str = ""
    severity: Severity = Severity.MEDIUM
    latitude: float = 0.0
    longitude: float = 0.0
    address: str = ""
    is_anonymous: bool = False
    name: Optional[str] = None
    email: Optional[str] = None


class ComplaintUpdate(BaseModel):
    status: ComplaintStatus
    notes: Optional[str] = None


class TimelineEntry(BaseModel):
    status: ComplaintStatus
    timestamp: datetime
    note: Optional[str] = None


class Complaint(BaseModel):
    id: str
    title: str
    description: str
    category: str
    severity: Severity
    status: ComplaintStatus
    location: Location
    image_url: Optional[str] = None
    department: Optional[str] = None
    tracking_id: str
    is_anonymous: bool
    submitted_at: datetime
    updated_at: datetime
    assigned_to: Optional[str] = None
    notes: Optional[str] = None
    citizen_name: Optional[str] = None
    citizen_email: Optional[str] = None
    estimated_resolution: Optional[datetime] = None
    timeline: List[TimelineEntry] = []


class ComplaintResponse(BaseModel):
    complaint: Complaint
    tracking_id: str


class TrackingInfo(BaseModel):
    status: ComplaintStatus
    timeline: List[TimelineEntry]
    complaint: Complaint


class AIAnalysisRequest(BaseModel):
    title: str
    description: str
    category: Optional[str] = None


class AIAnalysisResponse(BaseModel):
    category: str
    department: str
    severity: Severity
    summary: str
    confidence: float


class DashboardStats(BaseModel):
    total: int = 0
    open: int = 0
    resolved: int = 0
    in_progress: int = 0
    average_resolution_time: float = 0.0
    category_breakdown: List[dict] = []
    department_workload: List[dict] = []
    recent_complaints: List[Complaint] = []
    monthly_trend: List[dict] = []


class StatusUpdate(BaseModel):
    status: ComplaintStatus
    notes: Optional[str] = None


class HealthResponse(BaseModel):
    status: str
    timestamp: str
    version: str
