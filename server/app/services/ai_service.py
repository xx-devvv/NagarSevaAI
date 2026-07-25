# ============================================
# NagarSeva - AI Analysis Service
# ============================================

from typing import Optional
from app.models.schemas import AIAnalysisResponse, Severity

CATEGORY_MAP = {
    "road": ("Road & Infrastructure", "Public Works Department (PWD)"),
    "pothole": ("Road & Infrastructure", "Public Works Department (PWD)"),
    "footpath": ("Road & Infrastructure", "Public Works Department (PWD)"),
    "bridge": ("Road & Infrastructure", "Public Works Department (PWD)"),
    "light": ("Street Lighting", "Electricity Board"),
    "lamp": ("Street Lighting", "Electricity Board"),
    "electric": ("Street Lighting", "Electricity Board"),
    "garbage": ("Garbage & Sanitation", "Municipal Corporation"),
    "waste": ("Garbage & Sanitation", "Municipal Corporation"),
    "trash": ("Garbage & Sanitation", "Municipal Corporation"),
    "dump": ("Garbage & Sanitation", "Municipal Corporation"),
    "water": ("Water Supply", "Water Authority"),
    "pipe": ("Water Supply", "Water Authority"),
    "leak": ("Water Supply", "Water Authority"),
    "sewage": ("Sewage & Drainage", "Municipal Corporation"),
    "drain": ("Sewage & Drainage", "Municipal Corporation"),
    "stink": ("Sewage & Drainage", "Municipal Corporation"),
    "smell": ("Sewage & Drainage", "Municipal Corporation"),
    "safety": ("Public Safety", "Police Department"),
    "crime": ("Public Safety", "Police Department"),
    "harass": ("Public Safety", "Police Department"),
    "unsafe": ("Public Safety", "Police Department"),
    "park": ("Parks & Gardens", "Forest & Environment"),
    "garden": ("Parks & Gardens", "Forest & Environment"),
    "tree": ("Parks & Gardens", "Forest & Environment"),
    "noise": ("Noise Pollution", "Police Department"),
    "loud": ("Noise Pollution", "Police Department"),
    "horn": ("Noise Pollution", "Police Department"),
    "air": ("Air Pollution", "Forest & Environment"),
    "dust": ("Air Pollution", "Forest & Environment"),
    "smoke": ("Air Pollution", "Forest & Environment"),
    "encroach": ("Encroachment", "Municipal Corporation"),
    "transport": ("Public Transport", "Transport Authority"),
    "bus": ("Public Transport", "Transport Authority"),
    "auto": ("Public Transport", "Transport Authority"),
}


def analyze_complaint(title: str, description: str, category: Optional[str] = None) -> AIAnalysisResponse:
    """
    Analyze a complaint and suggest category, department, severity, and summary.
    Works as a mock AI service when Gemini API is not available.
    """
    text = f"{title} {description}".lower()

    detected_category = "Other"
    detected_department = "Municipal Corporation"
    detected_severity = Severity.MEDIUM
    confidence = 0.0

    # Detect category from keywords
    best_keyword = None
    best_keyword_len = 0
    for keyword, (cat, dept) in CATEGORY_MAP.items():
        if keyword in text:
            if len(keyword) > best_keyword_len:
                best_keyword = keyword
                best_keyword_len = len(keyword)
                detected_category = cat
                detected_department = dept
                confidence = min(0.95, 0.5 + (len(keyword) / 20))

    # Use provided category if available
    if category and category != "Other":
        detected_category = category
        detected_department = CATEGORY_MAP.get(
            category.lower().split()[0] if category.lower().split() else "",
            ("Other", "Municipal Corporation")
        )[1]
        confidence = max(confidence, 0.7)

    # Detect severity
    critical_words = ["emergency", "urgent", "critical", "danger", "immediate", "life threatening", "accident"]
    high_words = ["severe", "major", "high", "hazard", "dangerous", "broken"]
    low_words = ["minor", "small", "slight", "negligible", "cosmetic"]

    for word in critical_words:
        if word in text:
            detected_severity = Severity.CRITICAL
            break
    else:
        for word in high_words:
            if word in text:
                detected_severity = Severity.HIGH
                break
        else:
            for word in low_words:
                if word in text:
                    detected_severity = Severity.LOW
                    break

    # Generate summary
    severity_labels = {
        Severity.CRITICAL: "requires immediate attention",
        Severity.HIGH: "needs prompt response within 24 hours",
        Severity.MEDIUM: "should be addressed within 72 hours",
        Severity.LOW: "can be handled through standard processing",
    }

    summary = (
        f"AI Analysis: This appears to be a {detected_severity.value} severity "
        f"{detected_category.lower()} issue. The description suggests {detected_department} "
        f"should handle this complaint. Recommended action: "
        f"{severity_labels[detected_severity]}."
    )

    return AIAnalysisResponse(
        category=detected_category,
        department=detected_department,
        severity=detected_severity,
        summary=summary,
        confidence=round(confidence, 2),
    )
