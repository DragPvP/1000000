# PEPEWUFF Token Presale Platform

## Overview

This is a full-stack web application for a cryptocurrency token presale platform called PEPEWUFF. The application provides a modern, responsive interface for users to participate in token presales by connecting their crypto wallets and purchasing tokens with various cryptocurrencies (ETH, USDT, SOL, BNB). The platform features real-time presale data, countdown timers, token calculations, and referral code functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: Comprehensive component library built on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with custom 3D design system and CSS variables for theming
- **State Management**: React Query (@tanstack/react-query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Wallet Integration**: Reown AppKit (formerly WalletConnect v2) with Wagmi for multi-chain wallet connectivity

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: TSX for TypeScript execution in development
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Storage**: Dual storage pattern with in-memory storage (MemStorage) and database persistence
- **API Design**: RESTful API with structured error handling and request logging

### Database Design
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema**: Shared schema definitions between client and server
- **Tables**: Users, presale data, transactions, and referral codes with proper relationships
- **Migration**: Drizzle Kit for database migrations and schema management

### Wallet Integration
- **Multi-chain Support**: Ethereum mainnet, Arbitrum, Polygon, and BSC networks
- **Wallet Providers**: Support for major wallet providers through Reown AppKit
- **Transaction Handling**: Real-time transaction status tracking and confirmation
- **Balance Queries**: Live wallet balance fetching and display

### Security & Data Flow
- **Type Safety**: End-to-end TypeScript with shared schema validation using Zod
- **Input Validation**: Server-side validation for all API endpoints
- **Session Management**: Express sessions with PostgreSQL session store
- **Environment Configuration**: Secure handling of sensitive configuration via environment variables

### Development & Deployment
- **Build Process**: Vite for frontend bundling, esbuild for server compilation
- **Development Tools**: Hot module replacement, error overlays, and TypeScript checking
- **Code Organization**: Monorepo structure with shared types and utilities
- **Asset Management**: Static asset serving with proper caching strategies

## External Dependencies

### Blockchain & Wallet Services
- **Reown (WalletConnect)**: Primary wallet connection service requiring project ID from dashboard.reown.com
- **Wagmi**: Ethereum wallet integration library for React applications
- **Viem**: Low-level Ethereum library for blockchain interactions
- **Neon Database**: Serverless PostgreSQL database hosting

### UI & Development
- **Radix UI**: Unstyled, accessible UI component primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Form state management with validation

### Database & ORM
- **Drizzle ORM**: Type-safe ORM for PostgreSQL operations
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Zod**: Schema validation library for runtime type checking

### Build & Development Tools
- **Vite**: Frontend build tool with React plugin
- **TSX**: TypeScript execution for server development
- **ESBuild**: Fast JavaScript/TypeScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

### Testing & Quality
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development debugging tools (conditional)