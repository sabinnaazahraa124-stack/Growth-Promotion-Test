# GPT Scientific Calculator

## Overview

This is a Growth Promotion Test (GPT) scientific calculator application designed for laboratory microorganism analysis. The application provides a modern, React-based interface for calculating GPT percentages with scientific precision and real-time validation. It features a comprehensive UI for selecting different microorganisms and performing precise calculations used in microbiology laboratory settings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **State Management**: React hooks for local state, TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture  
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Development**: Hot reloading with Vite integration in development mode
- **Build Process**: esbuild for production builds with platform-specific bundling

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema Management**: Drizzle migrations in `/migrations` directory
- **Session Storage**: PostgreSQL session store using connect-pg-simple

### Authentication and Authorization
- **Architecture**: Session-based authentication prepared in storage interface
- **User Model**: Basic user schema with username/password authentication ready for implementation
- **Storage Interface**: Abstract storage pattern allowing for both in-memory (development) and PostgreSQL (production) implementations

### Development Environment
- **Monorepo Structure**: Shared code in `/shared`, client in `/client`, server in `/server`
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared modules
- **Path Aliases**: Configured aliases for clean imports (@/, @shared/, @assets/)
- **Hot Reloading**: Vite integration with Express for seamless development experience

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle Kit**: Database migration and schema management tools

### UI Component Libraries
- **Radix UI**: Headless, accessible component primitives for complex UI elements
- **Lucide React**: Consistent icon system for the application interface
- **Embla Carousel**: Touch-friendly carousel components for data presentation

### Development Tools
- **Vite**: Fast build tool with HMR and optimized production builds
- **TanStack React Query**: Server state synchronization with caching and background updates
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema validation

### Styling and Design System
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Class Variance Authority**: Type-safe variant management for component styling
- **shadcn/ui**: Pre-built accessible components following design system patterns

### Replit Integration
- **Development Banner**: Replit development environment integration
- **Runtime Error Overlay**: Enhanced error reporting in development
- **Cartographer Plugin**: Development tooling for Replit environment