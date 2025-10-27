# 🎨 MULTI-TENANT THEMING SYSTEM FOR MICRO-FRONTENDS

## 📋 Overview

This guide explains how to implement a **centralized theming system** where:
- ✅ Super Admin can customize themes for each tenant
- ✅ Changes apply across ALL micro-frontends instantly
- ✅ Supports colors, logos, fonts, and branding
- ✅ Themes stored in database and loaded dynamically
- ✅ CSS variables for real-time updates

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   SUPER ADMIN PANEL                      │
│              (Theme Configuration UI)                    │
│  - Change Colors                                         │
│  - Upload Logos                                          │
│  - Set Fonts                                             │
│  - Configure Branding                                    │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  THEME API SERVICE                       │
│              (Backend - Theme Storage)                   │
│  - Store tenant themes in DB                            │
│  - Serve theme configurations                           │
│  - Handle logo uploads                                  │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                SHARED THEME LIBRARY                      │
│           (packages/shared/themes/)                      │
│  - Theme Provider                                        │
│  - Theme Hooks                                          │
│  - CSS Variable Manager                                 │
└─────────────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────────┐
│              ALL MICRO-FRONTENDS                        │
│  Shell │ CRM │ HRMS │ Inventory │ Financial │ etc.    │
│  - Consume shared theme                                │
│  - Apply CSS variables                                 │
│  - Update in real-time                                 │
└───────────────────────────────────────────────────────┘
```

---

## 📁 File Structure

```
packages/
├── shared/
│   ├── src/
│   │   ├── themes/
│   │   │   ├── ThemeProvider.tsx        ← Main provider
│   │   │   ├── ThemeContext.tsx         ← Theme context
│   │   │   ├── useTheme.ts              ← Theme hook
│   │   │   ├── themeService.ts          ← API service
│   │   │   ├── defaultTheme.ts          ← Default theme
│   │   │   └── types.ts                 ← Type definitions
│   │   └── utils/
│   │       └── cssVariables.ts          ← CSS variable manager
│   └── package.json
│
├── shell/
│   └── app/
│       └── layout.tsx                    ← Wrap with ThemeProvider
│
├── admin-mfe/
│   └── app/
│       └── theme-manager/
│           └── page.tsx                  ← Super Admin UI
│
└── [other MFEs]/
    └── (use shared theme automatically)
```

---

## 🔧 Implementation

### Step 1: Theme Type Definitions

**File:** `packages/shared/src/themes/types.ts`

```typescript
export interface TenantTheme {
  tenantId: string;
  tenantName: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
  };
  branding: {
    logoUrl: string;
    faviconUrl: string;
    companyName: string;
    tagline?: string;
  };
  typography: {
    fontFamily: string;
    headingFont?: string;
  };
  customCss?: string;
}

export interface ThemeContextValue {
  theme: TenantTheme;
  isLoading: boolean;
  updateTheme: (theme: Partial<TenantTheme>) => Promise<void>;
  resetTheme: () => Promise<void>;
  applyTheme: (theme: TenantTheme) => void;
}
```

---

### Step 2: Default Theme Configuration

**File:** `packages/shared/src/themes/defaultTheme.ts`

```typescript
import { TenantTheme } from './types';

export const defaultTheme: TenantTheme = {
  tenantId: 'default',
  tenantName: 'Etelios ERP',
  colors: {
    primary: '#3B82F6',      // Blue
    secondary: '#8B5CF6',    // Purple
    accent: '#F59E0B',       // Amber
    success: '#10B981',      // Green
    warning: '#F59E0B',      // Amber
    error: '#EF4444',        // Red
    info: '#3B82F6',         // Blue
    background: '#FFFFFF',   // White
    foreground: '#0F172A',   // Slate 900
    muted: '#F1F5F9',        // Slate 100
    border: '#E2E8F0',       // Slate 200
  },
  branding: {
    logoUrl: '/logo-default.png',
    faviconUrl: '/favicon.ico',
    companyName: 'Etelios ERP',
    tagline: 'Enterprise Resource Planning',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    headingFont: 'Inter, system-ui, sans-serif',
  },
};
```

---

### Step 3: CSS Variable Manager

**File:** `packages/shared/src/utils/cssVariables.ts`

```typescript
import { TenantTheme } from '../themes/types';

