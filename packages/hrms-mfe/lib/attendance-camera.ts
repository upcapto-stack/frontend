/**
 * Mobile-friendly camera + geolocation helpers for attendance check-in/out.
 * GPS before getUserMedia caused severe lag; high-res video constraints caused jank on phones.
 */

/** Faster first fix on mobile; avoids blocking on GPS for minutes */
export const ATTENDANCE_GEO_OPTIONS: PositionOptions = {
  enableHighAccuracy: false,
  timeout: 25000,
  maximumAge: 120000,
}

/** Wait until React has mounted the <video ref={...} /> after setState */
export async function waitForVideoElement(
  getVideo: () => HTMLVideoElement | null,
  maxMs = 5000
): Promise<HTMLVideoElement | null> {
  const deadline = Date.now() + maxMs
  while (Date.now() < deadline) {
    const el = getVideo()
    if (el) return el
    await new Promise<void>((r) => requestAnimationFrame(() => r()))
  }
  return getVideo()
}

async function tryGetUserMedia(constraints: MediaStreamConstraints): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera not supported in this browser')
  }
  return navigator.mediaDevices.getUserMedia(constraints)
}

/**
 * Prefer front camera at modest resolution (less GPU/thermal load on phones).
 * Falls back if device rejects constraints (common on some Android browsers).
 */
export async function openFrontCameraStream(): Promise<MediaStream> {
  const attempts: MediaStreamConstraints[] = [
    {
      video: {
        facingMode: { ideal: 'user' },
        width: { ideal: 640, max: 960 },
        height: { ideal: 480, max: 720 },
        frameRate: { ideal: 24, max: 30 },
      },
      audio: false,
    },
    {
      video: {
        facingMode: 'user',
        width: { ideal: 640 },
        height: { ideal: 480 },
      },
      audio: false,
    },
    { video: { width: { max: 640 }, height: { max: 480 } }, audio: false },
    { video: true, audio: false },
  ]

  let lastErr: unknown
  for (const c of attempts) {
    try {
      return await tryGetUserMedia(c)
    } catch (e) {
      lastErr = e
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('Could not open camera')
}

export function attachStreamToVideo(stream: MediaStream, video: HTMLVideoElement): Promise<void> {
  video.muted = true
  video.setAttribute('playsinline', '')
  video.setAttribute('webkit-playsinline', '')
  video.playsInline = true
  video.srcObject = stream

  return new Promise((resolve, reject) => {
    const onLoaded = () => {
      cleanup()
      resolve()
    }
    const onErr = (ev: Event) => {
      cleanup()
      reject(ev)
    }
    const cleanup = () => {
      video.removeEventListener('loadedmetadata', onLoaded)
      video.removeEventListener('error', onErr)
    }
    video.addEventListener('loadedmetadata', onLoaded, { once: true })
    video.addEventListener('error', onErr, { once: true })
    video.play().catch(reject)
  })
}
