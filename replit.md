# Autism Africa Platform

## Overview

A full-stack web application for an African autism support platform, providing resources, screening tools, institution directories, and innovative IoT bracelet tracking for families supporting children with autism across Africa.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Auth**: JWT (jsonwebtoken) + bcrypt
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── autism-africa/      # React + Vite frontend
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
│   └── src/seed.ts         # Database seeder
└── pnpm-workspace.yaml
```

## Features

### Authentication
- JWT-based (token stored in localStorage)
- Register / Login / Logout
- Protected routes (Dashboard, Screening, Bracelet)

### Parent Dashboard
- Child profile management (add/edit)
- Screening history overview
- Quick navigation to features

### Autism Screening
- 10-question multi-step questionnaire
- Score calculation → Low / Moderate / High risk
- Tailored recommendations per risk level
- Results saved to database

### Awareness Content
- Articles, tips, and video content
- Category filtering
- Text-to-speech (SpeechSynthesis API)
- 8 seeded articles covering ASD basics, signs, therapy, education

### Institution Directory
- 8+ African autism support organizations seeded
- Filter by country
- Covers Kenya, Nigeria, Ghana, South Africa, Rwanda, Tanzania, Egypt, Ethiopia

### Testimonials
- 6 African family testimonials seeded
- Text testimonials with country attribution

### Smart Bracelet Tracking
- Real-time location simulation (updates every 5 seconds)
- Interactive Leaflet map centered on Nairobi, Kenya
- Safe zone circle overlay (configurable radius)
- Inside/outside safe zone detection with alerts
- Heart rate simulation (60-100 bpm)

## Database Schema (PostgreSQL + Drizzle)

Tables:
- `users` - User accounts
- `children` - Child profiles linked to parents
- `screenings` - Screening results with scores, risk levels, recommendations
- `awareness` - Awareness content (articles, tips, videos)
- `institutions` - African autism support institutions directory
- `testimonials` - Family testimonials
- `safe_zones` - Bracelet safe zone configurations per child

## API Routes

All routes prefixed with `/api`:

- `GET /api/healthz` - Health check
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Current user
- `GET/POST /api/children` - List / create child profiles
- `GET/PUT /api/children/:id` - Get / update child
- `GET/POST /api/screening` - History / submit screening
- `GET /api/awareness` - Awareness content (filter by category)
- `GET /api/institutions` - Institutions (filter by country/type)
- `GET /api/testimonials` - Testimonials
- `GET /api/bracelet/:childId/location` - Simulated location
- `GET/PUT /api/bracelet/:childId/safeZone` - Safe zone config

## Development Commands

- `pnpm --filter @workspace/api-server run dev` - Run API server
- `pnpm --filter @workspace/autism-africa run dev` - Run frontend
- `pnpm --filter @workspace/api-spec run codegen` - Regenerate API client
- `pnpm --filter @workspace/db run push` - Apply schema changes
- `pnpm --filter @workspace/scripts run seed` - Seed database
