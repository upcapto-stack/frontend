/**
 * CSS Variable Manager
 * Manages dynamic CSS variables for multi-tenant theming
 */
export class CSSVariableManager {
    constructor() { }
    static getInstance() {
        if (!this.instance) {
            this.instance = new CSSVariableManager();
        }
        return this.instance;
    }
    /**
     * Apply tenant theme by setting CSS variables
     */
    applyTheme(theme) {
        if (typeof document === 'undefined')
            return;
        const root = document.documentElement;
        // Apply color variables
        this.applyColors(root, theme.colors);
        // Apply typography
        this.applyTypography(root, theme.typography);
        // Apply custom CSS if provided
        if (theme.customCss) {
            this.injectCustomCSS(theme.customCss);
        }
        // Update branding
        this.updateBranding(theme.branding);
        // Store theme in localStorage for persistence
        this.saveThemeToStorage(theme);
    }
    applyColors(root, colors) {
        // Convert hex to HSL for better Tailwind compatibility
        Object.entries(colors).forEach(([key, value]) => {
            if (value) {
                const cssVar = `--color-${this.camelToKebab(key)}`;
                root.style.setProperty(cssVar, value);
                // Also set HSL version for Tailwind
                const hsl = this.hexToHSL(value);
                if (hsl) {
                    root.style.setProperty(`${cssVar}-hsl`, hsl);
                }
            }
        });
    }
    applyTypography(root, typography) {
        root.style.setProperty('--font-family', typography.fontFamily);
        if (typography.headingFont) {
            root.style.setProperty('--font-heading', typography.headingFont);
        }
        if (typography.fontSize) {
            Object.entries(typography.fontSize).forEach(([key, value]) => {
                if (value) {
                    root.style.setProperty(`--font-size-${key}`, value);
                }
            });
        }
    }
    injectCustomCSS(css) {
        const existingStyle = document.getElementById('tenant-custom-css');
        if (existingStyle) {
            existingStyle.textContent = css;
        }
        else {
            const style = document.createElement('style');
            style.id = 'tenant-custom-css';
            style.textContent = css;
            document.head.appendChild(style);
        }
    }
    updateBranding(branding) {
        // Update favicon
        this.updateFavicon(branding.faviconUrl);
        // Update document title
        document.title = branding.companyName;
        // Store logo URLs in data attributes for easy access
        document.documentElement.setAttribute('data-logo-url', branding.logoUrl);
        if (branding.logoLight) {
            document.documentElement.setAttribute('data-logo-light', branding.logoLight);
        }
        if (branding.logoDark) {
            document.documentElement.setAttribute('data-logo-dark', branding.logoDark);
        }
    }
    updateFavicon(url) {
        let favicon = document.querySelector('link[rel="icon"]');
        if (!favicon) {
            favicon = document.createElement('link');
            favicon.rel = 'icon';
            document.head.appendChild(favicon);
        }
        favicon.href = url;
    }
    /**
     * Remove all theme variables
     */
    removeTheme() {
        if (typeof document === 'undefined')
            return;
        const root = document.documentElement;
        const properties = [
            '--color-primary',
            '--color-primary-foreground',
            '--color-secondary',
            '--color-secondary-foreground',
            '--color-accent',
            '--color-accent-foreground',
            '--color-success',
            '--color-warning',
            '--color-error',
            '--color-info',
            '--color-background',
            '--color-foreground',
            '--color-muted',
            '--color-muted-foreground',
            '--color-border',
            '--color-input',
            '--color-ring',
            '--color-card',
            '--color-card-foreground',
            '--color-popover',
            '--color-popover-foreground',
            '--font-family',
            '--font-heading',
        ];
        properties.forEach(prop => root.style.removeProperty(prop));
        const customStyle = document.getElementById('tenant-custom-css');
        if (customStyle) {
            customStyle.remove();
        }
        localStorage.removeItem('tenantTheme');
    }
    /**
     * Save theme to localStorage
     */
    saveThemeToStorage(theme) {
        try {
            localStorage.setItem('tenantTheme', JSON.stringify(theme));
        }
        catch (error) {
            console.error('Failed to save theme to localStorage:', error);
        }
    }
    /**
     * Load theme from localStorage
     */
    loadThemeFromStorage() {
        try {
            const stored = localStorage.getItem('tenantTheme');
            return stored ? JSON.parse(stored) : null;
        }
        catch (error) {
            console.error('Failed to load theme from localStorage:', error);
            return null;
        }
    }
    /**
     * Convert camelCase to kebab-case
     */
    camelToKebab(str) {
        return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
    }
    /**
     * Convert HEX color to HSL
     */
    hexToHSL(hex) {
        try {
            // Remove # if present
            hex = hex.replace('#', '');
            // Convert to RGB
            const r = parseInt(hex.substring(0, 2), 16) / 255;
            const g = parseInt(hex.substring(2, 4), 16) / 255;
            const b = parseInt(hex.substring(4, 6), 16) / 255;
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            let h = 0, s = 0, l = (max + min) / 2;
            if (max !== min) {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r:
                        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                        break;
                    case g:
                        h = ((b - r) / d + 2) / 6;
                        break;
                    case b:
                        h = ((r - g) / d + 4) / 6;
                        break;
                }
            }
            h = Math.round(h * 360);
            s = Math.round(s * 100);
            l = Math.round(l * 100);
            return `${h} ${s}% ${l}%`;
        }
        catch (error) {
            console.error('Failed to convert HEX to HSL:', error);
            return null;
        }
    }
}
export const cssVariableManager = CSSVariableManager.getInstance();
