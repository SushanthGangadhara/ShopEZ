# Overview

This is a full-stack e-commerce application called "ShopHub" built with a modern tech stack. The application features a React frontend with TypeScript, an Express.js backend, and integrates with Stripe for payments. It includes product browsing, cart management, order processing, and an admin panel for product management. The app uses shadcn/ui components for a polished interface and implements a comprehensive shopping experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form validation
- **Styling**: Tailwind CSS with CSS variables for theming, supporting both light and dark modes

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: Session-based cart management using localStorage on frontend
- **API Design**: RESTful API endpoints for products, cart operations, and order management

## Database Schema
- **Users**: Basic user authentication with username/password
- **Products**: Complete product catalog with pricing, categories, stock, and ratings
- **Cart Items**: Session-based shopping cart with product references
- **Orders**: Order management with customer details and status tracking
- **Order Items**: Individual items within orders for order history

## Authentication & Authorization
- **Session Management**: Simple session-based authentication without complex user management
- **Cart Sessions**: Anonymous cart sessions using browser localStorage
- **Admin Access**: Basic admin functionality for product management (no role-based access control)

## Payment Processing
- **Stripe Integration**: Full Stripe payment processing with React Stripe.js components
- **Payment Flow**: Secure checkout process with payment intent creation and confirmation
- **Order Management**: Integration between payment success and order creation

## Development Setup
- **Build System**: Vite for fast development and optimized production builds
- **Database Migrations**: Drizzle Kit for database schema management
- **Environment Configuration**: Environment variables for database URL and Stripe keys
- **Development Tools**: ESBuild for server bundling, TypeScript for type checking

# External Dependencies

## Core Framework Dependencies
- **@vitejs/plugin-react**: React support for Vite build system
- **wouter**: Lightweight client-side routing library
- **@tanstack/react-query**: Server state management and data fetching

## Database & ORM
- **drizzle-orm**: Type-safe ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-kit**: Database migration and schema management tool

## Payment Processing
- **@stripe/stripe-js**: Stripe JavaScript SDK for payment processing
- **@stripe/react-stripe-js**: React components for Stripe integration
- **stripe**: Server-side Stripe SDK for backend payment handling

## UI Component Library
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional className utility

## Form & Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library

## Development & Build Tools
- **typescript**: Static type checking
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast JavaScript bundler for production server build
- **postcss**: CSS processing tool
- **autoprefixer**: CSS vendor prefix automation