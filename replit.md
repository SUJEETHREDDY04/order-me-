# Overview

This is a full-stack food delivery application called "Order Me" built with React, TypeScript, Express.js, and PostgreSQL. The application allows users to browse restaurants, view menus, add items to a shopping cart, and place orders. It features Replit Auth for authentication, a modern UI built with shadcn/ui components, and a PostgreSQL database managed through Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript running in Vite development environment
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Routing**: Wouter for client-side routing with route protection based on authentication status
- **State Management**: 
  - React Query (TanStack Query) for server state management and API caching
  - Context API for shopping cart state management
  - Local component state for UI interactions
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Authentication**: Replit Auth with OpenID Connect (OIDC) integration
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful API with route-based organization
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Development**: Hot reloading with Vite integration for full-stack development

## Database Architecture
- **Database**: PostgreSQL with Neon serverless connection pooling
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Design**: Relational schema with the following main entities:
  - Users (Replit Auth integration)
  - Categories (restaurant categories)
  - Restaurants (with menu relationships)
  - Menu Categories and Menu Items (hierarchical menu structure)
  - Orders and Order Items (transaction tracking)
  - Sessions (authentication persistence)

## Key Design Patterns
- **Monorepo Structure**: Shared schema and types between client and server via `/shared` directory
- **Route Protection**: Authentication middleware protecting API endpoints and frontend routes
- **State Synchronization**: Optimistic updates with React Query for better user experience
- **Error Boundaries**: Comprehensive error handling with user-friendly error messages
- **Responsive Design**: Mobile-first approach with responsive breakpoints

# External Dependencies

## Core Technologies
- **React**: Frontend framework with hooks and context
- **Express.js**: Backend web framework
- **TypeScript**: Type safety across the entire stack
- **Vite**: Build tool and development server
- **Drizzle ORM**: Database ORM with schema management

## UI and Styling
- **Radix UI**: Accessible component primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **shadcn/ui**: Pre-built component library

## Database and Authentication
- **PostgreSQL**: Primary database via Neon serverless
- **Replit Auth**: Authentication service with OIDC
- **connect-pg-simple**: PostgreSQL session store

## Development and Build
- **ESBuild**: Server-side bundling for production
- **PostCSS**: CSS processing with Autoprefixer
- **React Hook Form**: Form management with validation
- **Zod**: Runtime type validation and schema validation

## State Management
- **TanStack React Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing

## Additional Utilities
- **date-fns**: Date manipulation and formatting
- **clsx/class-variance-authority**: Conditional className utilities
- **memoizee**: Function memoization for performance optimization