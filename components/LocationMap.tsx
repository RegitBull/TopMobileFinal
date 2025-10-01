"use client"

import { useEffect, useRef } from 'react';

export default function LocationMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initMap = async () => {
      const L = (await import('leaflet')).default;

      const style = document.createElement('link');
      style.rel = 'stylesheet';
      style.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(style);

      if (mapContainerRef.current) {
        const container = mapContainerRef.current;

        if ((container as any)._leaflet_id) {
          return;
        }

        mapRef.current = L.map(container).setView([48.13293, 11.59145], 15);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(mapRef.current);

        L.marker([48.13293, 11.59145])
          .addTo(mapRef.current)
          .bindPopup('Top Mobile GmbH<br>Innere Wiener Straße 54<br>81667 München')
          .openPopup();
      }
    };

    initMap();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return <div ref={mapContainerRef} className="h-96 rounded-2xl overflow-hidden" />;
}
