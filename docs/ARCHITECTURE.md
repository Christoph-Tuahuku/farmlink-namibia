# FarmLink Namibia — Architecture

## Overview
FarmLink Namibia is a national smart livestock management platform connecting farmers, veterinary services, Meatco, Agribank, NamLITS, auctions, buyers, and transporters.

## System Components

### 1. Web Portal (Next.js)
- Role-based dashboards
- Admin and stakeholder management
- Marketplace and reporting views

### 2. Mobile App (React Native / Expo)
- Field-friendly livestock and health capture
- Offline sync for rural connectivity
- Push/SMS/WhatsApp notification consumption

### 3. Backend API (Node.js + Express + TypeScript)
- REST API
- JWT authentication
- RBAC by stakeholder role
- Prisma ORM with PostgreSQL

### 4. Integrations
- NamLITS (ear tag & traceability) — mock in Phase 1
- SMS provider — mock in Phase 1
- WhatsApp Business API — mock in Phase 1
- Agribank loan workflow — internal module first
- Meatco procurement workflow — internal module first

## Architecture Diagram

```text
[Mobile App] ──┐
               ├──> [Backend API] ──> [PostgreSQL]
[Web Portal] ──┘         │
                         ├── NamLITS Integration
                         ├── SMS / WhatsApp
                         └── Future: Agribank / Meatco APIs

# Security
- JWT auth
- Role-based access control
- Audit logs for permits, movements, and financial actions
- Environment-based secrets

# Deployment Target
- Cloud-hosted API and web app
- Managed PostgreSQL
- Mobile apps via Play Store / App Store

