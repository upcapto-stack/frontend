# 🎨 THEME IMPLEMENTATION GUIDE - STEP BY STEP

## Quick Setup (15 Minutes)

### Step 1: Update Shell Layout

**File:** `packages/shell/app/layout.tsx`

```typescript
import { ThemeProvider } from '@etelios/shared/themes';
import '@etelios/shared/themes/globals.css';

export default function RootLayout({ children }: { children: React.Node }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Step 2: Update Tailwind Config

**File:** `tailwind.config.js` (in all packages)

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          foreground: 'var(--color-primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)',
          foreground: 'var(--color-secondary-foreground)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          foreground: 'var(--color-accent-foreground)',
        },
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        muted: {
          DEFAULT: 'var(--color-muted)',
          foreground: 'var(--color-muted-foreground)',
        },
        border: 'var(--color-border)',
        input: 'var(--color-input)',
        ring: 'var(--color-ring)',
        card: {
          DEFAULT: 'var(--color-card)',
          foreground: 'var(--color-card-foreground)',
        },
      },
      fontFamily: {
        sans: ['var(--font-family)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

### Step 3: Create Global CSS

**File:** `packages/shared/src/themes/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Default theme colors */
  --color-primary: #3B82F6;
  --color-primary-foreground: #FFFFFF;
  --color-secondary: #8B5CF6;
  --color-secondary-foreground: #FFFFFF;
  --color-accent: #F59E0B;
  --color-accent-foreground: #FFFFFF;
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --color-info: #3B82F6;
  --color-background: #FFFFFF;
  --color-foreground: #0F172A;
  --color-muted: #F1F5F9;
  --color-muted-foreground: #64748B;
  --color-border: #E2E8F0;
  --color-input: #E2E8F0;
  --color-ring: #3B82F6;
  --color-card: #FFFFFF;
  --color-card-foreground: #0F172A;
  
  /* Typography */
  --font-family: Inter, system-ui, sans-serif;
  --font-heading: Inter, system-ui, sans-serif;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  :root {
    --color-background: #0F172A;
    --color-foreground: #F8FAFC;
    --color-muted: #1E293B;
    --color-muted-foreground: #94A3B8;
    --color-border: #334155;
    --color-card: #1E293B;
    --color-card-foreground: #F8FAFC;
  }
}
```

### Step 4: Use Theme in Components

```typescript
import { useTheme, useThemeColors, useThemeBranding } from '@etelios/shared/themes';

function MyComponent() {
  const { theme } = useTheme();
  const colors = useThemeColors();
  const branding = useThemeBranding();

  return (
    <div className="bg-primary text-primary-foreground p-4">
      <img src={branding.logoUrl} alt={branding.companyName} />
      <h1>{branding.companyName}</h1>
      <p style={{ color: colors.accent }}>Custom colored text</p>
    </div>
  );
}
```

### Step 5: Backend API Implementation

**File:** `backend/routes/themes.js` (Example for Node.js/Express)

```javascript
const express = require('express');
const router = express.Router();
const Theme = require('../models/Theme');
const multer = require('multer');
const path = require('path');

