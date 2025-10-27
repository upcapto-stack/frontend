# 📱 Responsive Design & Theme System Guide

## Overview

This guide covers the comprehensive responsive design system and light/dark theme implementation for the Etelios ERP system. The system is built with mobile-first approach and supports all screen sizes from mobile to desktop.

## 🎯 Key Features

- **Mobile-First Design**: Optimized for mobile devices with progressive enhancement
- **Responsive Breakpoints**: 7 breakpoints from xs (475px) to 3xl (1920px)
- **Light/Dark Theme**: Complete theme system with manual toggle and system preference detection
- **Accessibility**: High contrast mode, reduced motion, and screen reader support
- **Performance**: Optimized for fast loading and smooth animations

## 📐 Responsive Breakpoints

```typescript
const breakpoints = {
  xs: 475,    // Extra small devices
  sm: 640,    // Small devices
  md: 768,    // Medium devices (tablets)
  lg: 1024,   // Large devices (laptops)
  xl: 1280,   // Extra large devices
  '2xl': 1536, // 2X large devices
  '3xl': 1920  // 3X large devices
}
```

## 🎨 Theme System

### Light Theme
- **Background**: White (#ffffff)
- **Text**: Dark gray (#0f172a)
- **Borders**: Light gray (#e2e8f0)
- **Cards**: White with subtle shadows

### Dark Theme
- **Background**: Dark gray (#0f172a)
- **Text**: Light gray (#f8fafc)
- **Borders**: Dark gray (#334155)
- **Cards**: Dark gray (#1e293b)

## 🧩 Component System

### 1. ResponsiveContainer
Main container component with responsive padding and max-width.

```tsx
import ResponsiveContainer from '@/components/ui/ResponsiveContainer'

<ResponsiveContainer size="lg" padding="md">
  <YourContent />
</ResponsiveContainer>
```

### 2. ResponsiveGrid
Grid system with responsive columns.

```tsx
import { ResponsiveGrid } from '@/components/ui/ResponsiveContainer'

<ResponsiveGrid cols={3} gap="md">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</ResponsiveGrid>
```

### 3. ResponsiveLayout
Main layout component with sidebar and navigation.

```tsx
import ResponsiveLayout from '@/components/layout/ResponsiveLayout'

<ResponsiveLayout 
  title="Dashboard"
  description="Your business overview"
>
  <YourContent />
</ResponsiveLayout>
```

### 4. Theme Toggle
Theme switching component.

```tsx
import { SimpleThemeToggle } from '@/components/ui/ThemeToggle'

<SimpleThemeToggle />
```

## 📱 Mobile Navigation

### Sidebar Behavior
- **Desktop**: Always visible sidebar
- **Tablet**: Collapsible sidebar
- **Mobile**: Overlay sidebar with backdrop

### Navigation Menu
- **Desktop**: Horizontal navigation
- **Mobile**: Hamburger menu with dropdown

## 🎯 Responsive Utilities

### CSS Classes
```css
/* Responsive Grid */
.responsive-grid { @apply grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4; }

/* Responsive Text */
.responsive-text-lg { @apply text-lg sm:text-xl; }

/* Responsive Spacing */
.responsive-p { @apply p-4 sm:p-6 lg:p-8; }
```

### Tailwind Classes
```tsx
// Responsive classes
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  <div className="p-4 sm:p-6 lg:p-8">
    <h1 className="text-xl sm:text-2xl lg:text-3xl">
      Responsive Title
    </h1>
  </div>
</div>
```

## 🎨 Theme Implementation

### Theme Context
```tsx
import { useTheme } from '@/contexts/ThemeContext'

function MyComponent() {
  const { theme, setTheme, toggleTheme, resolvedTheme } = useTheme()
  
  return (
    <button onClick={toggleTheme}>
      Switch to {resolvedTheme === 'light' ? 'dark' : 'light'} mode
    </button>
  )
}
```

### Theme Variables
```css
:root {
  --background: #ffffff;
  --foreground: #0f172a;
  --card: #ffffff;
  --border: #e2e8f0;
}

.dark {
  --background: #0f172a;
  --foreground: #f8fafc;
  --card: #1e293b;
  --border: #334155;
}
```

## 📊 Responsive Hooks

### useResponsive
```tsx
import { useResponsive } from '@/hooks/useResponsive'

function MyComponent() {
  const { isMobile, isTablet, isDesktop, screenSize } = useResponsive()
  
  return (
    <div>
      {isMobile && <MobileView />}
      {isTablet && <TabletView />}
      {isDesktop && <DesktopView />}
    </div>
  )
}
```

### useResponsiveValue
```tsx
import { useResponsiveValue } from '@/hooks/useResponsive'

function MyComponent() {
  const columns = useResponsiveValue({
    xs: 1,
    sm: 2,
    md: 3,
    lg: 4
  }, 2)
  
  return <Grid columns={columns} />
}
```

## 🎯 Best Practices

### 1. Mobile-First Approach
```tsx
// ✅ Good: Start with mobile styles
<div className="p-4 sm:p-6 lg:p-8">
  <h1 className="text-lg sm:text-xl lg:text-2xl">
    Title
  </h1>
</div>

// ❌ Bad: Desktop-first approach
<div className="p-8 lg:p-4">
  <h1 className="text-2xl lg:text-lg">
    Title
  </h1>
</div>
```

### 2. Responsive Images
```tsx
<img 
  src="/image.jpg"
  alt="Description"
  className="w-full h-auto object-cover"
  loading="lazy"
/>
```

### 3. Touch-Friendly Buttons
```tsx
<button className="min-h-[44px] min-w-[44px] p-3">
  Touch Target
</button>
```

### 4. Accessible Forms
```tsx
<label htmlFor="email" className="block text-sm font-medium">
  Email Address
</label>
<input
  id="email"
  type="email"
  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
  required
/>
```

## 🎨 Theme Customization

### Custom Theme Colors
```css
:root {
  --primary: #3b82f6;
  --secondary: #64748b;
  --accent: #d946ef;
  --success: #22c55e;
  --warning: #f59e0b;
  --error: #ef4444;
}
```

### Custom Breakpoints
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      }
    }
  }
}
```

## 🧪 Testing Responsiveness

### 1. Browser DevTools
- Use Chrome DevTools device emulation
- Test all breakpoints (xs, sm, md, lg, xl, 2xl, 3xl)
- Check both portrait and landscape orientations

### 2. Real Device Testing
- Test on actual mobile devices
- Check touch interactions
- Verify performance on slower devices

### 3. Accessibility Testing
- Use screen readers
- Test keyboard navigation
- Check color contrast ratios

## 🚀 Performance Optimization

### 1. Lazy Loading
```tsx
import { lazy, Suspense } from 'react'

const HeavyComponent = lazy(() => import('./HeavyComponent'))

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyComponent />
    </Suspense>
  )
}
```

### 2. Responsive Images
```tsx
<picture>
  <source media="(min-width: 768px)" srcSet="/large-image.jpg" />
  <source media="(min-width: 480px)" srcSet="/medium-image.jpg" />
  <img src="/small-image.jpg" alt="Description" />
</picture>
```

### 3. CSS Optimization
```css
/* Use CSS custom properties for theming */
.card {
  background: var(--card);
  color: var(--foreground);
  border: 1px solid var(--border);
}
```

## 📱 Mobile-Specific Features

### 1. Touch Gestures
```tsx
import { useSwipe } from '@/hooks/useSwipe'

function SwipeableCard() {
  const { onTouchStart, onTouchMove, onTouchEnd } = useSwipe({
    onSwipeLeft: () => console.log('Swiped left'),
    onSwipeRight: () => console.log('Swiped right')
  })
  
  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      Swipe me!
    </div>
  )
}
```

### 2. Mobile Navigation
```tsx
function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        <Menu className="h-6 w-6" />
      </button>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="bg-white w-80 h-full">
            <button onClick={() => setIsOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
```

## 🎯 Common Patterns

### 1. Responsive Cards
```tsx
function ResponsiveCard({ title, content }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">
        {content}
      </p>
    </div>
  )
}
```

### 2. Responsive Tables
```tsx
function ResponsiveTable({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Name
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((item) => (
            <tr key={item.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                {item.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

### 3. Responsive Forms
```tsx
function ResponsiveForm() {
  return (
    <form className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="First Name"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
        <input
          type="text"
          placeholder="Last Name"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
      </div>
    </form>
  )
}
```

## 🎨 Theme Switching

### Automatic Theme Detection
```tsx
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('system')
  
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
```

### Manual Theme Toggle
```tsx
function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="p-2 rounded-md bg-gray-100 dark:bg-gray-800"
    >
      {theme === 'light' ? <MoonIcon /> : <SunIcon />}
    </button>
  )
}
```

## 🎯 Conclusion

This responsive design system provides:

- **Complete Mobile Support**: All components work perfectly on mobile devices
- **Flexible Theme System**: Light and dark themes with manual toggle
- **Accessibility**: High contrast, reduced motion, and screen reader support
- **Performance**: Optimized for fast loading and smooth animations
- **Developer Experience**: Easy-to-use components and hooks

The system is designed to scale from mobile phones to large desktop displays while maintaining excellent user experience across all devices.
