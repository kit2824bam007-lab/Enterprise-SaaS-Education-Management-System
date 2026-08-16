# 🎓 EduPortal Pro - Enterprise SaaS Education Management System

> **Next-Generation Multi-Tenant EMS featuring Executive White & Maroon Design (`#800020`), Enforced Student Role-Based Authorization Guard, Integrated AI Intelligence, Real-Time Proctoring, and Automated Grading.**

---

## 🌟 What's New in Recent Updates

- 🎨 **Executive White & Maroon Design System**: Transformed the UI theme into a modern, crisp White & Maroon (`#800020`) palette with clean typography, soft card boundaries (`bg-slate-50`, `bg-white`), and rich maroon accents.
- 🔒 **Enforced Student Role-Based Authorization**:
  - Implemented an active role-based access control (RBAC) guard in `StudentLayout`.
  - Only authenticated users with `role === 'student'` are authorized to access `/student/*` routes.
  - Non-student roles or unauthenticated users trigger a custom **403 Forbidden Authorization Alert** with full diagnostics.
  - Interactive **Role Auth Switcher** added to the navbar header for real-time testing of role permissions (`Student`, `Teacher`, `Admin`).
  - Added NestJS backend endpoint `POST /api/v1/auth/student/authorize` for backend-side role verification.

---

## 📐 Architecture Overview

```
                                  ┌───────────────────────────┐
                                  │   Next.js 14 Web Portal   │
                                  │  (White & Maroon Theme)   │
                                  └─────────────┬─────────────┘
                                                │
                                 ┌──────────────┴──────────────┐
                                 ▼                             ▼
                      ┌─────────────────────┐       ┌──────────────────────┐
                      │  NestJS Core API    │       │  FastAPI AI Micro-   │
                      │  (Port 4000)        │──────►│  service (Port 8000) │
                      └──────────┬──────────┘       └──────────┬───────────┘
                                 │                             │
                ┌────────────────┼────────────────┐            │
                ▼                ▼                ▼            ▼
         ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
         │ PostgreSQL   │ │    Redis     │ │Elasticsearch │ │ MLflow &     │
         │ 15 + RLS     │ │ Session/Pub  │ │ 8.x Search   │ │ Airflow DAGs │
         └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

---

## ✨ Key Platform Features

### 👨‍🎓 1. Student Portal & Services
- **Student Dashboard**: Overview of enrolled courses, cumulative GPA (3.92), attendance stats (96.8%), and pending tasks.
- **My Courses**: Enrolled course roster with syllabus completion progress bars and credit breakdowns.
- **Assignments & AI Plagiarism Audit**: Coursework submission portal with drag-and-drop file upload, rubric evaluation, and real-time TF-IDF plagiarism vector scanning.
- **Dynamic Attendance & QR Check-in**: Live camera-based QR scanner for instant classroom attendance check-in.
- **Online Exams & AI Proctoring**: Proctored online exam environment with tab-switch detection, automated timer, MCQ auto-scoring, and proctoring violation alerts.
- **Grades & Transcript**: Grade breakdown by course with official PDF transcript download generator.
- **AI Academic Health & Personal Insights**: Machine learning recommendation engine (XGBoost/BERT) providing tailored weekly study plans and peer group matching.

### 🛡️ 2. Security & Role-Based Authorization
- **Strict Role Guards**: Route-level and endpoint-level authorization checks ensuring only `student` role sessions can access student services.
- **Interactive Role Switcher**: Quick-toggle simulator on the portal header to test role-based access responses (`Student`, `Teacher`, `Admin`).
- **MFA Authentication**: Multi-Factor Authentication (TOTP 6-digit verification code) integration for secure sign-in.
- **JWT Session Rotation**: Access token and refresh token rotation with bcrypt password hashing (cost 12).

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
|---|---|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React, Recharts |
| **Backend API** | NestJS 10, TypeScript, WebSockets (Socket.io), Swagger (OpenAPI 3.0), JWT |
| **AI Service** | Python 3.11, FastAPI, XGBoost, Scikit-learn (TF-IDF), PyTorch, MLflow |
| **Data & Cache** | PostgreSQL 15 (Row-Level Security), Redis (Pub/Sub & Cache), Elasticsearch 8.x |
| **Infrastructure** | Docker, Docker Compose, Kubernetes (EKS Manifests), Airflow |

---

## 📁 Repository Structure

```
edu portal/
├── apps/
│   ├── web/                    # Next.js 14 Frontend Application
│   │   ├── src/
│   │   │   └── app/
│   │   │       ├── student/    # Student Portal Pages & Authorization Guard Layout
│   │   │       │   ├── dashboard/
│   │   │       │   ├── courses/
│   │   │       │   ├── assignments/
│   │   │       │   ├── attendance/
│   │   │       │   ├── exams/
│   │   │       │   ├── grades/
│   │   │       │   ├── ai-insights/
│   │   │       │   └── layout.tsx
│   │   │       ├── login/
│   │   │       ├── globals.css  # White & Maroon Design System
│   │   │       └── layout.tsx
│   │   └── tailwind.config.js  # Maroon Color Palette (#800020)
│   ├── api/                    # NestJS Core API Backend
│   │   └── src/
│   │       └── modules/
│   │           └── auth/       # Auth Controller & Student Authorization Endpoint
│   └── ai-service/             # FastAPI Machine Learning Service
├── database/                   # PostgreSQL Schema & Demo Data Seeds
├── infrastructure/             # Kubernetes & Docker Deployment Manifests
└── Makefile                    # Automation Tasks
```

---

## 🚀 Quickstart & Setup Guide

### 1. Local Development Run

```bash
# Clone repository
git clone https://github.com/your-org/eduportal-pro.git
cd "edu portal"

# Start Next.js Frontend Web Application (Port 3000)
npm run dev --prefix apps/web
```

### 2. Start Full Stack with Docker Compose

```bash
# Spin up PostgreSQL, Redis, Elasticsearch, NestJS API, FastAPI AI Service & Web App
make dev
```

### Access Points:
- **Web Application**: `http://localhost:3000`
- **Student Dashboard**: `http://localhost:3000/student/dashboard`
- **Sign In Page**: `http://localhost:3000/login`
- **NestJS API Docs**: `http://localhost:4000/api/docs`
- **FastAPI AI Docs**: `http://localhost:8000/docs`

---

## 🔑 Demo Access Credentials

| Role | Email | Demo Password | Auth Access Status |
|---|---|---|---|
| **Student** | `student@eduportal.com` | `Password123!` | ✅ **Authorized for Student Portal** |
| **Teacher** | `teacher@eduportal.com` | `Password123!` | 🔒 Restricted (Student Auth Check Triggers 403) |
| **Admin** | `admin@eduportal.com` | `Password123!` | 🔒 Restricted (Student Auth Check Triggers 403) |

*(TOTP MFA Code for Student Demo: `123456`)*

---

## 🧪 Testing & Verification

```bash
# Build & Lint Next.js Production Bundle
npm run build --prefix apps/web

# Run NestJS API Tests
cd apps/api && npm test

# Run AI Service Unit Tests
cd apps/ai-service && pytest
```

---

## 📄 License & Compliance

Distributed under Enterprise SaaS License. GDPR & PII compliant with AES-256 data encryption at rest and TLS 1.3 in transit.
