# Prepadoo Academy - Educational Platform

## Overview

Prepadoo Academy is a full-stack educational mentoring platform built by Raghuveer Pasapula, offering SAT coaching, essay review, resume building, career guidance, and admission counseling services. The platform serves as both a marketing website for prospective students and an administrative dashboard for managing content, leads, and payments.

**Tech Stack:**
- Frontend: React + TypeScript with Vite
- Backend: Express.js with TypeScript
- Database: PostgreSQL with Drizzle ORM
- UI: Radix UI components with Tailwind CSS (shadcn/ui)
- Payments: Razorpay integration
- Session Management: express-session with PostgreSQL store

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Component Structure:**
- **Pages**: Route-based page components (`/client/src/pages/`) for public-facing pages (Home, About, Services, etc.) and admin pages (Login, Dashboard)
- **Shared Components**: Reusable UI components (`/client/src/components/`) including Header, Footer, and admin-specific managers
  - **BrandLogo**: Global logo component with automatic error handling and SVG fallback (graduation cap icon)
- **UI Library**: shadcn/ui components (`/client/src/components/ui/`) built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system following Aceternity UI principles
  - Custom color palette: White, Orange, Purple theme
  - Typography: Inter/DM Sans (primary), Playfair Display/Lora (secondary)
  - Design focus: Professional, trust-building, educational clarity
  - **Brand Assets**: Complete Prepadoo Academy logo with graduation cap, open book, and tagline at `/attached_assets/Screenshot 2025-11-01 204805_1762019908515.png`
  - **Image Error Handling**: Global BrandLogo component with automatic fallback to SVG graduation cap icon on load failure
  - **Logo Sizing Strategy**: Consistent sizing across platform - Header: 60px, Footer: 80px, Admin Dashboard: 42px, Admin Login: 100px

**State Management:**
- TanStack Query (React Query) for server state management
- React Hook Form with Zod validation for form handling
- Session-based authentication for admin users

**Routing:**
- Wouter for client-side routing (lightweight alternative to React Router)
- Public routes: Home, About, Services, Workshops, Admissions, Testimonials, Blog, Contact, Payment
- Admin routes: Login, Dashboard (protected)

### Backend Architecture

**API Structure:**
- RESTful API built with Express.js
- Route handlers in `/server/routes.ts`
- Storage abstraction layer in `/server/storage.ts` for database operations
- Session-based authentication using express-session with PostgreSQL store

**Key API Endpoints:**
- `/api/homepage` - Homepage content management
- `/api/services` - Service offerings CRUD
- `/api/blogs` - Blog posts management
- `/api/testimonials` - Student testimonials
- `/api/contacts` - Contact form submissions and lead management
- `/api/payments` - Payment creation and verification (Razorpay)
- `/api/admin/*` - Admin authentication and management

**Authentication:**
- Admin login with bcrypt password hashing
- Session-based authentication (no JWT)
- Admin credentials stored in `admins` table

### Data Storage

**Database Schema** (`/shared/schema.ts`):
- **admins**: Admin user accounts with email/password
- **homepageContent**: Editable homepage sections (hero, about, stats)
- **services**: Service offerings with title, description, icon, featured flag, ordering
- **blogs**: Blog posts with content, category, featured flag, published status
- **testimonials**: Student testimonials with ratings, achievements, featured flag
- **contacts**: Contact form submissions with status tracking (new/contacted/closed)
- **payments**: Payment records with Razorpay integration (order ID, payment ID, status)

**ORM:**
- Drizzle ORM for type-safe database queries
- PostgreSQL via Neon serverless driver with WebSocket support
- Migration management via drizzle-kit

**Design Rationale:**
- Single-table content management allows easy admin editing of homepage
- Status tracking on contacts enables lead pipeline management
- Featured flags on services/blogs/testimonials enable homepage curation
- Order fields allow manual sorting of content

### External Dependencies

**Payment Processing:**
- **Razorpay**: Indian payment gateway for course/service payments
- Server-side order creation with amount verification
- Client-side Razorpay checkout modal
- Payment verification via signature validation using HMAC-SHA256
- Payment plans: SAT Prep (₹499), Essay Review (₹299), Admission Mentorship (₹799)

**Email Service:**
- **Nodemailer**: Email notifications for contact form submissions and payment confirmations
- Configured for SMTP (production) or Ethereal Email (development/testing)
- Environment variables: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

**Database:**
- **Neon PostgreSQL**: Serverless PostgreSQL database
- Connection string via `DATABASE_URL` environment variable
- WebSocket connection using `ws` package for serverless compatibility

**UI Components:**
- **Radix UI**: Headless UI primitives for accessibility
- **shadcn/ui**: Pre-built component library with Tailwind CSS
- **Lucide React**: Icon library
- **Aceternity UI**: Design language for educational platform aesthetics

**Development Tools:**
- **Vite**: Fast build tool and dev server
- **TypeScript**: Type safety across frontend and backend
- **Replit plugins**: Runtime error overlay, cartographer, dev banner (development only)

**Session Storage:**
- **connect-pg-simple**: PostgreSQL session store for express-session
- Sessions persisted to database for scalability