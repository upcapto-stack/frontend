import { defaultTheme } from './defaultTheme';
/**
 * Theme Service
 * Handles API calls for tenant theme management
 */
export class ThemeService {
    constructor(baseUrl) {
        this.baseUrl = baseUrl || process.env.NEXT_PUBLIC_API_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net';
    }
    /**
     * Fetch tenant theme by tenant ID
     */
    async getTenantTheme(tenantId) {
        try {
            const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}`, {
                method: 'GET',
                headers: this.getHeaders(),
            });
            if (!response.ok) {
                console.warn(`Failed to fetch theme for tenant ${tenantId}, using default`);
                return defaultTheme;
            }
            return await response.json();
        }
        catch (error) {
            console.error('Error fetching tenant theme:', error);
            return defaultTheme;
        }
    }
    /**
     * Update tenant theme (Super Admin only)
     */
    async updateTenantTheme(tenantId, theme) {
        const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(theme),
        });
        if (!response.ok) {
            throw new Error(`Failed to update tenant theme: ${response.statusText}`);
        }
        return await response.json();
    }
    /**
     * Create new tenant theme
     */
    async createTenantTheme(theme) {
        const response = await fetch(`${this.baseUrl}/api/themes`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(theme),
        });
        if (!response.ok) {
            throw new Error(`Failed to create tenant theme: ${response.statusText}`);
        }
        return await response.json();
    }
    /**
     * Upload logo (Super Admin only)
     */
    async uploadLogo(tenantId, file, type = 'main') {
        const formData = new FormData();
        formData.append('logo', file);
        formData.append('tenantId', tenantId);
        formData.append('type', type);
        const response = await fetch(`${this.baseUrl}/api/themes/upload-logo`, {
            method: 'POST',
            headers: {
                Authorization: this.getAuthToken(),
            },
            body: formData,
        });
        if (!response.ok) {
            throw new Error(`Failed to upload logo: ${response.statusText}`);
        }
        const data = await response.json();
        return data.logoUrl;
    }
    /**
     * Upload background image
     */
    async uploadBackground(tenantId, file, type) {
        const formData = new FormData();
        formData.append('background', file);
        formData.append('tenantId', tenantId);
        formData.append('type', type);
        const response = await fetch(`${this.baseUrl}/api/themes/upload-background`, {
            method: 'POST',
            headers: {
                Authorization: this.getAuthToken(),
            },
            body: formData,
        });
        if (!response.ok) {
            throw new Error(`Failed to upload background: ${response.statusText}`);
        }
        const data = await response.json();
        return data.backgroundUrl;
    }
    /**
     * Reset tenant theme to default
     */
    async resetTenantTheme(tenantId) {
        const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}/reset`, {
            method: 'POST',
            headers: this.getHeaders(),
        });
        if (!response.ok) {
            throw new Error(`Failed to reset tenant theme: ${response.statusText}`);
        }
        return await response.json();
    }
    /**
     * Get all tenant themes (Super Admin only)
     */
    async getAllTenantThemes() {
        const response = await fetch(`${this.baseUrl}/api/themes`, {
            method: 'GET',
            headers: this.getHeaders(),
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch all themes: ${response.statusText}`);
        }
        return await response.json();
    }
    /**
     * Delete tenant theme
     */
    async deleteTenantTheme(tenantId) {
        const response = await fetch(`${this.baseUrl}/api/themes/${tenantId}`, {
            method: 'DELETE',
            headers: this.getHeaders(),
        });
        if (!response.ok) {
            throw new Error(`Failed to delete tenant theme: ${response.statusText}`);
        }
    }
    /**
     * Get request headers with auth token
     */
    getHeaders() {
        return {
            'Content-Type': 'application/json',
            Authorization: this.getAuthToken(),
        };
    }
    /**
     * Get authentication token from storage
     */
    getAuthToken() {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('authToken') || localStorage.getItem('token') || '';
        }
        return '';
    }
}
// Export singleton instance
export const themeService = new ThemeService();
