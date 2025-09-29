# Overview

This is a full-stack web application for Navjawan Commando Security Services (NCSS), a professional security services company established in 2014. The application serves as a corporate website showcasing the company's security services, team, gallery, and contact information. Built with React and Express.js, it features a modern design with 3D animations, responsive layout, and comprehensive business presentation functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with single-page application (SPA) architecture
- **UI Components**: Radix UI primitives with shadcn/ui component system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **3D Graphics**: Three.js integration for interactive 3D animations in hero section
- **Form Handling**: React Hook Form with Zod schema validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with Express routes
- **File Processing**: Multer middleware for file uploads (gallery images)
- **Development**: Hot reload with Vite integration in development mode

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database serverless PostgreSQL
- **Migration Management**: Drizzle Kit for schema migrations
- **Storage Strategy**: In-memory storage interface with PostgreSQL implementation
- **Session Management**: PostgreSQL session store with connect-pg-simple

## Database Schema Design
- **Users Table**: Authentication with username/password (UUID primary keys)
- **Gallery Images Table**: File metadata storage with soft delete capability
- **Contact Messages Table**: Lead capture and inquiry management
- **Schema Validation**: Zod schemas for runtime type checking and API validation

## Authentication & Security
- **Session-based Authentication**: Express sessions with PostgreSQL storage
- **File Upload Security**: Multer with file type validation and size limits
- **Input Validation**: Zod schemas for all API endpoints
- **CORS Handling**: Configured for cross-origin requests

# External Dependencies

## Core Technologies
- **React Ecosystem**: React 18, React DOM, TanStack Query for state management
- **Backend Framework**: Express.js with TypeScript support
- **Database**: PostgreSQL via Neon Database serverless platform
- **ORM**: Drizzle ORM with Drizzle Kit for migrations

## UI & Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling Framework**: Tailwind CSS with PostCSS processing
- **Icons**: Lucide React icon library
- **Fonts**: Google Fonts (Poppins) via CDN

## Development Tools
- **Build Tool**: Vite with React plugin
- **Language**: TypeScript with strict configuration
- **Development Plugins**: Replit-specific plugins for development experience
- **Code Quality**: ESLint and Prettier (implicit via toolchain)

## 3D Graphics & Animation
- **3D Library**: Three.js via CDN for WebGL rendering
- **Animation**: Custom Three.js hooks for scene management
- **Performance**: Optimized rendering with requestAnimationFrame

## File Processing
- **Upload Handling**: Multer middleware for multipart form processing
- **Image Processing**: Support for JPEG, PNG, GIF, WebP formats
- **Storage**: Local file system storage with configurable upload directory

## Validation & Forms
- **Schema Validation**: Zod for runtime type checking
- **Form Management**: React Hook Form with Hookform Resolvers
- **API Validation**: Shared Zod schemas between frontend and backend