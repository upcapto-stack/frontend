type Theme = 'light' | 'dark' | 'system';
export declare function useGlobalTheme(): {
    theme: Theme;
    setTheme: (newTheme: Theme) => void;
    toggleTheme: () => void;
    resolvedTheme: "light" | "dark";
    isDarkMode: boolean;
    isMounted: boolean;
};
export {};
