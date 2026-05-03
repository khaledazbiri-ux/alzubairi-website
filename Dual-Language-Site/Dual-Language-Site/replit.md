# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Alzubairi Contracting & Real Estate website plus a shared API server.

## Artifacts

### alzubairi-website (React + Vite)
- **Path**: `artifacts/alzubairi-website/`
- **Preview**: `/` (root)
- **Description**: Luxury bilingual (Arabic/English) website for شركة الزبيري للمقاولات والعقارات
- **Features**:
  - Bilingual support (Arabic RTL default, English LTR toggle)
  - Translations in `src/lib/i18n.tsx`
  - Pages: Home, About, Services, Real Estate, Portfolio, Contact
  - Floating WhatsApp button on all pages
  - Dark luxury theme (black + gold)
  - Framer Motion animations
  - Fully responsive (mobile-first)
  - Company logo at `public/logo.png`
  - Generated AI images in `public/images/`

### api-server (Express)
- **Path**: `artifacts/api-server/`
- **Preview**: `/api`
- **Description**: Shared Express API server

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Routing**: Wouter
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Company Info
- **Company**: شركة الزبيري للمقاولات والعقارات (Alzubairi for Contracting & Real Estate)
- **Location**: Taiz, Yemen
- **Email**: khaledalzbiri@gmail.com
- **WhatsApp**: +967733836992
