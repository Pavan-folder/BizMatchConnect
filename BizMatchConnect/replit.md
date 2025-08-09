# DealMatch - Business Acquisition Platform

## Overview

DealMatch is a modern digital platform that connects business buyers and sellers for acquisitions, using a Bumble-inspired approach where sellers initiate contact with buyers. The platform features separate onboarding flows for buyers and sellers, a card-based matching system, and an AI-powered deal flow management system to maximize transaction completion rates.

The application is built as a full-stack TypeScript web application with a React frontend and Express.js backend, designed to streamline the business acquisition process through intuitive user interfaces and intelligent automation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Form Handling**: React Hook Form with Zod for validation and type safety

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Storage**: In-memory storage with interface for future database integration
- **API Design**: RESTful API structure with /api prefix routing
- **Development**: Hot reload with Vite integration and custom error handling

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema**: Comprehensive schema including users, buyer profiles, seller profiles, and matches tables
- **Migrations**: Drizzle Kit for schema management and migrations

### Key Data Models
- **Users**: Core user information with role-based type (buyer/seller)
- **Buyer Profiles**: Detailed buyer information including budget, industries, experience, and deal preferences
- **Seller Profiles**: Business information including revenue, industry, location, and sale details
- **Matches**: Relationship tracking between buyers and sellers with status management

### UI/UX Architecture
- **Component Structure**: Modular component architecture with separate UI components and business logic
- **Design System**: Consistent theming with CSS custom properties and gradient utilities
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

### Business Logic Components
- **Onboarding Flows**: Multi-step forms for buyer and seller registration with progress tracking
- **Matching System**: Card-based interface for profile browsing and matching decisions
- **Deal Flow Management**: Comprehensive deal tracking with AI-powered document analysis
- **AI Integration**: Document analyzer and summarizer for financial due diligence

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver for database connectivity
- **drizzle-orm** & **drizzle-zod**: Type-safe ORM with Zod integration for schema validation
- **@tanstack/react-query**: Server state management and data fetching
- **wouter**: Lightweight routing library for React applications

### UI and Styling Dependencies
- **@radix-ui/***: Complete set of accessible UI primitives including dialogs, dropdowns, forms
- **tailwindcss**: Utility-first CSS framework with PostCSS integration
- **class-variance-authority**: Type-safe component variants for consistent styling
- **embla-carousel-react**: Touch-friendly carousel component for profile browsing

### Development and Build Dependencies
- **vite**: Fast build tool and development server with React plugin support
- **tsx**: TypeScript execution engine for Node.js development
- **esbuild**: Fast bundler for production builds
- **@replit/vite-plugin-***: Replit-specific plugins for development environment integration

### Utility Dependencies
- **date-fns**: Date manipulation and formatting utilities
- **clsx** & **tailwind-merge**: Conditional CSS class handling and optimization
- **nanoid**: Secure URL-safe unique ID generation for entities

### Session and Security Dependencies
- **connect-pg-simple**: PostgreSQL-based session store for Express sessions
- **express.json()** & **express.urlencoded()**: Built-in Express middleware for request parsing