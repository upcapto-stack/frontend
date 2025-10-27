'use client';
import { useEffect, useState } from 'react';
export function useGlobalTheme() {
    const [theme, setTheme] = useState('system');
    const [resolvedTheme, setResolvedTheme] = useState('light');
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        // Get saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
        }
        // Get system preference
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const updateResolvedTheme = () => {
            let resolved;
            if (theme === 'system') {
                resolved = systemPrefersDark ? 'dark' : 'light';
            }
            else {
                resolved = theme;
            }
            setResolvedTheme(resolved);
            // Apply theme to document
            const root = document.documentElement;
            if (resolved === 'dark') {
                root.classList.add('dark');
            }
            else {
                root.classList.remove('dark');
            }
        };
        updateResolvedTheme();
        // Listen for system preference changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleSystemChange = () => {
            if (theme === 'system') {
                updateResolvedTheme();
            }
        };
        mediaQuery.addEventListener('change', handleSystemChange);
        // Listen for theme changes from shell or other microservices
        const handleMessage = (event) => {
            if (event.data?.type === 'THEME_CHANGE') {
                setTheme(event.data.theme);
                setResolvedTheme(event.data.resolvedTheme);
                // Apply theme to document
                const root = document.documentElement;
                if (event.data.resolvedTheme === 'dark') {
                    root.classList.add('dark');
                }
                else {
                    root.classList.remove('dark');
                }
            }
        };
        window.addEventListener('message', handleMessage);
        // Check for global theme in localStorage
        const globalTheme = localStorage.getItem('global-theme');
        if (globalTheme) {
            try {
                const themeData = JSON.parse(globalTheme);
                setTheme(themeData.theme);
                setResolvedTheme(themeData.resolvedTheme);
                // Apply theme to document
                const root = document.documentElement;
                if (themeData.resolvedTheme === 'dark') {
                    root.classList.add('dark');
                }
                else {
                    root.classList.remove('dark');
                }
            }
            catch (error) {
                console.error('Error parsing global theme:', error);
            }
        }
        // Mark as mounted
        setIsMounted(true);
        return () => {
            mediaQuery.removeEventListener('change', handleSystemChange);
            window.removeEventListener('message', handleMessage);
        };
    }, [theme]);
    const toggleTheme = () => {
        const newTheme = resolvedTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        // Broadcast theme change to all microservices
        const themeData = {
            type: 'THEME_CHANGE',
            theme: newTheme,
            resolvedTheme: newTheme
        };
        window.postMessage(themeData, '*');
        localStorage.setItem('global-theme', JSON.stringify(themeData));
    };
    const setThemeValue = (newTheme) => {
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        // Broadcast theme change to all microservices
        const themeData = {
            type: 'THEME_CHANGE',
            theme: newTheme,
            resolvedTheme: newTheme === 'system'
                ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
                : newTheme
        };
        window.postMessage(themeData, '*');
        localStorage.setItem('global-theme', JSON.stringify(themeData));
    };
    return {
        theme,
        setTheme: setThemeValue,
        toggleTheme,
        resolvedTheme,
        isDarkMode: resolvedTheme === 'dark',
        isMounted
    };
}
