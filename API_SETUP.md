# NagarSeva AI - API Setup Guide

## Required API Keys & Configuration

This document lists every external service required by NagarSeva, where to obtain the API keys, and which environment variables to configure.

---

### 1. Google Gemini AI

| Item | Value |
|------|-------|
| **Purpose** | Image analysis, complaint classification, severity estimation, chat |
| **Website** | https://aistudio.google.com/app/apikey |
| **Free Tier** | Yes (60 requests/minute) |

**.env variable:**
```
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
```

**client/.env variable:**
```
VITE_GEMINI_API_KEY=
VITE_GEMINI_MODEL=gemini-2.5-flash
```

---

### 2. Google Maps Platform

| Item | Value |
|------|-------|
| **Purpose** | Maps display, reverse geocoding, directions, route optimization |
| **Website** | https://console.cloud.google.com/apis/credentials |
| **APIs to Enable** | Maps JavaScript API, Geocoding API, Directions API, Places API |
| **Free Tier** | $200 monthly credit |

**.env variable:**
```
GOOGLE_MAPS_API_KEY=
```

**client/.env variable:**
```
VITE_GOOGLE_MAPS_API_KEY=
```

---

### 3. Firebase

| Item | Value |
|------|-------|
| **Purpose** | Authentication (Google, Email, Anonymous), Cloud Messaging (push notifications) |
| **Website** | https://console.firebase.google.com/ |
| **Setup** | 1. Create a Firebase project<br>2. Enable Authentication (Google, Email/Password, Anonymous)<br>3. Enable Cloud Messaging<br>4. Copy config from Project Settings > General > Web Apps |

**.env variables:**
```
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
```

**client/.env variables:**
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_VAPID_KEY=
```

---

### 4. Cloudinary

| Item | Value |
|------|-------|
| **Purpose** | Image storage for complaint evidence, optimized delivery |
| **Website** | https://cloudinary.com/console |
| **Free Tier** | Yes (25GB storage, 25GB bandwidth) |

**.env variables:**
```
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

**client/.env variables:**
```
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_API_KEY=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

---

### 5. PostgreSQL + PostGIS

| Item | Value |
|------|-------|
| **Purpose** | Primary database with spatial extension |
| **Installation** | `brew install postgresql postgis` (macOS) or download from https://www.postgresql.org/download/ |

**.env variable:**
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/nagarseva
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=nagarseva
DATABASE_USER=postgres
DATABASE_PASSWORD=
```

---

### 6. Redis

| Item | Value |
|------|-------|
| **Purpose** | Caching, background job queue (Celery), session storage |
| **Installation** | `brew install redis` (macOS) or https://redis.io/download/ |

**.env variable:**
```
REDIS_URL=redis://localhost:6379/0
```

---

### 7. SMTP (Email Notifications)

| Item | Value |
|------|-------|
| **Purpose** | Email notifications for complaint updates |
| **Recommended** | SendGrid, Mailgun, or Gmail SMTP |

**.env variables:**
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
EMAIL_FROM=noreply@nagarseva.gov.in
```

---

## Quick Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Fill in all the API keys in `.env`

3. Copy server environment:
   ```bash
   cp server/.env.example server/.env
   ```

4. Copy client environment:
   ```bash
   cp client/.env.example client/.env
   ```

5. Fill in all `VITE_*` variables in `client/.env`

---

## Environment Files Summary

| File | Location | Variables |
|------|----------|-----------|
| `.env` | Project root | Server-side secrets |
| `client/.env` | `/client/` | Client-side `VITE_*` variables |
| `server/.env` | `/server/` | Server-side config (symlink to root `.env`) |

---

## Verification Checklist

- [ ] Gemini API key set and AI analysis works
- [ ] Google Maps API key set and map renders
- [ ] Firebase configured and login works
- [ ] Cloudinary configured and image upload works
- [ ] PostgreSQL database created and migrations run
- [ ] Redis running and Celery workers connect
