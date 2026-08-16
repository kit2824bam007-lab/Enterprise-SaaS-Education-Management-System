# Changelog

All notable changes to the EduPortal Pro SaaS Platform will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-08-16

### Added
- **Multi-Tenant Database Engine**: PostgreSQL 15 schema featuring Row-Level Security (RLS) policies filtering by `institution_id`, GIN indexes on JSONB fields, and immutable `activity_logs` audit triggers.
- **NestJS Core REST API**: JWT authentication with refresh token rotation, TOTP MFA verification, OpenAPI 3.0 Swagger UI at `/api/docs`, and endpoints for Users, Courses, Classes, Enrollments, Assignments, Submissions, Grades, Attendance, Examinations, and Reports.
- **Python FastAPI AI Service**: XGBoost student at-risk classifier, TF-IDF n-gram plagiarism and auto-grading feedback engine, personalized adaptive study plan recommender, and grade forecaster.
- **Apache Airflow MLOps Pipeline**: Daily 2 AM batch DAG extracting database features, running model inference, and populating `ai_insights`.
- **Socket.io Gateway**: Real-time live attendance scan sync, proctoring alert notifications, live whiteboard canvas streaming, and instant push notifications.
- **Next.js 14 Web Portals**: Production App Router UI with role-based navigation for Student, Teacher, Admin, and Public SaaS landing pages.
- **DevOps & Infrastructure**: Multi-container `docker-compose.yml`, Kubernetes deployment manifests with HPA scaling up to 20 replicas, Terraform AWS IaC scripts (EKS, RDS Multi-AZ, ElastiCache, S3), and GitHub Actions CI/CD workflow.
- **Testing Suite**: Jest unit tests, PyTest AI endpoints, Playwright E2E user journeys, and k6 1,000-user load test scripts.
