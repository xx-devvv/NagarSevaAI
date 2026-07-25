# NagarSeva AI 🏛️

**AI-Powered Civic Grievance & Community Safety Platform**

NagarSeva empowers citizens to report public infrastructure issues and unsafe areas using AI-powered analysis, real-time GPS tracking, and automatic routing to the correct government authority. The application works **out of the box in demo mode** without any external API keys.

## ✨ Features

| Feature | Description |
|---------|-------------|
| **AI-Powered Complaint Filing** | Describe or upload images, and AI classifies, categorizes, and routes issues to departments automatically |
| **Interactive Safety Map** | Leaflet map with severity markers, unsafe zone indicators, and category/severity/time-of-day filters |
| **Smart Department Routing** | AI determines the correct government department for each complaint |
| **Real-time Tracking** | Track complaints from submission to resolution with detailed status timeline |
| **Public Dashboard** | Stats, category breakdown chart, department workload, monthly trends, recent complaints table |
| **Authority Dashboard** | Complaint management panel with filters, status updates, escalation indicators |
| **GPS Auto-detection** | Browser Geolocation API with OpenStreetMap reverse geocoding |
| **Anonymous Reporting** | Report issues without revealing your identity |
| **Demo Authentication** | Instant login as Citizen or Authority without registration |
| **Persistent Storage** | SQLite backend — complaints survive server restarts |
| **Fully Responsive** | Works on mobile, tablet, and desktop |

## 🛠️ Tech Stack

### Frontend
React 18 + TypeScript, Vite, TailwindCSS, Framer Motion, React Router v6, React Query v5, Leaflet + React Leaflet, Lucide React, Recharts

### Backend
FastAPI, Pydantic, Uvicorn, SQLite (via sqlite3)

## 🏁 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+

### 1. Frontend
```bash
cd client
npm install
npm run dev
```
Opens at **http://localhost:5173**

### 2. Backend
```bash
cd server
pip install fastapi uvicorn pydantic pydantic-settings python-dotenv python-multipart
python -m uvicorn app.main:app --reload --port 8000
```
API at **http://localhost:8000** | Docs at **http://localhost:8000/docs**

### 3. Use the app
Open **http://localhost:5173**. Everything works immediately with:
- 10 pre-seeded demo complaints in SQLite
- Mock AI analysis (no API key needed)
- Demo login buttons (Citizen and Authority roles)

## 🌐 Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Hero, features, stats, CTA |
| `/report` | Report Issue | 3-step form with AI analysis, image upload, geolocation |
| `/safety-map` | Safety Map | Full-screen Leaflet map with complaint markers and filters |
| `/dashboard` | Public Dashboard | Stats, bar/line/pie charts, recent complaints |
| `/track` | Track Complaint | Search by tracking ID with status timeline |
| `/authority` | Authority Dashboard | Manage complaints, update statuses, filters |
| `/auth/login` | Login | Demo login buttons |
| `/auth/register` | Register | Create account (demo mode) |
| `/about` | About | Mission, team, tech stack |

## 🔧 External Services (all optional)

| Service | Purpose | Fallback |
|---------|---------|----------|
| Google Gemini AI | Enhanced complaint analysis | Keyword-based mock AI |
| Firebase Auth | Authentication | Demo login with local state |
| Google Maps | Maps | Leaflet + OpenStreetMap |
| Cloudinary | Image storage | Upload works without it |
| PostgreSQL | Database | SQLite (built-in) |
| Redis | Caching | Not required |

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/complaints` | Create complaint |
| GET | `/api/complaints` | List complaints (with filters) |
| GET | `/api/complaints/{id}` | Get complaint by ID |
| PATCH | `/api/complaints/{id}/status` | Update complaint status |
| GET | `/api/complaints/track/{tracking_id}` | Get tracking info |
| GET | `/api/dashboard/stats` | Dashboard statistics |
| POST | `/api/ai/analyze` | AI analysis of complaint text |
| POST | `/api/ai/analyze-image` | AI analysis of image |

## 🧪 Demo Credentials

No registration needed — click **Continue as Citizen** or **Continue as Authority** on the login page.
