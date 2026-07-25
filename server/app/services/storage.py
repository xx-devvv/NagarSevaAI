# ============================================
# NagarSeva - SQLite Storage Service
# Persistent storage that works without PostgreSQL.
# Seeds demo data only when the database is empty.
# ============================================

import uuid
import sqlite3
import os
import json
from datetime import datetime, timedelta
from typing import Dict, List, Optional, Tuple
from app.models.schemas import (
    Complaint, ComplaintCreate, ComplaintStatus, Severity,
    Location, TimelineEntry, TrackingInfo, DashboardStats
)

DB_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "nagarseva.db")

# Department mapping by category
CATEGORY_DEPT_MAP = {
    "Road & Infrastructure": "Public Works Department (PWD)",
    "Street Lighting": "Electricity Board",
    "Garbage & Sanitation": "Municipal Corporation",
    "Water Supply": "Water Authority",
    "Sewage & Drainage": "Municipal Corporation",
    "Public Safety": "Police Department",
    "Parks & Gardens": "Forest & Environment",
    "Public Transport": "Transport Authority",
    "Noise Pollution": "Police Department",
    "Air Pollution": "Forest & Environment",
    "Encroachment": "Municipal Corporation",
    "Other": "Municipal Corporation",
}

DEMO_TITLES = [
    ("Large Pothole on Main Road", "Deep pothole measuring 3ft wide causing vehicle damage and traffic congestion.", "Road & Infrastructure"),
    ("Street Light Not Working", "Three consecutive street lights not functioning for over two weeks, creating safety hazard.", "Street Lighting"),
    ("Illegal Garbage Dumping", "Ongoing illegal garbage dumping in residential area causing health hazards and bad odor.", "Garbage & Sanitation"),
    ("Water Pipe Burst", "Major water pipeline burst causing water logging and wastage of drinking water.", "Water Supply"),
    ("Blocked Drainage Line", "Drainage line blocked for a week causing water stagnation and mosquito breeding.", "Sewage & Drainage"),
    ("Unsafe Area at Night", "Poorly lit area with multiple reports of harassment and suspicious activity.", "Public Safety"),
    ("Park Equipment Damaged", "Children's play equipment in community park is broken and dangerous.", "Parks & Gardens"),
    ("Missing Manhole Cover", "Open manhole near school posing immediate danger to children and pedestrians.", "Sewage & Drainage"),
    ("Noise from Construction", "Late night construction noise exceeding permissible limits in residential zone.", "Noise Pollution"),
    ("Air Quality Deterioration", "Dust and smoke from nearby construction site causing respiratory issues.", "Air Pollution"),
]


def _generate_tracking_id() -> str:
    return f"NS-{uuid.uuid4().hex[:6].upper()}"


def _serialize(complaint: Complaint) -> dict:
    return {
        "id": complaint.id,
        "title": complaint.title,
        "description": complaint.description,
        "category": complaint.category,
        "severity": complaint.severity.value,
        "status": complaint.status.value,
        "latitude": complaint.location.latitude,
        "longitude": complaint.location.longitude,
        "address": complaint.location.address,
        "department": complaint.department or "",
        "tracking_id": complaint.tracking_id,
        "is_anonymous": 1 if complaint.is_anonymous else 0,
        "submitted_at": complaint.submitted_at.isoformat(),
        "updated_at": complaint.updated_at.isoformat(),
        "citizen_name": complaint.citizen_name or "",
        "citizen_email": complaint.citizen_email or "",
        "notes": complaint.notes or "",
        "timeline_json": json.dumps([
            {
                "status": t.status.value,
                "timestamp": t.timestamp.isoformat(),
                "note": t.note or "",
            }
            for t in complaint.timeline
        ]),
    }


def _deserialize(row: dict) -> Complaint:
    timeline_data = json.loads(row["timeline_json"]) if row.get("timeline_json") else []
    return Complaint(
        id=row["id"],
        title=row["title"],
        description=row["description"],
        category=row["category"],
        severity=Severity(row["severity"]),
        status=ComplaintStatus(row["status"]),
        location=Location(
            latitude=row["latitude"],
            longitude=row["longitude"],
            address=row["address"],
        ),
        department=row.get("department") or None,
        tracking_id=row["tracking_id"],
        is_anonymous=bool(row["is_anonymous"]),
        submitted_at=datetime.fromisoformat(row["submitted_at"]),
        updated_at=datetime.fromisoformat(row["updated_at"]),
        citizen_name=row.get("citizen_name") or None,
        citizen_email=row.get("citizen_email") or None,
        notes=row.get("notes") or None,
        timeline=[
            TimelineEntry(
                status=ComplaintStatus(t["status"]),
                timestamp=datetime.fromisoformat(t["timestamp"]),
                note=t.get("note") or None,
            )
            for t in timeline_data
        ],
    )


