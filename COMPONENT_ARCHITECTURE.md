# KASCO Components Architecture - Small & Modular Design

## Overview

This project has been successfully refactored to use small, modular, and reusable components while maintaining full responsive design. The architecture follows modern React best practices with a focus on component composition and reusability.

## 🧩 Component Structure

### 📁 **UI Components** (`src/components/ui/`)
These are the foundational building blocks - small, focused, and highly reusable:

#### `Button.tsx`
- **Purpose**: Consistent button styling across the app
- **Features**: Multiple variants (primary, secondary, success, neutral, danger), sizes, with optional icons
- **Responsive**: Adapts text size and padding for different screen sizes
- **Props**: `variant`, `size`, `icon`, `fullWidth`, `disabled`

#### `IconButton.tsx`
- **Purpose**: Icon-only buttons for toolbars and mobile layouts
- **Features**: Multiple variants (primary, neutral, ghost)
- **Responsive**: Consistent touch targets for mobile
- **Props**: `icon`, `variant`, `size`, `aria-label`

#### `StatusIndicator.tsx`
- **Purpose**: Visual status indicators for availability, event states
- **Features**: Different statuses (available, unavailable, ongoing, past, upcoming)
- **Responsive**: Scales appropriately with optional labels
- **Props**: `status`, `size`, `showLabel`

#### `SearchBar.tsx`
- **Purpose**: Consistent search input with icon
- **Features**: Integrated search icon, focus states
- **Responsive**: Adapts placeholder and sizing
- **Props**: `value`, `onChange`, `placeholder`, `autoFocus`

### 📁 **Layout Components** (`src/components/layout/`)
Smart container components that handle layout and navigation:

#### `PageHeader.tsx`
- **Purpose**: Standardized page header with search, menu, and actions
- **Features**: Responsive menu button, desktop/mobile search toggle, action buttons
- **Responsive**: Collapses to mobile-friendly layout with drawer menu
- **Props**: `title`, `onMenuClick`, `searchValue`, `onSearchChange`, `rightActions`

#### `BottomSheet.tsx`
- **Purpose**: Mobile-first modal presentation
- **Features**: Slide-up animation, drag handle, overlay
- **Responsive**: Only appears on mobile, with proper safe areas
- **Props**: `isOpen`, `onClose`, `title`, `children`

#### `SidebarBrand.tsx`
- **Purpose**: Logo and branding in sidebar
- **Features**: Minimized and expanded states
- **Responsive**: Adapts logo size based on sidebar state
- **Props**: `isMinimized`

#### `SidebarItem.tsx`
- **Purpose**: Individual navigation items
- **Features**: Active states, tooltips when minimized
- **Responsive**: Icon-only on minimized, full text on expanded
- **Props**: `icon`, `label`, `isActive`, `isMinimized`, `onClick`

### 📁 **Calendar Components** (`src/components/calendar/`)
Specialized components for timetable functionality:

#### `CalendarHeader.tsx`
- **Purpose**: Days header with current day highlighting
- **Features**: Dynamic date calculation, current day indicator
- **Responsive**: Scrollable on mobile, maintains sticky positioning
- **Props**: `days`, `currentDayIndex`

#### `CalendarGrid.tsx`
- **Purpose**: Main calendar layout with time slots
- **Features**: Event positioning, time indicators, scroll synchronization
- **Responsive**: Horizontal scroll on mobile, maintains aspect ratios
- **Props**: `events`, `onEventClick`

#### `EventCard.tsx`
- **Purpose**: Individual event display within calendar
- **Features**: Progress indicators, state management (past/ongoing/upcoming)
- **Responsive**: Adjusts content based on event duration
- **Props**: `event`, `onClick`, `eventState`, `progress`, `isShortEvent`

#### `TimeSlot.tsx`
- **Purpose**: Individual time slot with events overlay
- **Features**: Time indicator positioning, event stacking
- **Responsive**: Maintains touch targets and readability
- **Props**: `hourIndex`, `events`, `currentTime`, `isToday`, `onEventClick`

### 📁 **Workforce Components** (`src/components/workforce/`)
Staff management specific components:

#### `StaffCard.tsx`
- **Purpose**: Mobile card view for staff members
- **Features**: Status indicator, truncated text, touch-friendly
- **Responsive**: Optimized for mobile touch interfaces
- **Props**: `staff`, `onClick`

