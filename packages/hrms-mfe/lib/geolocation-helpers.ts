/**
 * Geolocation for attendance punch-in: tuned for desktop (often code 2 POSITION_UNAVAILABLE) and mobile.
 */

export type GeoAttemptMode = 'fast' | 'relaxed'

export function getGeoOptions(mode: GeoAttemptMode): PositionOptions {
  if (mode === 'relaxed') {
    return {
      enableHighAccuracy: false,
      timeout: 35_000,
      maximumAge: 300_000,
    }
  }
  return {
    enableHighAccuracy: false,
    timeout: 22_000,
    maximumAge: 120_000,
  }
}

export function geolocationErrorMessage(code: number): string {
  switch (code) {
    case 1:
      return 'Location permission denied. Allow location for this site in browser settings.'
    case 2:
      return 'Position unavailable (indoors, GPS off, or system location off). Enable device location, try near a window, or use a phone with GPS.'
    case 3:
      return 'Location timed out. Try again or check GPS / network.'
    default:
      return 'Could not get location. Tap Retry.'
  }
}

export function getCurrentPositionAsync(opts: PositionOptions): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, opts)
  })
}
