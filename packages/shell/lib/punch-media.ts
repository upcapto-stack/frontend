/**
 * Shared punch-in photo + GPS helpers for employee dashboard / CheckIn widget.
 * Tuned for low-end phones: lower resolution, bounded frame rate, fast GPS first.
 */

export type GeoAccuracyMode = 'fast' | 'accurate'

export function getGeoOptions(mode: GeoAccuracyMode): PositionOptions {
  if (mode === 'fast') {
    return {
      enableHighAccuracy: false,
      timeout: 22_000,
      maximumAge: 120_000,
    }
  }
  return {
    enableHighAccuracy: true,
    timeout: 35_000,
    maximumAge: 0,
  }
}

export function geolocationErrorMessage(code: number): string {
  switch (code) {
    case 1:
      return 'Location permission denied. Allow location for this site in browser settings.'
    case 2:
      return 'Position unavailable. Turn on GPS or try again near a window.'
    case 3:
      return 'Location timed out. Try again or move to an area with better GPS/Wi‑Fi.'
    default:
      return 'Could not get location. Tap Retry or check GPS.'
  }
}

/** Lighter constraints on phones — less CPU, faster camera open, fewer freezes. */
export function getPunchVideoConstraints(): MediaTrackConstraints {
  if (typeof navigator === 'undefined') {
    return { facingMode: 'user' }
  }
  const ua = navigator.userAgent || ''
  const mobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) ||
    (typeof window !== 'undefined' && window.matchMedia?.('(max-width: 768px)')?.matches)

  if (mobile) {
    return {
      facingMode: 'user',
      width: { ideal: 480, max: 720 },
      height: { ideal: 360, max: 540 },
      frameRate: { ideal: 15, max: 24 },
    }
  }

  return {
    facingMode: 'user',
    width: { ideal: 640, max: 1280 },
    height: { ideal: 480, max: 720 },
    frameRate: { ideal: 24, max: 30 },
  }
}

/**
 * Wait until ref is attached (after React painted `<video />`).
 * Replaces fixed setTimeout(300) which fails on slow devices.
 */
export async function waitForVideoElement(
  getVideo: () => HTMLVideoElement | null,
  timeoutMs = 5_000
): Promise<HTMLVideoElement> {
  const start = performance.now()
  while (performance.now() - start < timeoutMs) {
    const el = getVideo()
    if (el) return el
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
  }
  throw new Error('Camera preview not ready. Close and open Punch In again.')
}
