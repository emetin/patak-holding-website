'use client'
import { useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
export function LocationMap({
  address,
  title = 'Miami corporate office',
}: {
  address: string
  title?: string
}) {
  const [loaded, setLoaded] = useState(false)
  const query = encodeURIComponent(address)
  return (
    <div className="patak-location-map">
      <div className="patak-map-surface">
        {loaded ? (
          <iframe
            title={`Map: ${title}`}
            src={`https://maps.google.com/maps?q=${query}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="patak-map-placeholder">
            <MapPin size={36} strokeWidth={1.5} />
            <h3>{title}</h3>
            <p>{address}</p>
            <button type="button" className="patak-button" onClick={() => setLoaded(true)}>
              Show interactive map <ArrowUpRight size={18} />
            </button>
            <small>Loads Google Maps when selected.</small>
          </div>
        )}
      </div>
      <a
        className="patak-map-directions"
        href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>
          <strong>{title}</strong>
          <small>{address}</small>
        </span>
        Get directions <ArrowUpRight size={20} />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  )
}
