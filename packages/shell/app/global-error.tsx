'use client'

/**
 * Catches unhandled errors in root layout and renders a fallback UI.
 * This is the only place that can catch errors in the root layout.
 * Must define its own <html> and <body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#dc2626', marginBottom: '1rem' }}>Application Error</h1>
        <p style={{ color: '#374151', marginBottom: '0.5rem' }}>
          <strong>Message:</strong> {error.message}
        </p>
        {error.digest && (
          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Digest: {error.digest}
          </p>
        )}
        {process.env.NODE_ENV === 'development' && error.stack && (
          <pre
            style={{
              background: '#f3f4f6',
              padding: '1rem',
              borderRadius: '8px',
              overflow: 'auto',
              fontSize: '12px',
              marginBottom: '1rem',
            }}
          >
            {error.stack}
          </pre>
        )}
        <button
          type="button"
          onClick={() => reset()}
          style={{
            background: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Try again
        </button>
      </body>
    </html>
  )
}