export class CSSVariableManager {
  private static instance: CSSVariableManager;

  private constructor() {}

  static getInstance(): CSSVariableManager {
    if (!this.instance) {
      this.instance = new CSSVariableManager();
    }
    return this.instance;
  }

  applyTheme(theme: TenantTheme): void {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;

    // Apply color variables
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    // Apply typography
    root.style.setProperty('--font-family', theme.typography.fontFamily);
    if (theme.typography.headingFont) {
      root.style.setProperty('--font-heading', theme.typography.headingFont);
    }

    // Apply custom CSS if provided
    if (theme.customCss) {
      this.injectCustomCSS(theme.customCss);
    }

    // Update favicon
    this.updateFavicon(theme.branding.faviconUrl);

    // Update document title
    document.title = theme.branding.companyName;
  }

  private injectCustomCSS(css: string): void {
    const existingStyle = document.getElementById('tenant-custom-css');
    if (existingStyle) {
      existingStyle.textContent = css;
    } else {
      const style = document.createElement('style');
      style.id = 'tenant-custom-css';
      style.textContent = css;
      document.head.appendChild(style);
    }
  }

  private updateFavicon(url: string): void {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (favicon) {
      favicon.href = url;
    }
  }

  removeTheme(): void {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    const properties = [
      '--color-primary',
      '--color-secondary',
      '--color-accent',
      '--color-success',
      '--color-warning',
      '--color-error',
      '--color-info',
      '--color-background',
      '--color-foreground',
      '--color-muted',
      '--color-border',
      '--font-family',
      '--font-heading',
    ];

    properties.forEach(prop => root.style.removeProperty(prop));

    const customStyle = document.getElementById('tenant-custom-css');
    if (customStyle) {
      customStyle.remove();
    }
  }
}
```

---

### Step 4: Theme API Service

**File:** `packages/shared/src/themes/themeService.ts`

```typescript
import { TenantTheme } from './types';

export class ThemeService {
  private baseUrl: string;

  constructor(baseUrl: string = process.env.NEXT_PUBLIC_API_URL || '') {
    this.baseUrl = baseUrl;
  }

  /**
   * Fetch tenant theme by tenant ID
   */
  async getTenantTheme(tenantId: string): Promise<TenantTheme> {
    const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch tenant theme');
    }
    return response.json();
  }

  /**
   * Update tenant theme (Super Admin only)
   */
  async updateTenantTheme(
    tenantId: string,
    theme: Partial<TenantTheme>
  ): Promise<TenantTheme> {
    const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.getAuthToken()}`,
      },
      body: JSON.stringify(theme),
    });

    if (!response.ok) {
      throw new Error('Failed to update tenant theme');
    }
    return response.json();
  }

  /**
   * Upload logo (Super Admin only)
   */
  async uploadLogo(tenantId: string, file: File): Promise<string> {
    const formData = new FormData();
    formData.append('logo', file);
    formData.append('tenantId', tenantId);

    const response = await fetch(`${this.baseUrl}/api/themes/upload-logo`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.getAuthToken()}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload logo');
    }

    const data = await response.json();
    return data.logoUrl;
  }

  /**
   * Reset tenant theme to default
   */
  async resetTenantTheme(tenantId: string): Promise<TenantTheme> {
    const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}/reset`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.getAuthToken()}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to reset tenant theme');
    }
    return response.json();
  }

  private getAuthToken(): string {
    // Get token from localStorage or cookie
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken') || '';
    }
    return '';
  }
}

export const themeService = new ThemeService();
```

---

### Step 5: Theme Context & Provider

**File:** `packages/shared/src/themes/ThemeContext.tsx`

```typescript
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { TenantTheme, ThemeContextValue } from './types';
import { defaultTheme } from './defaultTheme';
import { themeService } from './themeService';
import { CSSVariableManager } from '../utils/cssVariables';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  tenantId?: string;
  initialTheme?: TenantTheme;
}

