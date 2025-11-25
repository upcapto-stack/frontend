/**
 * Unified Sidebar Component
 * Single sidebar component for all modules using route configuration
 */
import { ModuleType } from '../../lib/cross-module-navigation';
interface UnifiedSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    module?: ModuleType;
    className?: string;
}
export declare function UnifiedSidebar({ isOpen, onClose, module, className }: UnifiedSidebarProps): import("react/jsx-runtime").JSX.Element | null;
export {};