#### `StaffRow.tsx`
- **Purpose**: Desktop table row for staff display
- **Features**: Email links, status indicators, hover states
- **Responsive**: Hidden on mobile, desktop-optimized
- **Props**: `staff`, `onClick`

#### `StaffDetails.tsx`
- **Purpose**: Detailed staff information view
- **Features**: Contact information, status, formatted layout
- **Responsive**: Used in bottom sheet on mobile, modal on desktop
- **Props**: `staff`, `onClose`

## 🎯 **Design Principles Maintained**

### ✅ **Responsive Design**
- **Mobile-first approach**: All components start with mobile design
- **Breakpoint consistency**: Uses `sm:`, `lg:` prefixes throughout
- **Touch-friendly**: Proper touch targets (minimum 44px)
- **Adaptive layouts**: Components change behavior based on screen size

### ✅ **Accessibility**
- **ARIA labels**: All interactive elements have proper labels
- **Keyboard navigation**: Full keyboard support
- **Color contrast**: Maintains accessibility standards
- **Screen reader support**: Semantic HTML structure

### ✅ **Performance**
- **Component composition**: Small, focused components
- **Minimal re-renders**: Proper prop drilling and state management
- **Lazy loading**: Only import what's needed
- **Optimized bundles**: Tree-shakeable exports

### ✅ **Maintainability**
- **Single responsibility**: Each component has one clear purpose
- **Consistent API**: Similar prop patterns across components
- **Type safety**: Full TypeScript support
- **Easy testing**: Small, isolated components

## 📱 **Responsive Behavior Examples**

### Header Component
```tsx
// Desktop: Full search bar, text buttons
<SearchBar className="hidden lg:block w-[60%]" />
<Button icon={Filter}>Filter</Button>

// Mobile: Icon button, toggle search
<IconButton icon={Menu} className="lg:hidden" />
<IconButton icon={Filter} className="sm:hidden" />
```

### Navigation
```tsx
// Desktop: Full sidebar with text
<SidebarItem icon={Calendar} label="Timetable" isMinimized={false} />

// Mobile: Bottom sheet modal
<BottomSheet isOpen={selectedStaff} onClose={handleClose} />
```

### Data Display
```tsx
// Desktop: Table layout
<div className="hidden lg:block">
  <StaffRow staff={member} onClick={handleClick} />
</div>

// Mobile: Card layout
<div className="lg:hidden">
  <StaffCard staff={member} onClick={handleClick} />
</div>
```

## 🚀 **Usage Examples**

### Creating a New Page Header
```tsx
<PageHeader
  title="My Page"
  onMenuClick={handleMenuToggle}
  searchValue={searchTerm}
  onSearchChange={setSearchTerm}
  rightActions={
    <Button icon={Plus} variant="primary">
      Add New
    </Button>
  }
/>
```

### Building a Status List
```tsx
{items.map(item => (
  <div key={item.id} className="flex items-center gap-3">
    <StatusIndicator 
      status={item.available ? 'available' : 'unavailable'} 
      showLabel 
    />
    <span>{item.name}</span>
  </div>
))}
```

### Mobile Modal Pattern
```tsx
<BottomSheet isOpen={showDetails} onClose={() => setShowDetails(false)}>
  <StaffDetails staff={selectedStaff} onClose={() => setShowDetails(false)} />
</BottomSheet>
```

## 🔧 **Benefits Achieved**

1. **Reduced Code Duplication**: Common UI patterns are now reusable components
2. **Consistent Design**: All buttons, inputs, and layouts follow the same patterns
3. **Easier Maintenance**: Changes to UI can be made in one place
4. **Better Testing**: Small components are easier to test in isolation
5. **Improved Performance**: Smaller bundle sizes due to tree-shaking
6. **Enhanced Developer Experience**: Clear component APIs and TypeScript support
7. **Responsive by Design**: Mobile-first approach ensures good mobile experience
8. **Accessibility**: Built-in accessibility features across all components

## 📦 **Component Exports**

All components are exported from `src/components/index.ts` for easy importing:

```tsx
import {
  Button,
  IconButton,
  StatusIndicator,
  SearchBar,
  PageHeader,
  BottomSheet,
  CalendarGrid,
  EventCard,
  StaffCard,
  StaffDetails
} from '../components';
```

This modular architecture ensures that the KASCO application is maintainable, scalable, and provides an excellent user experience across all device types while preserving the original responsive design philosophy.
