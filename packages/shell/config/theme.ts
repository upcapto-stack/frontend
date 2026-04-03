/** Palette tokens for the legacy `app/ThemeProvider` (not used by root layout). */
export interface ThemeConfig {
  background: string
  surface: string
  textPrimary: string
  textSecondary: string
  primary: string
  primaryText: string
  inputBackground: string
  border: string
  success: string
  error: string
}

export const lightTheme: ThemeConfig = {
  background: '#f8fafc',
  surface: '#ffffff',
  textPrimary: '#0f172a',
  textSecondary: '#64748b',
  primary: '#7c3aed',
  primaryText: '#ffffff',
  inputBackground: '#ffffff',
  border: '#e2e8f0',
  success: '#22c55e',
  error: '#ef4444',
}

export const darkTheme: ThemeConfig = {
  background: '#0f172a',
  surface: '#1e293b',
  textPrimary: '#f8fafc',
  textSecondary: '#94a3b8',
  primary: '#a78bfa',
  primaryText: '#0f172a',
  inputBackground: '#334155',
  border: '#475569',
  success: '#4ade80',
  error: '#f87171',
}
