# PulseBoard — Responsive Project Operations Dashboard

A modular React + TypeScript dashboard built with Vite and Tailwind CSS featuring a responsive navigation shell, reusable UI cards, accessible modal forms powered by React Hook Form + Zod validation, a searchable/sortable data table, and explicit loading, empty, and error states.

## Features

- **Responsive Navigation Shell (`AppShell`, `Sidebar`, `TopBar`)**
  - Fixed sidebar rail on desktop viewports (`lg+`) and accessible slide-over drawer on mobile/tablet viewports.
  - Multi-section workspace navigation (`Overview`, `Projects`, `Team`, `Settings`).
- **Reusable Card Architecture (`Card`, `MetricCard`)**
  - KPI summary cards displaying project totals, allocated budget, average completion, and priority risk counts.
  - Responsive team member cards and settings panels.
- **Validated Modal Forms (`ProjectFormModal`, `InviteMemberModal`)**
  - Powered by **React Hook Form** and **Zod** (`@hookform/resolvers/zod`) with inline field validation, numeric coercion, character counters, and create/edit modes.
  - Accessible modal dialogs with `Escape` key dismissal, backdrop click closing, and scroll locking.
- **Searchable, Filterable & Sortable Data Table (`ProjectTable`)**
  - Real-time search across project ID, name, client, and owner.
  - Status and priority dropdown filters, multi-column sorting, and responsive card layout on mobile screens.
- **Loading, Empty & Error States**
  - Animated skeleton loaders (`StatsSkeletonRow`, `TableSkeleton`) during initial load/reload.
  - Context-aware empty states for zero records vs. zero search matches.
  - Recoverable error state with retry action, plus a header state-preview switcher (`Live`, `Loading`, `Empty`, `Error`) for quick inspection.

## Tech Stack

- **Framework:** React 18 + TypeScript (strict mode)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + `clsx` + `tailwind-merge`
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Icons:** `lucide-react`

## Project Structure

```text
src/
├── components/
│   ├── dashboard/          # Feature components (KPIs, table, modals, team, settings)
│   ├── layout/             # Responsive shell, sidebar, and top bar
│   └── ui/                 # Reusable primitives (Card, Button, Badge, Modal, States)
├── data/                   # Initial mock dataset
├── pages/                  # Page-level state orchestration
├── schemas/                # Zod validation schemas and inferred types
├── types/                  # Domain TypeScript interfaces
└── utils/                  # Class merging and currency/date/badge formatters
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Run ESLint
npm run lint
```
