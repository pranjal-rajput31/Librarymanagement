# Bookstore Application AI Assistant Guide

This document provides essential context for AI assistants working with this React + Vite bookstore application codebase.

## Project Overview

A modern bookstore application built with React and Vite, focusing on browsing and searching books. The application uses a component-based architecture with React Router for navigation.

### Tech Stack
- React 19.1
- Vite 7.1
- React Router DOM 6.28
- ESLint for code quality

## Key Architecture Patterns

### Component Structure
- Components are located in `src/components/`
- Each component is a standalone `.jsx` file
- Component styles are managed in `components/style.css`

### Data Management
- Book data is currently managed through `src/utilities/dummyData.js`
- The data structure for books follows this pattern:
```javascript
{
  id: number,
  title: string,
  author: string,
  category: string,
  description: string,
  cover: string
}
```

## Development Workflow

### Getting Started
```bash
npm install  # Install dependencies
npm run dev  # Start development server
```

### Available Scripts
- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run lint` - Run ESLint checks
- `npm run preview` - Preview production build

## Project Conventions

### Component Creation
1. Place new components in `src/components/`
2. Use PascalCase for component names
3. Export components as default exports
4. Use functional components with hooks

### State Management
- Use React hooks for local state management
- Currently using `useState` for component-level state

## Common Tasks

### Adding a New Book Category
1. Update the category options in the book data structure
2. Add corresponding filtering logic in the browse component

### Search Implementation
The search functionality should:
1. Support searching by both title and author
2. Be case-insensitive
3. Update results in real-time as user types

## File Organization
```
src/
  components/     # React components
  utilities/      # Shared utilities and data
  assets/         # Static assets
  App.jsx         # Root component
  main.jsx       # Application entry point
```

## Known Patterns
- Error handling page exists at `components/Errorpage.jsx`
- Book browsing logic is centralized in `components/BrowseBooks.jsx`
- Homepage component (`components/Homepage.jsx`) serves as the main landing page