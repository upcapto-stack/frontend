// Fallback for missing @opentelemetry/api internal module
// This is a workaround for Next.js 15 + OpenTelemetry compatibility issue

export function createLogLevelDiagLogger() {
  return {
    error: () => {},
    warn: () => {},
    info: () => {},
    debug: () => {},
    verbose: () => {},
  };
}

