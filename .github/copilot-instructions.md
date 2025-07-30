# GitHub Copilot Instructions for KASCO Timetable Application

## Project Overview
KASCO is a modern React-based timetable and workforce management application built with TypeScript, Vite, and Tailwind CSS v4. The application provides an intuitive interface for managing academic schedules and staff information.

## Tech Stack
- **Framework**: React 19.1.0 with TypeScript
- **Build Tool**: Vite 6.3.5 with Hot Module Replacement
- **Styling**: Tailwind CSS v4.1.10 with @tailwindcss/vite plugin
- **Icons**: Lucide React (migrated from Material Icons)
- **Linting**: ESLint with TypeScript support
- **Package Manager**: npm

## Project Structure
```
src/
├── App.tsx                 # Main application with routing logic
├── main.tsx               # React entry point
├── index.css              # Global styles with custom color theme
├── vite-env.d.ts          # Vite type definitions
├── components/
│   ├── Sidebar.tsx        # Fixed navigation sidebar
│   ├── TimetableCalendar.tsx    # Calendar grid component
│   ├── TimetableEventDetails.tsx # Event details modal
│   └── TimetableFilter.tsx      # Filter interface
└── pages/
    ├── TimetablePage.tsx  # Main timetable interface
    └── WorkforcePage.tsx  # Staff management interface
```

## Architecture Patterns

### Component Design
- **Functional Components**: Use React functional components with hooks
- **TypeScript Interfaces**: Define clear prop interfaces for all components
- **Component Composition**: Build complex UIs from simple, reusable components
- **Event Handling**: Use callback props for parent-child communication

### State Management
- **Local State**: Use `useState` for component-specific state
- **Prop Drilling**: Pass state and handlers through props (no external state management)
- **Event Callbacks**: Use `onEventClick`, `onClose` patterns for component communication

### File Organization
- **Page Components**: Main application screens in `src/pages/`
- **Reusable Components**: Shared UI components in `src/components/`
- **Single Responsibility**: Each component has a clear, focused purpose

## Design System

### Color Theme
The application uses a custom color palette defined in `src/index.css` using CSS custom properties:

```css
@theme {
  /* Primary Colors */
  --color-primary: #2563eb;        /* Blue 600 */
  --color-primary-light: #3b82f6;  /* Blue 500 */
  --color-primary-dark: #1d4ed8;   /* Blue 700 */
  
  /* Secondary Colors */
  --color-secondary: #6366f1;      /* Indigo 500 */
  --color-secondary-light: #818cf8; /* Indigo 400 */
  --color-secondary-dark: #4f46e5; /* Indigo 600 */
  
  /* Accent Colors */
  --color-accent: #06b6d4;         /* Cyan 500 */
  --color-accent-light: #22d3ee;   /* Cyan 400 */
  
  /* Neutral Palette */
  --color-neutral-50 through --color-neutral-900 /* Gray scale */
  
  /* Semantic Colors */
  --color-success: #10b981;        /* Green 500 */
  --color-warning: #f59e0b;        /* Amber 500 */
  --color-error: #ef4444;          /* Red 500 */
  
  /* Surface Colors */
  --color-surface: #ffffff;        /* White surface */
  --color-background: #f8fafc;     /* Page background */
}
```

### Usage Guidelines
- **Primary**: Use for main actions, active states, and brand elements
- **Secondary**: Use for secondary actions and accent elements
- **Neutral**: Use for text, borders, and background variations
- **Semantic**: Use for success, warning, and error states

### Icon System
- **Library**: Lucide React icons exclusively
- **Sizing**: Use consistent sizes (16, 18, 20, 24px)
- **Semantic Usage**: Choose icons that clearly represent their function
- **Import Pattern**: `import { IconName } from "lucide-react"`

## Component Guidelines

### Sidebar Component
- **Fixed Position**: Uses `fixed` positioning with `h-screen`
- **Navigation State**: Manages active page highlighting
- **Icon Consistency**: All icons from Lucide React
- **Color Variables**: Uses custom color theme throughout

### Timetable Components
- **Calendar Grid**: 8-column layout (time + 7 days)
- **Time Range**: 8:00 AM - 4:00 PM business hours
- **Event Cards**: Compact design with icon, title, time, location
- **Responsive Design**: Horizontal scroll on small screens

