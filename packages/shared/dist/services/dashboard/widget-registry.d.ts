/**
 * Dashboard Widget Registry
 * Central system for managing and filtering dashboard widgets based on permissions
 */
type User = any;
export interface DashboardWidget {
    id: string;
    title: string;
    description?: string;
    component: string;
    alwaysVisible?: boolean;
    permission?: {
        module: string;
        resource: string;
        action: string;
    };
    order?: number;
    category?: 'basic' | 'module' | 'analytics' | 'reports' | 'admin';
    icon?: string;
    color?: string;
    size?: 'small' | 'medium' | 'large' | 'full';
}
export declare class WidgetRegistry {
    private static widgets;
    /**
     * Register a widget
     */
    static register(widget: DashboardWidget): void;
    /**
     * Register multiple widgets
     */
    static registerMany(widgets: DashboardWidget[]): void;
    /**
     * Get all widgets for a user (filtered by permissions)
     */
    static getWidgetsForUser(user: User, checkPermissions: (user: User, module: string, resource: string, action: string) => boolean): DashboardWidget[];
    /**
     * Get widgets by category
     */
    static getWidgetsByCategory(category: DashboardWidget['category']): DashboardWidget[];
    /**
     * Get basic widgets (always visible)
     */
    static getBasicWidgets(): DashboardWidget[];
    /**
     * Get widget by ID
     */
    static getWidget(id: string): DashboardWidget | undefined;
    /**
     * Unregister a widget
     */
    static unregister(id: string): void;
    /**
     * Clear all widgets
     */
    static clear(): void;
    /**
     * Get all registered widgets
     */
    static getAllWidgets(): DashboardWidget[];
    /**
     * Get widget count
     */
    static getCount(): number;
}
/**
 * Initialize default widgets
 */
export declare function initializeDefaultWidgets(): void;
export {};
