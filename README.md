<div align="center">
  <img src="client/public/favicon.svg" alt="NagarSeva Logo" width="80" height="80" />
  <h1 align="center">NagarSeva AI 🏛️</h1>
  <p align="center">
    <strong>AI-Powered Civic Grievance & Community Safety Platform</strong>
  </p>
  <p align="center">
    <a href="https://nagar-seva-ai-xx-devv.vercel.app">Live Demo</a>
    ·
    <a href="https://github.com/xx-devvv/NagarSevaAI">GitHub</a>
    ·
    <a href="#-features">Features</a>
    ·
    <a href="#-tech-stack">Tech Stack</a>
  </p>
</div>

---

NagarSeva empowers citizens to report public infrastructure issues and unsafe areas using AI-powered analysis, real-time GPS tracking, and automatic routing to the correct government authority. The application works **out of the box in demo mode** without any external API keys or paid services.

**🔗 Live Demo:** [https://nagar-seva-ai-xx-devv.vercel.app](https://nagar-seva-ai-xx-devv.vercel.app)

<p align="center">
  <a href="https://github.com/xx-devvv/NagarSevaAI/stargazers">
    <img src="https://img.shields.io/github/stars/xx-devvv/NagarSevaAI?style=flat-square&logo=github" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/xx-devvv/NagarSevaAI">
    <img src="https://img.shields.io/github/last-commit/xx-devvv/NagarSevaAI?style=flat-square&logo=git" alt="Last Updated" />
  </a>
  <a href="https://github.com/xx-devvv/NagarSevaAI">
    <img src="https://img.shields.io/github/repo-size/xx-devvv/NagarSevaAI?style=flat-square&logo=files" alt="Repo Size" />
  </a>
  <a href="https://github.com/xx-devvv/NagarSevaAI/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License" />
  </a>
  <a href="https://nagar-seva-ai-xx-devv.vercel.app">
    <img src="https://img.shields.io/badge/demo-live-brightgreen?style=flat-square&logo=vercel" alt="Deployment Status" />
  </a>
</p>

---

## 📋 Table of Contents

- [Features](#-features)
- [Pages & Routes](#-pages--routes)
- [Tech Stack](#-tech-stack)
- [Quick Start (Local Development)](#-quick-start-local-development)
- [Running the Backend](#-running-the-backend)
- [External Services](#-external-services-all-optional)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Demo Credentials](#-demo-credentials)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **🤖 AI-Powered Complaint Filing** | Describe or upload images; AI classifies, categorizes, and routes issues to the correct department automatically |
| **🗺️ Interactive Safety Map** | Full-screen Leaflet map with severity-coded markers, unsafe zone indicators, and category/severity/time-of-day filters |
| **🏢 Smart Department Routing** | AI determines the correct government department for each complaint based on keywords and context |
| **📊 Real-time Tracking** | Track complaints from submission → assigned → in progress → resolved with a detailed status timeline |
| **📈 Public Dashboard** | Live stats cards, category breakdown bar chart, monthly trend line chart, complaint distribution pie chart, and recent complaints table |
| **👮 Authority Dashboard** | Full complaint management panel with search, department/severity/status filters, status update buttons, escalation indicators for overdue complaints |
| **📍 GPS Auto-detection** | Browser Geolocation API with OpenStreetMap reverse geocoding for precise location |
| **🙈 Anonymous Reporting** | Report issues without revealing your identity — toggle on/off during submission |
| **🔐 Demo Authentication** | Instant one-click login as Citizen or Authority — no registration required |
| **💾 Persistent Storage** | SQLite backend stores all complaints persistently across server restarts |
| **📱 Fully Responsive** | Adaptive layout works seamlessly on mobile, tablet, and desktop |

---

## 🌐 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | **Landing** | Hero section with stats, feature cards, how-it-works walkthrough, and CTA |
| `/report` | **Report Issue** | 3-step wizard: describe issue (with AI analysis), add location & photo, review & submit |
| `/safety-map` | **Safety Map** | Full-screen Leaflet map with severity-coded markers, unsafe zone circles, and multi-dimensional filters |
| `/dashboard` | **Public Dashboard** | Stat cards, category breakdown bar chart, monthly trend line chart, department workload bars, pie chart, recent complaints table |
| `/track` | **Track Complaint** | Search by tracking ID with animated status timeline and full complaint details |
| `/authority` | **Authority Dashboard** | Complaint management with search, department/severity/status filters, expandable details, status update actions, escalation warnings |
| `/auth/login` | **Login** | Email/password form plus one-click demo login buttons for Citizen and Authority roles |
| `/auth/register` | **Register** | Create a new account (demo mode — works without email verification) |
| `/about` | **About** | Mission statement, core values, tech stack overview, team section, contact information |

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 18 + TypeScript | Component-based UI with full type safety |
| Vite | Fast development server and optimized production builds |
| TailwindCSS | Utility-first responsive styling with custom design system |
| Framer Motion | Smooth page transitions and micro-interactions |
| React Router v6 | Client-side routing with lazy loading support |
| React Query v5 | Server state management, caching, and background refetching |
| Leaflet + React Leaflet | Interactive maps with custom markers and overlays |
| Lucide React | Consistent, lightweight icon system |
| Recharts | Responsive bar, line, and pie charts for the dashboard |

### Backend

| Technology | Purpose |
|------------|---------|
| FastAPI (Python) | High-performance async REST API with automatic OpenAPI docs |
| Pydantic v2 | Request/response validation with strict typing |
| Uvicorn | ASGI server for production-ready Python apps |
| SQLite (built-in) | Zero-configuration persistent storage — no database server needed |

---

## 🏁 Quick Start (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (includes `npm`)
- [Python](https://www.python.org/) 3.11+

### 1. Clone & Install Frontend

```bash
git clone https://github.com/xx-devvv/NagarSevaAI.git
cd NagarSevaAI/client
npm install
npm run dev
```

The frontend development server starts on **port 5173**.

### 2. Install & Start Backend

Open a second terminal:

```bash
cd NagarSevaAI/server
pip install fastapi uvicorn pydantic pydantic-settings python-dotenv python-multipart
python -m uvicorn app.main:app --reload --port 8000
```

The API server starts on **port 8000**. Interactive API documentation is available at `/docs`.

### 3. Explore the App

Open [https://nagar-seva-ai-xx-devv.vercel.app](https://nagar-seva-ai-xx-devv.vercel.app) or run locally. Everything works immediately with:

- **10 pre-seeded demo complaints** stored in SQLite
- **Mock AI analysis** — no API key required
- **One-click demo login** for Citizen and Authority roles

---

## 🐍 Running the Backend

The backend provides a RESTful API at port 8000. In demo mode, it works entirely offline:

```bash
cd server
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

**Demo behavior:**
- Storage uses SQLite (`nagarseva.db`) — created automatically on first run
- 10 sample complaints are seeded when the database is empty
- All endpoints respond with realistic mock data
- AI analysis uses keyword matching instead of external APIs
- No environment variables or configuration files are required

**Optional configuration:** Copy `server/.env.example` to `server/.env` to customize settings.

---

## 🔧 External Services (all optional)

| Service | Purpose | Demo Fallback |
|---------|---------|---------------|
| Google Gemini AI | Enhanced AI complaint analysis | Keyword-based mock analysis |
| Firebase Auth | Authentication provider | Local state with localStorage |
| Google Maps / Mapbox | Map tiles | Leaflet + OpenStreetMap (free) |
| Cloudinary | Image storage | Upload works without cloud storage |
| PostgreSQL | Production database | SQLite (zero-config, built-in) |
| Redis + Celery | Background task processing | Not required for demo |

> **⚠️ Note:** The [live demo](https://nagar-seva-ai-xx-devv.vercel.app) deploys the frontend only. It gracefully falls back to built-in demo data when the backend is unreachable — all features work visually. For the full experience with the persistent SQLite backend, run locally.

> **No paid API keys are needed.** The app runs fully in demo mode out of the box.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check — returns status and timestamp |
| `POST` | `/api/complaints` | Create a new complaint (multipart form data) |
| `GET` | `/api/complaints` | List complaints (supports `status`, `category`, `severity`, `department`, `page`, `limit` filters) |
| `GET` | `/api/complaints/{id}` | Get a single complaint by internal ID |
| `PATCH` | `/api/complaints/{id}/status` | Update complaint status with optional notes |
| `GET` | `/api/complaints/track/{tracking_id}` | Get tracking info by tracking ID (e.g., `NS-A7F3`) |
| `GET` | `/api/dashboard/stats` | Dashboard statistics with category breakdown, department workload, and monthly trends |
| `POST` | `/api/ai/analyze` | AI analysis of complaint text |
| `POST` | `/api/ai/analyze-image` | AI analysis of uploaded image |

Interactive API docs are available at `/docs` when running the backend locally.

---

## 📁 Project Structure

```
NagarSevaAI/
├── client/                     # React + TypeScript Frontend
│   ├── public/                # Static assets (favicon, etc.)
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/        # Navbar, Footer
│   │   │   └── ui/            # Button, shared UI primitives
│   │   ├── hooks/             # useAuth, useGeolocation
│   │   ├── pages/             # Landing, Report, SafetyMap, Dashboard,
│   │   │                      #   Track, Authority, Auth, About
│   │   ├── services/          # API client with snake_case↔camelCase conversion
│   │   ├── types/             # TypeScript interfaces and enums
│   │   ├── utils/             # cn() class merge utility
│   │   ├── config/            # Environment configuration
│   │   ├── App.tsx            # Router configuration
│   │   ├── main.tsx           # Application entry point
│   │   └── index.css          # Tailwind directives and custom component classes
│   ├── tailwind.config.js     # Custom design system theme
│   ├── vite.config.ts         # Vite configuration with API proxy
│   └── package.json           # Dependencies
├── server/                    # FastAPI Backend
│   ├── app/
│   │   ├── api/v1/            # REST API route handlers
│   │   ├── models/            # Pydantic schemas (Complaint, User, DashboardStats, etc.)
│   │   ├── services/          # Storage (SQLite), AI analysis service
│   │   ├── config.py          # Application settings
│   │   └── main.py            # FastAPI app creation and middleware
│   ├── .env.example           # Optional environment variables
│   └── requirements.txt       # Python dependencies
├── .gitignore
└── README.md
```

---

## 🧪 Demo Credentials

No registration is required. On the login page, click one of these buttons:

| Role | Button | What You Can Do |
|------|--------|-----------------|
| 👤 **Citizen** | `Continue as Citizen (Demo)` | Report issues, view safety map, explore dashboard, track complaints |
| 🏛️ **Authority** | `Continue as Authority (Demo)` | All citizen features plus the Authority Dashboard at `/authority` with complaint management, status updates, and escalation alerts |

---

## 📸 Screenshots

| Page | Preview |
|------|---------|
| **Landing** | Hero with stats, feature grid, how-it-works, and CTA |
| **Report Issue** | 3-step wizard with AI analysis, image upload, geolocation |
| **Safety Map** | Full-screen Leaflet map with severity markers and filters |
| **Dashboard** | Stats cards, bar/line/pie charts, department workload, recent complaints table |
| **Track** | Tracking ID search with animated status timeline |
| **Authority** | Complaint list with filters, expandable details, status actions, escalation badges |

> Visit the [live demo](https://nagar-seva-ai-xx-devv.vercel.app) to see all pages in action.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is developed as part of a civic technology initiative. All rights reserved.

---

<div align="center">
  <p>Made with ❤️ for safer communities.</p>
  <p>
    <a href="https://nagar-seva-ai-xx-devv.vercel.app">Live Demo</a>
    ·
    <a href="https://github.com/xx-devvv/NagarSevaAI">GitHub Repository</a>
  </p>
</div>
