interface OptimizedImageProps {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
    priority?: boolean;
    quality?: number;
    fill?: boolean;
    sizes?: string;
    objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
    placeholder?: 'blur' | 'empty';
    blurDataURL?: string;
    onLoad?: () => void;
    onError?: () => void;
}
/**
 * Optimized Image Component
 * Wraps next/image with additional optimizations
 */
export declare function OptimizedImage({ src, alt, width, height, className, priority, quality, fill, sizes, objectFit, placeholder, blurDataURL, onLoad, onError, }: OptimizedImageProps): import("react/jsx-runtime").JSX.Element;
/**
 * Avatar Image Component
 * Optimized for user avatars
 */
export declare function AvatarImage({ src, alt, size, className, }: {
    src: string;
    alt: string;
    size?: number;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Hero Image Component
 * Optimized for hero/banner images
 */
export declare function HeroImage({ src, alt, className, priority, }: {
    src: string;
    alt: string;
    className?: string;
    priority?: boolean;
}): import("react/jsx-runtime").JSX.Element;
export {};
