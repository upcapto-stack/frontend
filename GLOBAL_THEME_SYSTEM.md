# 🌙 Global Theme System Documentation

## Overview

The Global Theme System provides a unified day/night theme toggle that works across all microservices in the Etelios ERP system. Users can switch between light and dark modes from any microservice, and the theme change will be synchronized across all open tabs and microservices.

## 🚀 Features

- **Unified Theme Control**: Single theme toggle controls all microservices
- **Real-time Synchronization**: Theme changes are instantly propagated across all open tabs
- **Persistent Storage**: Theme preference is saved and restored across sessions
- **System Theme Support**: Automatically detects and follows system theme preferences
- **Smooth Transitions**: Beautiful animations and transitions between themes
- **Accessibility**: Proper ARIA labels and keyboard navigation support

## 🏗️ Architecture

### Core Components

1. **GlobalThemeProvider**: Context provider that manages theme state
2. **GlobalThemeToggle**: Reusable theme toggle button component
3. **Theme Broadcasting**: PostMessage API for cross-microservice communication
4. **Local Storage**: Persistent theme storage across sessions

### Communication Flow

```
Shell App (Theme Change) 
    ↓
Broadcast via postMessage
    ↓
All Microservices receive message
    ↓
Apply theme to document
    ↓
Update UI components
```

## 📁 File Structure

```
packages/
├── shell/
│   ├── contexts/ThemeContext.tsx          # Enhanced shell theme context
│   ├── components/ui/ThemeToggle.tsx      # Shell theme toggle
│   └── components/layout/Navbar.tsx       # Navbar with theme toggle
├── shared/
│   ├── src/hooks/useGlobalTheme.ts       # Shared theme hook
│   └── src/components/GlobalThemeToggle.tsx # Shared toggle component
└── [microservice]-mfe/
    ├── components/
    │   ├── GlobalThemeProvider.tsx       # Microservice theme provider
    │   └── GlobalThemeToggle.tsx         # Microservice theme toggle
    └── app/layout.tsx                     # Layout with theme provider
```

## 🔧 Implementation

### 1. Shell Application (Main Theme Controller)

The shell application acts as the primary theme controller:

```tsx
// Enhanced theme context with broadcasting
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const broadcastThemeChange = (newTheme: Theme) => {
    const themeData = {
      type: 'THEME_CHANGE',
      theme: newTheme,
      resolvedTheme: newTheme === 'system' 
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : newTheme
    }
    
    // Broadcast to all microservices
    window.postMessage(themeData, '*')
    localStorage.setItem('global-theme', JSON.stringify(themeData))
  }
}
```

### 2. Microservice Integration

Each microservice listens for theme changes:

```tsx
// Listen for theme changes from shell or other microservices
const handleMessage = (event: MessageEvent) => {
  if (event.data?.type === 'THEME_CHANGE') {
    setThemeState(event.data.theme)
    setResolvedTheme(event.data.resolvedTheme)
    
    // Apply theme to document
    const root = document.documentElement
    if (event.data.resolvedTheme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }
}
```

### 3. Theme Toggle Component

Enhanced theme toggle with visual feedback:

```tsx
export function SimpleGlobalThemeToggle({ className = '' }: { className?: string }) {
  const { toggleTheme, resolvedTheme, isMounted } = useGlobalTheme()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={`h-10 w-10 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110 active:scale-95 ${className}`}
      aria-label={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
    >
      {resolvedTheme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </Button>
  )
}
```

## 🎨 Theme Configuration

### Tailwind CSS Configuration

All microservices use the same Tailwind configuration with `darkMode: 'class'`:

```js
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Theme-aware color palette
        background: "var(--background)",
        foreground: "var(--foreground)",
        // ... other colors
      }
    }
  }
}
```

### CSS Variables

Theme-specific CSS variables for consistent styling:

```css
:root {
  --background: #ffffff;
  --foreground: #000000;
}

.dark {
  --background: #1a1a1a;
  --foreground: #ffffff;
}
```

## 🧪 Testing

### Manual Testing

1. Open the test page: `test-global-theme.html`
2. Click the theme toggle button
3. Verify theme changes across all open microservices
4. Check theme persistence after page refresh

### Automated Testing

```bash
# Run the setup script to configure all microservices
node setup-global-theme.js

# Start all microservices
npm run dev:all
```

## 🚀 Usage

### Adding Theme Toggle to Pages

```tsx
import { SimpleGlobalThemeToggle } from '@/components/GlobalThemeToggle'

export default function MyPage() {
  return (
    <div>
      <header>
        <SimpleGlobalThemeToggle />
      </header>
      {/* Page content */}
    </div>
  )
}
```

### Using Theme in Components

```tsx
import { useGlobalTheme } from '@/components/GlobalThemeProvider'

export function MyComponent() {
  const { isDarkMode, resolvedTheme } = useGlobalTheme()
  
  return (
    <div className={`p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      Current theme: {resolvedTheme}
    </div>
  )
}
```

## 🔄 Theme Synchronization

### How It Works

1. **User clicks theme toggle** in any microservice
2. **Theme change is broadcast** via `window.postMessage()`
3. **All microservices receive** the theme change message
4. **Theme is applied** to the document element
5. **UI components update** automatically via CSS classes

### Message Format

```typescript
interface ThemeMessage {
  type: 'THEME_CHANGE'
  theme: 'light' | 'dark' | 'system'
  resolvedTheme: 'light' | 'dark'
}
```

## 📱 Responsive Design

The theme system works seamlessly across all device sizes:

- **Mobile**: Compact theme toggle in navbar
- **Tablet**: Enhanced theme toggle with labels
- **Desktop**: Full theme selector with options

## 🎯 Benefits

1. **Consistent User Experience**: Same theme across all modules
2. **Reduced Cognitive Load**: Users don't need to set theme for each module
3. **Accessibility**: Better support for users with visual preferences
4. **Modern UI**: Dark mode support for reduced eye strain
5. **Professional Look**: Unified branding across all microservices

## 🔧 Troubleshooting

### Common Issues

1. **Theme not syncing**: Check if microservices are running on correct ports
2. **Theme not persisting**: Verify localStorage is enabled
3. **Styling issues**: Ensure Tailwind dark mode classes are applied correctly

### Debug Mode

Enable debug logging by adding to browser console:

```javascript
localStorage.setItem('theme-debug', 'true')
```

## 🚀 Future Enhancements

- **Theme Customization**: Allow users to create custom themes
- **Auto Theme**: Automatic theme switching based on time of day
- **Theme Presets**: Pre-defined theme collections
- **Accessibility Themes**: High contrast and color-blind friendly themes

## 📞 Support

For issues or questions about the theme system:

1. Check the test page: `test-global-theme.html`
2. Verify all microservices are running
3. Check browser console for errors
4. Ensure localStorage is enabled

---

**🎉 The Global Theme System is now fully implemented and ready to use!**

Users can now switch between day and night themes from the navbar, and the theme will be synchronized across all microservices and pages in real-time.