// Configure file upload
const storage = multer.diskStorage({
  destination: './uploads/logos/',
  filename: (req, file, cb) => {
    cb(null, `${req.body.tenantId}-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });

// Get tenant theme
router.get('/:tenantId', async (req, res) => {
  try {
    let theme = await Theme.findOne({ tenantId: req.params.tenantId });
    
    if (!theme) {
      // Return default theme if not found
      theme = await Theme.findOne({ tenantId: 'default' });
    }
    
    res.json(theme);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch theme' });
  }
});

// Update tenant theme (Super Admin only)
router.put('/:tenantId', authenticate, authorize(['super_admin']), async (req, res) => {
  try {
    const theme = await Theme.findOneAndUpdate(
      { tenantId: req.params.tenantId },
      { $set: req.body },
      { new: true, upsert: true }
    );
    
    res.json(theme);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update theme' });
  }
});

// Upload logo
router.post('/upload-logo', authenticate, authorize(['super_admin']), upload.single('logo'), async (req, res) => {
  try {
    const logoUrl = `/uploads/logos/${req.file.filename}`;
    res.json({ logoUrl });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload logo' });
  }
});

// Reset theme to default
router.post('/:tenantId/reset', authenticate, authorize(['super_admin']), async (req, res) => {
  try {
    const defaultTheme = await Theme.findOne({ tenantId: 'default' });
    const theme = await Theme.findOneAndUpdate(
      { tenantId: req.params.tenantId },
      { $set: defaultTheme.toObject() },
      { new: true }
    );
    
    res.json(theme);
  } catch (error) {
    res.status(500).json({ error: 'Failed to reset theme' });
  }
});

module.exports = router;
```

**Database Schema (MongoDB):**

```javascript
const themeSchema = new mongoose.Schema({
  tenantId: { type: String, required: true, unique: true },
  tenantName: String,
  colors: {
    primary: String,
    primaryForeground: String,
    secondary: String,
    secondaryForeground: String,
    accent: String,
    accentForeground: String,
    success: String,
    warning: String,
    error: String,
    info: String,
    background: String,
    foreground: String,
    muted: String,
    mutedForeground: String,
    border: String,
    input: String,
    ring: String,
    card: String,
    cardForeground: String,
  },
  branding: {
    logoUrl: String,
    logoLight: String,
    logoDark: String,
    faviconUrl: String,
    companyName: String,
    tagline: String,
  },
  typography: {
    fontFamily: String,
    headingFont: String,
  },
  customCss: String,
}, { timestamps: true });

module.exports = mongoose.model('Theme', themeSchema);
```

---

## 🚀 Usage Examples

### 1. Access Theme Anywhere

```typescript
import { useTheme } from '@etelios/shared/themes';

function Header() {
  const { theme } = useTheme();
  
  return (
    <header className="bg-background border-b border-border">
      <img src={theme.branding.logoUrl} alt={theme.branding.companyName} />
      <h1 className="text-foreground">{theme.branding.companyName}</h1>
    </header>
  );
}
```

### 2. Update Theme from Code

```typescript
import { useTheme } from '@etelios/shared/themes';

function ColorPicker() {
  const { updateTheme } = useTheme();
  
  const changePrimaryColor = async (color: string) => {
    await updateTheme({
      colors: { primary: color }
    });
  };
  
  return (
    <input 
      type="color" 
      onChange={(e) => changePrimaryColor(e.target.value)} 
    />
  );
}
```

### 3. Logo Component

```typescript
import { useThemeBranding } from '@etelios/shared/themes';

function Logo() {
  const branding = useThemeBranding();
  
  return (
    <img 
      src={branding.logoUrl} 
      alt={branding.companyName}
      className="h-10"
    />
  );
}
```

---

## 🎯 Super Admin Access

**URL:** `http://localhost:3006/theme-manager`

**Features:**
- Change all colors with color pickers
- Upload logos (main, light, dark, favicon)
- Select from preset themes
- Live preview
- Save & reset functionality
- Auto-sync across all micro-frontends

---

## ✅ Benefits

1. **Centralized Control** - One place to manage all themes
2. **Real-time Updates** - Changes apply instantly across all MFEs
3. **Cross-Tab Sync** - Multiple browser tabs stay in sync
4. **Persistent** - Themes cached in localStorage
5. **Flexible** - Supports colors, logos, fonts, custom CSS
6. **Scalable** - Works with unlimited tenants
7. **Easy Integration** - Just wrap with ThemeProvider

---

## 📝 Checklist

- [ ] Install dependencies in shared package
- [ ] Create theme files in packages/shared
- [ ] Update Shell layout with ThemeProvider
- [ ] Update Tailwind config in all packages
- [ ] Create backend API endpoints
- [ ] Set up database schema
- [ ] Configure file upload for logos
- [ ] Test theme manager UI
- [ ] Test cross-MFE theme synchronization
- [ ] Deploy to production

---

**Your multi-tenant theming system is ready! 🎉**


