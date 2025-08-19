# Tantack CRM Sample

A modern CRM (Customer Relationship Management) application built with React, TypeScript, and Vite. This application provides client management, user hierarchy visualization, and authentication features with a clean, responsive UI.

## Features

- **Authentication System**: Login, signup, and password reset functionality
- **Client Management**: View, filter, and manage client information
- **User Hierarchy**: Visualize organizational structure
- **Internationalization**: Support for multiple languages (English, Ukrainian)
- **Responsive Design**: Works on desktop and mobile devices
- **Theme Support**: Light and dark mode with system preference detection

## Core Technologies

### Frontend
- **React 19**: Latest version of the React library
- **TypeScript**: For type safety and better developer experience
- **Vite**: Fast build tool and development server
- **TailwindCSS**: Utility-first CSS framework
- **Shadcn UI**: High-quality UI components built with Radix UI and Tailwind

### State Management & Data Fetching
- **Zustand**: Simple state management
- **TanStack Query**: Data fetching, caching, and state management
- **TanStack Router**: Type-safe routing with file-based routes

### Form Handling & Validation
- **React Hook Form**: Performant form management
- **Zod**: Schema validation

## Project Structure

```
src/
├── api/            # API clients and endpoints
├── components/     # UI components
├── constants/      # Application constants
├── hooks/          # Custom React hooks
├── i18n/           # Internationalization setup
├── lib/            # Utility functions
├── queries/        # React Query hooks
├── routes/         # Application routes
├── store/          # Zustand state stores
├── types/          # TypeScript type definitions
└── validation/     # Form and data validation schemas
```

## Requirements

- Node.js 22+
- npm 10+

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file with your configuration
# VITE_API_URL should point to your backend API
```

### Development

```bash
# Start the development server
npm run dev
```

### Build

```bash
# Build for production
npm run build
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter check
npm run lint

# Run linter and fix issues
npm run lint:fix

# Run prettier check
npm run prettier

# Run prettier and fix formatting
npm run prettier:fix

# Run type check
npm run typecheck
```

## Browser Support

The application supports all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary and confidential. Unauthorized copying, transferring, or reproduction of the contents of this project, via any medium, is strictly prohibited.