def _get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA foreign_keys=ON")
    return conn


def _init_db():
    conn = _get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS complaints (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            category TEXT NOT NULL DEFAULT '',
            severity TEXT NOT NULL DEFAULT 'medium',
            status TEXT NOT NULL DEFAULT 'submitted',
            latitude REAL NOT NULL DEFAULT 0.0,
            longitude REAL NOT NULL DEFAULT 0.0,
            address TEXT NOT NULL DEFAULT '',
            department TEXT NOT NULL DEFAULT '',
            tracking_id TEXT NOT NULL UNIQUE,
            is_anonymous INTEGER NOT NULL DEFAULT 0,
            submitted_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            citizen_name TEXT NOT NULL DEFAULT '',
            citizen_email TEXT NOT NULL DEFAULT '',
            notes TEXT NOT NULL DEFAULT '',
            timeline_json TEXT NOT NULL DEFAULT '[]'
        )
    """)
    conn.commit()
    conn.close()


def _count_complaints() -> int:
    conn = _get_db()
    count = conn.execute("SELECT COUNT(*) FROM complaints").fetchone()[0]
    conn.close()
    return count


def _seed_demo_data():
    """Seed demo complaints only if the database is empty."""
    if _count_complaints() > 0:
        return

    now = datetime.now()
    statuses = [
        ComplaintStatus.SUBMITTED, ComplaintStatus.ASSIGNED,
        ComplaintStatus.IN_PROGRESS, ComplaintStatus.RESOLVED
    ]
    names = ["Rahul Sharma", "Anita Desai", "Vikram Singh", "Priya Patel", "Demo User"]
    severities = [Severity.LOW, Severity.MEDIUM, Severity.HIGH, Severity.CRITICAL]

    conn = _get_db()
    for i, (title, desc, category) in enumerate(DEMO_TITLES):
        hours_ago = (i * 20) + 6  # Spread complaints over time
        submitted = now - timedelta(hours=hours_ago)
        dept = CATEGORY_DEPT_MAP.get(category, "Municipal Corporation")
        severity = severities[i % len(severities)]
        status = statuses[i % len(statuses)]
        updated = submitted + timedelta(hours=min(4, hours_ago)) if status != ComplaintStatus.SUBMITTED else submitted

        timeline = [
            {"status": "submitted", "timestamp": submitted.isoformat(), "note": "Complaint registered successfully"},
        ]
        if status in [ComplaintStatus.ASSIGNED, ComplaintStatus.IN_PROGRESS, ComplaintStatus.RESOLVED]:
            timeline.append({"status": "assigned", "timestamp": (submitted + timedelta(hours=2)).isoformat(), "note": f"Assigned to {dept}"})
        if status in [ComplaintStatus.IN_PROGRESS, ComplaintStatus.RESOLVED]:
            timeline.append({"status": "in_progress", "timestamp": (submitted + timedelta(hours=12)).isoformat(), "note": "Field inspection completed. Work in progress."})
        if status == ComplaintStatus.RESOLVED:
            timeline.append({"status": "resolved", "timestamp": updated.isoformat(), "note": "Issue has been resolved and verified."})

        complaint = Complaint(
            id=str(i + 1),
            title=title,
            description=desc,
            category=category,
            severity=severity,
            status=status,
            location=Location(
                latitude=19.076 + (i * 0.003),
                longitude=72.877 + (i * 0.002),
                address=f"Sector {i + 1}, Mumbai, Maharashtra",
            ),
            department=dept,
            tracking_id=_generate_tracking_id(),
            is_anonymous=(i % 3 == 0),
            submitted_at=submitted,
            updated_at=updated,
            citizen_name=names[i % len(names)],
            notes="",
            timeline=[TimelineEntry(**t) for t in timeline],
        )

        data = _serialize(complaint)
        conn.execute("""
            INSERT INTO complaints (id, title, description, category, severity, status,
                latitude, longitude, address, department, tracking_id, is_anonymous,
                submitted_at, updated_at, citizen_name, citizen_email, notes, timeline_json)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data["id"], data["title"], data["description"], data["category"],
            data["severity"], data["status"], data["latitude"], data["longitude"],
            data["address"], data["department"], data["tracking_id"], data["is_anonymous"],
            data["submitted_at"], data["updated_at"], data["citizen_name"],
            data["citizen_email"], data["notes"], data["timeline_json"],
        ))

    conn.commit()
    conn.close()