export function ThemeProvider({ children, tenantId, initialTheme }: ThemeProviderProps) {
  const [theme, setTheme] = useState<TenantTheme>(initialTheme || defaultTheme);
  const [isLoading, setIsLoading] = useState(true);
  const cssManager = CSSVariableManager.getInstance();

  useEffect(() => {
    loadTenantTheme();
  }, [tenantId]);

  const loadTenantTheme = async () => {
    try {
      setIsLoading(true);
      
      // Get tenant ID from localStorage if not provided
      const currentTenantId = tenantId || localStorage.getItem('tenantId') || 'default';
      
      // Fetch theme from API
      const fetchedTheme = await themeService.getTenantTheme(currentTenantId);
      
      setTheme(fetchedTheme);
      cssManager.applyTheme(fetchedTheme);
    } catch (error) {
      console.error('Failed to load tenant theme:', error);
      // Fallback to default theme
      setTheme(defaultTheme);
      cssManager.applyTheme(defaultTheme);
    } finally {
      setIsLoading(false);
    }
  };

  const updateTheme = async (updates: Partial<TenantTheme>) => {
    try {
      const tenantId = theme.tenantId;
      const updatedTheme = await themeService.updateTenantTheme(tenantId, updates);
      
      setTheme(updatedTheme);
      cssManager.applyTheme(updatedTheme);
      
      // Notify other micro-frontends about theme change
      window.dispatchEvent(new CustomEvent('theme-updated', { detail: updatedTheme }));
    } catch (error) {
      console.error('Failed to update theme:', error);
      throw error;
    }
  };

  const resetTheme = async () => {
    try {
      const tenantId = theme.tenantId;
      const resetTheme = await themeService.resetTenantTheme(tenantId);
      
      setTheme(resetTheme);
      cssManager.applyTheme(resetTheme);
      
      window.dispatchEvent(new CustomEvent('theme-updated', { detail: resetTheme }));
    } catch (error) {
      console.error('Failed to reset theme:', error);
      throw error;
    }
  };

  const applyTheme = (newTheme: TenantTheme) => {
    setTheme(newTheme);
    cssManager.applyTheme(newTheme);
  };

  // Listen for theme updates from other MFEs
  useEffect(() => {
    const handleThemeUpdate = (event: CustomEvent) => {
      setTheme(event.detail);
      cssManager.applyTheme(event.detail);
    };

    window.addEventListener('theme-updated', handleThemeUpdate as EventListener);
    
    return () => {
      window.removeEventListener('theme-updated', handleThemeUpdate as EventListener);
    };
  }, []);

  const value: ThemeContextValue = {
    theme,
    isLoading,
    updateTheme,
    resetTheme,
    applyTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
```

---

### Step 6: Global CSS with Variables

**File:** `packages/shared/src/themes/globals.css`

```css
/* Base CSS Variables - Will be overridden by tenant themes */
:root {
  /* Colors */
  --color-primary: #3B82F6;
  --color-secondary: #8B5CF6;
  --color-accent: #F59E0B;
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --color-info: #3B82F6;
  --color-background: #FFFFFF;
  --color-foreground: #0F172A;
  --color-muted: #F1F5F9;
  --color-border: #E2E8F0;

  /* Typography */
  --font-family: Inter, system-ui, sans-serif;
  --font-heading: Inter, system-ui, sans-serif;
}

/* Apply theme colors */
.bg-primary {
  background-color: var(--color-primary);
}

.text-primary {
  color: var(--color-primary);
}

.border-primary {
  border-color: var(--color-primary);
}

.bg-secondary {
  background-color: var(--color-secondary);
}

.text-secondary {
  color: var(--color-secondary);
}

/* Repeat for all color variations */
.bg-accent { background-color: var(--color-accent); }
.text-accent { color: var(--color-accent); }
.bg-success { background-color: var(--color-success); }
.text-success { color: var(--color-success); }
.bg-error { background-color: var(--color-error); }
.text-error { color: var(--color-error); }
.bg-warning { background-color: var(--color-warning); }
.text-warning { color: var(--color-warning); }

/* Buttons with theme colors */
.btn-primary {
  background-color: var(--color-primary);
  color: white;
}

.btn-primary:hover {
  opacity: 0.9;
}

/* Update Tailwind config to use CSS variables */
```

---

## 📄 Complete Implementation Files

Check the next sections for:
1. Shell Layout Integration
2. Super Admin Theme Manager UI
3. Tailwind Configuration
4. Backend API Structure
5. Real-time Theme Sync

---

**Continue to Implementation Part 2...**


