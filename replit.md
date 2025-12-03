# Guilherme Gomes - Personal Portfolio

## Overview

This is a personal portfolio website for Guilherme Gomes, designed as a sophisticated, editorial-style photography portfolio. The application showcases photography, personal moments, and travel experiences through an elegant, image-centric interface with generous whitespace and refined typography. Built with React, TypeScript, and modern web technologies, it features smooth animations, parallax effects, and a contact form with backend integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter (lightweight client-side routing library) for minimal routing needs - currently supports Home page and 404 fallback.

**UI Component Library**: shadcn/ui with Radix UI primitives, providing a comprehensive set of accessible, customizable components. The design system uses the "new-york" style variant with Tailwind CSS for styling.

**State Management**: 
- React Query (@tanstack/react-query) for server state management
- React Hook Form with Zod validation for form handling
- Local component state with React hooks

**Styling System**:
- Tailwind CSS with custom configuration extending the base theme
- CSS variables for theme customization (light mode configured)
- Custom font families: Playfair Display (serif, editorial) for headers and Inter (sans-serif) for body text
- Design system based on editorial/photography portfolio aesthetics with generous spacing

**Key Design Patterns**:
- **Component Composition**: Reusable UI components in `client/src/components/ui/`
- **Custom Hooks**: Separated concerns like `use-scroll-animation`, `use-toast`, `use-mobile`
- **Scroll Animations**: Intersection Observer-based animations for progressive content reveal
- **Parallax Effects**: Scroll-based transformations on hero section

**Page Structure**:
- Single-page application with smooth scroll navigation
- Sections: Hero (full viewport with background image), About, Gallery (image grid with lightbox), Contact (form), Footer
- Fixed navigation that transitions from transparent to solid on scroll
- Mobile-responsive with hamburger menu

### Backend Architecture

**Server Framework**: Express.js with TypeScript, running on Node.js.

**Development vs Production**:
- **Development**: Vite middleware integration with HMR (Hot Module Replacement)
- **Production**: Static file serving from pre-built dist directory

**API Structure**:
- RESTful endpoints under `/api` prefix
- Contact form submission: `POST /api/contact` - validates and stores contact messages
- Contact message retrieval: `GET /api/contact` - fetches all messages (admin purposes)

**Validation**: Zod schemas for runtime type validation of API requests (integrated with Drizzle ORM schemas).

**Storage Layer**: 
- Interface-based storage abstraction (`IStorage`)
- In-memory implementation (`MemStorage`) using JavaScript Maps for development/testing
- Designed for future database integration (PostgreSQL schema defined but not actively connected)

### Data Storage

**ORM**: Drizzle ORM configured for PostgreSQL dialect.

**Database Schema** (defined in `shared/schema.ts`):
- **users** table: id (UUID), username (unique), password
- **contact_messages** table: id (UUID), name, email, message, createdAt (timestamp)

**Schema Validation**: Drizzle-Zod integration for creating insert schemas with additional validation rules (min lengths, email format).

**Current Implementation**: In-memory storage (Map-based) - database is configured but not actively provisioned. The schema is ready for migration when a PostgreSQL database is added.

**Migration Strategy**: Drizzle Kit configured to generate migrations in `./migrations` directory from schema definitions.

### External Dependencies

**Third-Party Services**:
- **Fonts**: Google Fonts API for Playfair Display and Inter font families
- **No external APIs**: Currently self-contained without third-party API integrations

**UI Libraries**:
- Radix UI primitives (accordion, dialog, dropdown-menu, toast, etc.)
- Embla Carousel for potential carousel functionality
- Lucide React for icons

**Build & Development Tools**:
- Vite with React plugin
- TypeScript compiler
- Tailwind CSS with PostCSS and Autoprefixer
- Replit-specific plugins for development environment integration

**Deployment Considerations**:
- Environment variable `DATABASE_URL` required for database connection (currently throws error if not set)
- Build process: Vite builds client, esbuild bundles server
- Static assets served from `dist/public` in production

**Asset Management**: Images stored in `attached_assets` directory, imported directly into components with Vite's asset handling.