# Initialize database on import
_init_db()
_seed_demo_data()


class StorageService:
    """SQLite-backed complaint storage."""

    def _row_to_complaint(self, row) -> Complaint:
        return _deserialize(dict(row))

    def create_complaint(self, data: ComplaintCreate) -> Complaint:
        now = datetime.now()
        dept = CATEGORY_DEPT_MAP.get(data.category, "Municipal Corporation")
        complaint_id = str(_count_complaints() + 1)
        tracking_id = _generate_tracking_id()

        timeline = [
            TimelineEntry(
                status=ComplaintStatus.SUBMITTED,
                timestamp=now,
                note="Complaint registered successfully",
            )
        ]

        complaint = Complaint(
            id=complaint_id,
            title=data.title,
            description=data.description,
            category=data.category or "Other",
            severity=data.severity,
            status=ComplaintStatus.SUBMITTED,
            location=Location(
                latitude=data.latitude,
                longitude=data.longitude,
                address=data.address or "Location not specified",
            ),
            department=dept,
            tracking_id=tracking_id,
            is_anonymous=data.is_anonymous,
            submitted_at=now,
            updated_at=now,
            citizen_name=data.name if not data.is_anonymous else None,
            citizen_email=data.email if not data.is_anonymous else None,
            timeline=timeline,
        )

        serialized = _serialize(complaint)
        conn = _get_db()
        conn.execute("""
            INSERT INTO complaints (id, title, description, category, severity, status,
                latitude, longitude, address, department, tracking_id, is_anonymous,
                submitted_at, updated_at, citizen_name, citizen_email, notes, timeline_json)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            serialized["id"], serialized["title"], serialized["description"],
            serialized["category"], serialized["severity"], serialized["status"],
            serialized["latitude"], serialized["longitude"], serialized["address"],
            serialized["department"], serialized["tracking_id"], serialized["is_anonymous"],
            serialized["submitted_at"], serialized["updated_at"], serialized["citizen_name"],
            serialized["citizen_email"], serialized["notes"], serialized["timeline_json"],
        ))
        conn.commit()
        conn.close()
        return complaint

    def get_complaint(self, complaint_id: str) -> Optional[Complaint]:
        conn = _get_db()
        row = conn.execute("SELECT * FROM complaints WHERE id = ?", (complaint_id,)).fetchone()
        conn.close()
        return self._row_to_complaint(row) if row else None

    def get_complaint_by_tracking_id(self, tracking_id: str) -> Optional[Complaint]:
        conn = _get_db()
        row = conn.execute("SELECT * FROM complaints WHERE tracking_id = ?", (tracking_id,)).fetchone()
        conn.close()
        return self._row_to_complaint(row) if row else None

    def list_complaints(
        self,
        status: Optional[ComplaintStatus] = None,
        category: Optional[str] = None,
        severity: Optional[Severity] = None,
        department: Optional[str] = None,
        page: int = 1,
        limit: int = 10,
    ) -> Tuple[List[Complaint], int]:
        conditions = []
        params = []

        if status:
            conditions.append("status = ?")
            params.append(status.value)
        if category:
            conditions.append("category = ?")
            params.append(category)
        if severity:
            conditions.append("severity = ?")
            params.append(severity.value)
        if department:
            conditions.append("department = ?")
            params.append(department)

        where = " AND ".join(conditions) if conditions else "1=1"

        conn = _get_db()
        total_row = conn.execute(f"SELECT COUNT(*) FROM complaints WHERE {where}", params).fetchone()
        total = total_row[0]

        offset = (page - 1) * limit
        rows = conn.execute(
            f"SELECT * FROM complaints WHERE {where} ORDER BY submitted_at DESC LIMIT ? OFFSET ?",
            params + [limit, offset],
        ).fetchall()
        conn.close()

        complaints = [self._row_to_complaint(r) for r in rows]
        return complaints, total

    def update_status(self, complaint_id: str, new_status: ComplaintStatus, notes: Optional[str] = None) -> Optional[Complaint]:
        complaint = self.get_complaint(complaint_id)
        if not complaint:
            return None

        now = datetime.now()
        complaint.status = new_status
        complaint.updated_at = now
        if notes:
            complaint.notes = notes

        complaint.timeline.append(TimelineEntry(
            status=new_status,
            timestamp=now,
            note=notes or f"Status updated to {new_status.value}",
        ))

        serialized = _serialize(complaint)
        conn = _get_db()
        conn.execute(
            "UPDATE complaints SET status=?, updated_at=?, notes=?, timeline_json=? WHERE id=?",
            (serialized["status"], serialized["updated_at"], serialized["notes"],
             serialized["timeline_json"], complaint_id),
        )
        conn.commit()
        conn.close()
        return complaint

    def get_tracking_info(self, tracking_id: str) -> Optional[TrackingInfo]:
        complaint = self.get_complaint_by_tracking_id(tracking_id)
        if not complaint:
            return None
        return TrackingInfo(
            status=complaint.status,
            timeline=complaint.timeline,
            complaint=complaint,
        )

    def get_dashboard_stats(self) -> DashboardStats:
        conn = _get_db()
        total = conn.execute("SELECT COUNT(*) FROM complaints").fetchone()[0]
        open_count = conn.execute(
            "SELECT COUNT(*) FROM complaints WHERE status IN ('submitted', 'assigned')"
        ).fetchone()[0]
        resolved_count = conn.execute(
            "SELECT COUNT(*) FROM complaints WHERE status = 'resolved'"
        ).fetchone()[0]
        in_progress_count = conn.execute(
            "SELECT COUNT(*) FROM complaints WHERE status = 'in_progress'"
        ).fetchone()[0]

        rows = conn.execute("SELECT * FROM complaints ORDER BY submitted_at DESC LIMIT 10").fetchall()
        conn.close()

        recent = [self._row_to_complaint(r) for r in rows]

        # Category breakdown
        conn = _get_db()
        cat_rows = conn.execute(
            "SELECT category, COUNT(*) as cnt FROM complaints GROUP BY category ORDER BY cnt DESC"
        ).fetchall()
        category_breakdown = [{"name": r["category"], "count": r["cnt"]} for r in cat_rows]

        # Department workload
        dept_rows = conn.execute(
            "SELECT department, COUNT(*) as cnt FROM complaints WHERE department != '' GROUP BY department ORDER BY cnt DESC"
        ).fetchall()
        department_workload = [{"department": r["department"], "count": r["cnt"]} for r in dept_rows]

        # Monthly trend (last 6 months)
        now = datetime.now()
        monthly_data = {}
        for i in range(5, -1, -1):
            month = now.month - i
            year = now.year
            if month <= 0:
                month += 12
                year -= 1
            key = f"{year}-{month:02d}"
            month_names = "JanFebMarAprMayJunJulAugSepOctNovDec"
            monthly_data[key] = {"month": month_names[(month - 1) * 3:(month) * 3], "count": 0}

        for r in rows:
            dt = datetime.fromisoformat(r["submitted_at"])
            key = f"{dt.year}-{dt.month:02d}"
            if key in monthly_data:
                monthly_data[key]["count"] += 1

        monthly_trend = list(monthly_data.values())

        conn.close()

        # Average resolution time
        avg_time = 0.0
        resolved_times = []
        for c in recent:
            if c.status == ComplaintStatus.RESOLVED:
                resolved_entry = next((t for t in c.timeline if t.status == ComplaintStatus.RESOLVED), None)
                if resolved_entry:
                    diff = (resolved_entry.timestamp - c.submitted_at).total_seconds() / 3600
                    resolved_times.append(diff)
        if resolved_times:
            avg_time = sum(resolved_times) / len(resolved_times)

        return DashboardStats(
            total=total,
            open=open_count,
            resolved=resolved_count,
            in_progress=in_progress_count,
            average_resolution_time=round(avg_time, 1),
            category_breakdown=category_breakdown,
            department_workload=department_workload,
            recent_complaints=recent,
            monthly_trend=monthly_trend,
        )


# Singleton instance
storage = StorageService()
