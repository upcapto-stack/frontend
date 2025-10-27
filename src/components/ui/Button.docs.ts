/**
 * @fileoverview Comprehensive documentation for Button components
 * @version 1.0.0
 * @author ETELIOS ERP Team
 */

import { Button } from './button';
import { UnifiedButton } from './UnifiedButton';

/**
 * Button Component Documentation
 * 
 * The Button component system provides a unified interface for all interactive elements
 * across the ETELIOS ERP platform. This documentation covers usage patterns, theming,
 * accessibility, and performance considerations.
 */

/**
 * @interface ButtonProps
 * @description Core button properties with full TypeScript support
 * @property {string} variant - Visual style variant (default, destructive, outline, etc.)
 * @property {string} size - Button size (default, sm, lg, icon, xl)
 * @property {boolean} fullWidth - Whether button should take full width
 * @property {boolean} loading - Loading state with spinner
 * @property {React.ReactNode} leftIcon - Icon to display on the left
 * @property {React.ReactNode} rightIcon - Icon to display on the right
 * @property {boolean} asChild - Render as child component (for composition)
 * @property {boolean} disabled - Disabled state
 * @property {string} className - Additional CSS classes
 * @property {React.ReactNode} children - Button content
 */

/**
 * @example Basic Usage
 * ```tsx
 * import { Button } from '@/components/ui/button';
 * 
 * function MyComponent() {
 *   return (
 *     <Button onClick={() => console.log('Clicked!')}>
 *       Click me
 *     </Button>
 *   );
 * }
 * ```
 */

/**
 * @example With Loading State
 * ```tsx
 * import { Button } from '@/components/ui/button';
 * 
 * function SubmitButton({ isLoading, onSubmit }) {
 *   return (
 *     <Button 
 *       loading={isLoading}
 *       onClick={onSubmit}
 *       disabled={isLoading}
 *     >
 *       Submit Form
 *     </Button>
 *   );
 * }
 * ```
 */

/**
 * @example With Icons
 * ```tsx
 * import { Button } from '@/components/ui/button';
 * import { Save, Download } from 'lucide-react';
 * 
 * function ActionButtons() {
 *   return (
 *     <div className="flex gap-2">
 *       <Button leftIcon={<Save />} variant="success">
 *         Save
 *       </Button>
 *       <Button leftIcon={<Download />} variant="outline">
 *         Download
 *       </Button>
 *     </div>
 *   );
 * }
 * ```
 */

/**
 * @example Dark Mode Support
 * ```tsx
 * import { Button } from '@/components/ui/button';
 * 
 * function ThemedButton() {
 *   return (
 *     <Button 
 *       className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800"
 *     >
 *       Theme Aware Button
 *     </Button>
 *   );
 * }
 * ```
 */

/**
 * @section Variants
 * 
 * The Button component supports multiple variants for different use cases:
 * 
 * - **default**: Primary action buttons (blue background)
 * - **destructive**: Dangerous actions (red background)
 * - **outline**: Secondary actions (border only)
 * - **secondary**: Subtle actions (gray background)
 * - **ghost**: Minimal actions (no background)
 * - **link**: Text-only actions (underlined)
 * - **glass**: Glassmorphism effect
 * - **success**: Success actions (green background)
 * - **warning**: Warning actions (yellow background)
 * - **info**: Informational actions (blue background)
 */

/**
 * @section Sizes
 * 
 * Button sizes for different contexts:
 * 
 * - **sm**: Small buttons (h-9, px-3)
 * - **default**: Standard buttons (h-10, px-4)
 * - **lg**: Large buttons (h-11, px-8)
 * - **xl**: Extra large buttons (h-12, px-10)
 * - **icon**: Square icon buttons (h-10, w-10)
 */

/**
 * @section Accessibility
 * 
 * The Button component includes comprehensive accessibility features:
 * 
 * - **ARIA labels**: Automatic labeling for screen readers
 * - **Keyboard navigation**: Full keyboard support
 * - **Focus management**: Visible focus indicators
 * - **Color contrast**: WCAG AA compliant colors
 * - **Loading states**: Proper loading announcements
 */

/**
 * @section Performance
 * 
 * Performance optimizations included:
 * 
 * - **Memoization**: Prevents unnecessary re-renders
 * - **Lazy loading**: Icons loaded on demand
 * - **Bundle splitting**: Separate chunks for variants
 * - **Tree shaking**: Unused variants excluded
 */

/**
 * @section Theme Integration
 * 
 * Full theme system integration:
 * 
 * - **CSS Variables**: Uses design system tokens
 * - **Dark Mode**: Automatic dark mode support
 * - **Custom Properties**: Extensible theming
 * - **Responsive**: Mobile-first design
 */

/**
 * @section Migration Guide
 * 
 * To migrate from old Button components:
 * 
 * ```tsx
 * // Old
 * <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2">
 *   Click me
 * </button>
 * 
 * // New
 * <Button variant="default">
 *   Click me
 * </Button>
 * ```
 */

export { Button, UnifiedButton };