### Event Details
- **Modal Pattern**: Overlay panel with close functionality
- **Gradient Header**: Modern styling with brand colors
- **Information Cards**: Structured data presentation with icons
- **Accessibility**: Proper button labeling and keyboard navigation

## Development Conventions

### TypeScript
- **Strict Mode**: Full TypeScript strict mode enabled
- **Interface Definitions**: Define props interfaces for all components
- **Type Safety**: No `any` types, prefer explicit typing
- **Import/Export**: Use named exports for components

### Component Structure
```tsx
interface ComponentProps {
  // Define all props with types
}

const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Component logic
  return (
    // JSX with proper styling
  );
};

export default Component;
```

### Styling Patterns
- **Tailwind Classes**: Use utility classes for all styling
- **Custom Variables**: Reference theme colors via CSS variables
- **Responsive Design**: Mobile-first approach with responsive utilities
- **Hover States**: Include interactive feedback for all clickable elements

### State Patterns
```tsx
// Simple state
const [state, setState] = useState<Type>(initialValue);

// Event handlers
const handleClick = (event: Event) => {
  // Handle event
};

// Conditional rendering
{condition && <Component />}
{condition ? <ComponentA /> : <ComponentB />}
```

## Build and Development

### Scripts
- `npm run dev` - Start development server with HMR
- `npm run build` - Production build with TypeScript compilation
- `npm run lint` - ESLint code quality check
- `npm run preview` - Preview production build locally

### Environment Configuration
- **Vite Config**: React plugin + Tailwind CSS plugin
- **TypeScript**: Strict configuration with bundler module resolution
- **ESLint**: React Hooks rules + TypeScript support

### File Imports
- **Absolute Paths**: Use relative imports for local files
- **Asset Imports**: Vite handles static asset imports
- **Type Imports**: Use `import type` for type-only imports

## Best Practices

### Code Quality
- **ESLint Compliance**: Follow all ESLint rules
- **Type Safety**: Maintain full TypeScript coverage
- **Component Purity**: Avoid side effects in render functions
- **Performance**: Use React best practices for re-renders

### Styling Guidelines
- **Consistent Spacing**: Use Tailwind spacing scale
- **Color Consistency**: Always use custom color variables
- **Responsive Design**: Test on multiple screen sizes
- **Accessibility**: Include proper ARIA labels and keyboard navigation

### Component Development
- **Single Responsibility**: Each component should have one clear purpose
- **Prop Validation**: Use TypeScript interfaces for all props
- **Event Handling**: Use callback patterns for parent-child communication
- **Error Boundaries**: Handle edge cases gracefully

## Common Patterns

### Modal/Overlay Pattern
```tsx
{selectedItem && (
  <DetailComponent
    item={selectedItem}
    onClose={() => setSelectedItem(null)}
  />
)}
```

### Active State Management
```tsx
className={`base-styles ${
  isActive 
    ? "active-styles" 
    : "inactive-styles"
}`}
```

### Icon Integration
```tsx
import { IconName } from "lucide-react";

<IconName size={20} className="text-primary" />
```

### Responsive Grid
```tsx
<div className="grid grid-cols-8 min-w-[800px]">
  {/* Grid content */}
</div>
```

## Troubleshooting

### Common Issues
1. **Tailwind v4 Syntax**: Use `@import "tailwindcss"` instead of `@tailwind` directives
2. **Icon Imports**: Always import from `lucide-react`, not material icons
3. **Color Variables**: Use CSS custom properties, not Tailwind color names
4. **Fixed Positioning**: Account for sidebar width (ml-64) in main content

### Debug Patterns
- **Console Logging**: Use for development debugging
- **TypeScript Errors**: Address all type errors before building
- **ESLint Warnings**: Fix all linting issues for consistency
- **Browser DevTools**: Use for layout and styling debugging

## Future Considerations

### Planned Features
- Sidebar minibar/collapse functionality
- Enhanced filtering and search capabilities
- Data persistence and API integration
- User authentication and authorization

### Scalability
- **Component Library**: Extract reusable components
- **State Management**: Consider Redux/Zustand for complex state
- **API Layer**: Implement proper data fetching patterns
- **Testing**: Add unit and integration tests

---

*This document should be updated as the project evolves. Always refer to the latest codebase for current implementation details.*
