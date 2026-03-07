/**
 * Dashboard Widget Registry
 * Central system for managing and filtering dashboard widgets based on permissions
 */
export class WidgetRegistry {
    /**
     * Register a widget
     */
    static register(widget) {
        // Check if widget already exists
        const existingIndex = this.widgets.findIndex(w => w.id === widget.id);
        if (existingIndex !== -1) {
            // Update existing widget
            this.widgets[existingIndex] = widget;
        }
        else {
            // Add new widget
            this.widgets.push(widget);
        }
    }
    /**
     * Register multiple widgets
     */
    static registerMany(widgets) {
        widgets.forEach(widget => this.register(widget));
    }
    /**
     * Get all widgets for a user (filtered by permissions)
     */
    static getWidgetsForUser(user, checkPermissions) {
        return this.widgets.filter(widget => {
            // Always show basic widgets
            if (widget.alwaysVisible) {
                return true;
            }
            // Check permissions for others
            if (widget.permission) {
                try {
                    return checkPermissions(user, widget.permission.module, widget.permission.resource, widget.permission.action);
                }
                catch (error) {
                    console.error('Error checking permissions:', error);
                    return false;
                }
            }
            // Widgets without permissions are shown by default
            return true;
        }).sort((a, b) => {
            // Sort by category first, then by order
            const categoryOrder = { basic: 0, module: 1, analytics: 2, reports: 3, admin: 4 };
            const aCategory = categoryOrder[a.category || 'module'] || 999;
            const bCategory = categoryOrder[b.category || 'module'] || 999;
            if (aCategory !== bCategory) {
                return aCategory - bCategory;
            }
            return (a.order || 0) - (b.order || 0);
        });
    }
    /**
     * Get widgets by category
     */
    static getWidgetsByCategory(category) {
        return this.widgets.filter(w => w.category === category);
    }
    /**
     * Get basic widgets (always visible)
     */
    static getBasicWidgets() {
        return this.widgets.filter(w => w.alwaysVisible === true);
    }
    /**
     * Get widget by ID
     */
    static getWidget(id) {
        return this.widgets.find(w => w.id === id);
    }
    /**
     * Unregister a widget
     */
    static unregister(id) {
        this.widgets = this.widgets.filter(w => w.id !== id);
    }
    /**
     * Clear all widgets
     */
    static clear() {
        this.widgets = [];
    }
    /**
     * Get all registered widgets
     */
    static getAllWidgets() {
        return [...this.widgets];
    }
    /**
     * Get widget count
     */
    static getCount() {
        return this.widgets.length;
    }
}
WidgetRegistry.widgets = [];
/**
 * Initialize default widgets
 */
export function initializeDefaultWidgets() {
    // Employee-centric widgets only - Clean, focused dashboard
    WidgetRegistry.clear(); // Clear existing widgets to prevent duplicates on hot reload
    WidgetRegistry.registerMany([
        // Employee Dashboard Widgets - Only essential widgets
        {
            id: 'jts',
            title: 'Jobs/Tasks/Status',
            description: 'View your assigned jobs, tasks, and current status',
            component: 'TasksJobsWidget',
            alwaysVisible: true,
            category: 'basic',
            order: 0,
            icon: 'Briefcase',
            color: 'bg-blue-500',
            size: 'large'
        },
        {
            id: 'active-timer',
            title: 'Active Timer',
            description: 'Start, pause, and stop your work timer',
            component: 'ActiveTimerWidget',
            alwaysVisible: true,
            category: 'basic',
            order: 1,
            icon: 'Timer',
            color: 'bg-green-500',
            size: 'medium',
            permission: { module: 'hrms', resource: 'time_tracking', action: 'start' }
        },
        {
            id: 'daily-sales',
            title: 'Daily Sales',
            description: 'Today\'s sales summary and add sales entry',
            component: 'DailySalesWidget',
            alwaysVisible: false,
            category: 'module',
            order: 2,
            icon: 'ShoppingBag',
            color: 'bg-emerald-500',
            size: 'medium'
        },
    ]);
}
