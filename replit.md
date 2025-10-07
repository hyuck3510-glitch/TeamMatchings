# MateUp - University Student Team Matching Platform

## Overview

MateUp is a Korean-language platform designed to connect university students for competitions and project collaborations. The platform facilitates team formation through two main workflows: team recruitment (where leaders post openings) and team applications (where individuals apply to join teams). The application features a public-facing interface for submissions and an admin dashboard for managing applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management
- React Hook Form with Zod for form validation
- Tailwind CSS for styling with custom design system

**Component Structure:**
- Shadcn/ui component library for consistent UI patterns (Radix UI primitives)
- Custom design system targeting Korean Gen Z users with vibrant colors
- Pretendard Variable font (Korean-optimized) loaded via CDN
- Theme support (light/dark mode) with localStorage persistence

**State Management:**
- Server state managed through React Query with optimistic updates
- Form state handled by React Hook Form
- UI state (theme, mobile menu) managed locally with React hooks

**Design Philosophy:**
- Youth-oriented aesthetic inspired by Korean platforms (Toss, Karrot)
- Form-focused clarity drawing from productivity tools (Notion, Linear)
- Mobile-first responsive design
- Custom color palette with HSL values for theme flexibility

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for type-safe server code
- ESM (ES Modules) throughout the codebase
- Custom middleware for request logging and error handling
- Development-only Vite integration for HMR

**API Design:**
- RESTful endpoints under `/api` prefix
- JSON request/response format
- Session-based authentication for admin access (no user sessions for public forms)
- Dedicated routes for team recruitments and applications

**Build Process:**
- Client builds with Vite to `dist/public`
- Server builds with esbuild to `dist/index.js`
- Platform-agnostic bundle for Node.js deployment

### Data Storage Solutions

**Database:**
- PostgreSQL as the primary database (designed for Neon serverless)
- Drizzle ORM for type-safe database queries
- Schema-first approach with Zod validation integration
- WebSocket-based connection pooling for Neon

**Schema Design:**
- `admins` table: username/password authentication with bcrypt hashing
- `team_recruitments` table: stores team leader recruitment posts with array field for multiple recruitment categories
- `team_applications` table: stores individual applications to join teams
- UUID primary keys generated via PostgreSQL's `gen_random_uuid()`

**Migration Strategy:**
- Drizzle Kit for schema migrations
- Push-based deployment (`db:push` command)
- Schema definitions colocated in `shared/schema.ts` for client/server sharing

### Authentication and Authorization

**Admin Authentication:**
- bcrypt password hashing (10 rounds)
- Credential-based login (no session persistence shown in current implementation)
- Development seed script for initial admin creation
- Security warning: hardcoded credentials exist in seed script (development only)

**Public Access:**
- No authentication required for form submissions
- Form data validated with Zod schemas before database insertion

### External Dependencies

**Database Service:**
- Neon PostgreSQL (serverless PostgreSQL)
- WebSocket connection protocol for serverless environments
- SSL/TLS encryption for production connections
- Connection pooling with timeout configurations

**UI Component Library:**
- Radix UI primitives for accessible components
- Shadcn/ui configuration for theming
- Lucide React for iconography

**Font Delivery:**
- Pretendard Variable font via jsDelivr CDN
- Optimized for Korean/English bilingual content

**Development Tools:**
- Replit-specific plugins (cartographer, dev-banner, runtime-error-modal)
- Conditional loading based on environment

**Deployment Platform:**
- Render.com for production hosting
- Environment variable configuration for DATABASE_URL
- NODE_ENV-based behavior switching