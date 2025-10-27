'use client';
import { useState, useEffect } from 'react';
export function useAuth() {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        // Check for existing user session
        const checkAuth = () => {
            try {
                const userData = localStorage.getItem('user');
                if (userData) {
                    const parsedUser = JSON.parse(userData);
                    setUser(parsedUser);
                    setIsAuthenticated(true);
                }
            }
            catch (error) {
                console.error('Error parsing user data:', error);
                localStorage.removeItem('user');
            }
            finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);
    return {
        user,
        isAuthenticated,
        loading
    };
}
