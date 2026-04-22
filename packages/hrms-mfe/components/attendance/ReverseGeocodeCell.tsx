'use client'

import { useEffect, useState } from 'react'
import { MapPin } from 'lucide-react'
import { reverseGeocode } from '@/lib/reverse-geocode'

type Props = {
  lat: number
  lng: number
}

/** Shows coordinates first, then replaces with OSM address when resolved. */
export function ReverseGeocodeCell({ lat, lng }: Props) {
  const [label, setLabel] = useState<string>(() => `${lat.toFixed(5)}, ${lng.toFixed(5)}`)

  useEffect(() => {
    let cancelled = false
    setLabel(`${lat.toFixed(5)}, ${lng.toFixed(5)}`)
    reverseGeocode(lat, lng)
      .then((addr) => {
        if (!cancelled && addr) setLabel(addr)
      })
      .catch(() => {
        /* keep coordinates */
      })
    return () => {
      cancelled = true
    }
  }, [lat, lng])

  return (
    <span className="flex items-start gap-1.5 text-sm text-gray-600 dark:text-gray-400 max-w-[240px]">
      <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-gray-500" />
      <span className="line-clamp-3 break-words" title={label}>
        {label}
      </span>
    </span>
  )
}
