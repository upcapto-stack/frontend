/**
 * Optional build/runtime diagnostics. Enable only when investigating memory:
 *   NEXT_BUILD_INSTRUMENT=1 pnpm run build
 * Logs process memory once when the Next.js runtime registers instrumentation.
 */
export async function register() {
  if (process.env.NEXT_BUILD_INSTRUMENT !== '1') return

  const m = process.memoryUsage()
  const line = {
    phase: 'instrumentation-register',
    rssMB: Math.round(m.rss / 1048576),
    heapUsedMB: Math.round(m.heapUsed / 1048576),
    heapTotalMB: Math.round(m.heapTotal / 1048576),
    externalMB: Math.round(m.external / 1048576),
  }
  console.log(`[financial-mfe] ${JSON.stringify(line)}`)
}
