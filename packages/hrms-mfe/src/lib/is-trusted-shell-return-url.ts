/**
 * Open-redirect guard: only allow navigating back to configured Shell (or dev localhost:3000).
 */
export function isTrustedShellReturnUrl(urlStr: string): boolean {
  try {
    const u = new URL(urlStr)
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false

    const envShell = (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SHELL_URL?.trim()) || ''
    if (envShell && !envShell.includes('$(') && !envShell.includes('${')) {
      try {
        const allowed = new URL(envShell.replace(/\/+$/, ''))
        if (u.origin === allowed.origin) return true
      } catch {
        /* ignore */
      }
    }

    if (u.hostname === 'localhost' && (u.port === '3000' || u.port === '')) return true
    if (u.hostname === '127.0.0.1' && u.port === '3000') return true
    return false
  } catch {
    return false
  }
}
