'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import Image from 'next/image';
import { useState } from 'react';
import { cn } from '../utils/cn';
/**
 * Optimized Image Component
 * Wraps next/image with additional optimizations
 */
export function OptimizedImage({ src, alt, width, height, className, priority = false, quality = 85, fill = false, sizes, objectFit = 'cover', placeholder = 'empty', blurDataURL, onLoad, onError, }) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const handleLoad = () => {
        setIsLoading(false);
        onLoad?.();
    };
    const handleError = () => {
        setIsLoading(false);
        setHasError(true);
        onError?.();
    };
    // Generate sizes if not provided
    const imageSizes = sizes ||
        (fill
            ? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            : `${width}px`);
    if (hasError) {
        return (_jsx("div", { className: cn('flex items-center justify-center bg-gray-100 dark:bg-gray-800', className), style: fill ? undefined : { width, height }, children: _jsx("span", { className: "text-gray-400 text-sm", children: "Image failed to load" }) }));
    }
    return (_jsx("div", { className: cn('relative overflow-hidden', isLoading && 'bg-gray-100 dark:bg-gray-800 animate-pulse', className), style: fill ? { width: '100%', height: '100%' } : { width, height }, children: _jsx(Image, { src: src, alt: alt, width: fill ? undefined : width, height: fill ? undefined : height, fill: fill, className: cn('transition-opacity duration-300', isLoading ? 'opacity-0' : 'opacity-100', objectFit === 'cover' && 'object-cover', objectFit === 'contain' && 'object-contain', objectFit === 'fill' && 'object-fill', objectFit === 'none' && 'object-none', objectFit === 'scale-down' && 'object-scale-down'), priority: priority, quality: quality, sizes: imageSizes, placeholder: placeholder, blurDataURL: blurDataURL, onLoad: handleLoad, onError: handleError, loading: priority ? undefined : 'lazy' }) }));
}
/**
 * Avatar Image Component
 * Optimized for user avatars
 */
export function AvatarImage({ src, alt, size = 40, className, }) {
    return (_jsx(OptimizedImage, { src: src, alt: alt, width: size, height: size, className: cn('rounded-full', className), objectFit: "cover", quality: 75 }));
}
/**
 * Hero Image Component
 * Optimized for hero/banner images
 */
export function HeroImage({ src, alt, className, priority = true, }) {
    return (_jsx(OptimizedImage, { src: src, alt: alt, width: 1920, height: 1080, className: className, fill: true, priority: priority, quality: 90, sizes: "100vw", objectFit: "cover" }));
}
