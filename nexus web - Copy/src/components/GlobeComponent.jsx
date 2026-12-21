'use client';

import React, { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';

const INDIA_COORD = { lat: 20.5937, lng: 78.9629 };

const destinations = [
  { name: "UAE", lat: 23.4241, lng: 53.8478 },
  { name: "Oman", lat: 21.5126, lng: 55.9233 },
  { name: "Iran", lat: 32.4279, lng: 53.6880 },
  { name: "Saudi Arabia", lat: 23.8859, lng: 45.0792 },
  { name: "Kenya", lat: -0.0236, lng: 37.9062 },
  { name: "South Africa", lat: -30.5595, lng: 22.9375 },
  { name: "Malaysia", lat: 4.2105, lng: 101.9758 },
  { name: "Vietnam", lat: 14.0583, lng: 108.2772 },
  { name: "Germany", lat: 51.1657, lng: 10.4515 },
  { name: "Nepal", lat: 28.3949, lng: 84.1240 },
  { name: "Bhutan", lat: 27.5142, lng: 90.4336 },
  { name: "Sri Lanka", lat: 7.8731, lng: 80.7718 },
  { name: "China", lat: 35.8617, lng: 104.1954 },
  { name: "Indonesia", lat: -0.7893, lng: 113.9213 }
];

export default function GlobeComponent() {
  const globeEl = useRef();
  const [countries, setCountries] = useState({ features: [] });

  useEffect(() => {
    // Load GeoJSON data for country polygons (optional for styling countries)
    fetch('https://unpkg.com/world-atlas@2.0.2/countries-110m.json')
      .then(res => res.json())
      .then(data => {
        // Just as an overlay or background, though react-globe.gl has a default earth image.
        // We'll rely on the default globe image or styling.
      });

    if (globeEl.current) {
      // Auto-rotate
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
      globeEl.current.controls().enableZoom = false; // keep it clean
      
      // Point camera roughly at India
      globeEl.current.pointOfView({ lat: 20, lng: 70, altitude: 2.2 }, 1000);
    }
  }, []);

  const arcsData = destinations.map(dest => ({
    startLat: INDIA_COORD.lat,
    startLng: INDIA_COORD.lng,
    endLat: dest.lat,
    endLng: dest.lng,
    color: ['#059669', '#2cd9b0']
  }));

  const labelsData = [
    { lat: INDIA_COORD.lat, lng: INDIA_COORD.lng, name: 'INDIA', isOrigin: true },
    ...destinations.map(d => ({ lat: d.lat, lng: d.lng, name: d.name, isOrigin: false }))
  ];

  return (
    <div className="w-full h-full flex items-center justify-center relative cursor-move">
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="rgba(0,0,0,0)"
        showAtmosphere={true}
        atmosphereColor="#2cd9b0"
        atmosphereAltitude={0.18}
        
        arcsData={arcsData}
        arcColor="color"
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={2000}
        arcAltitudeAutoScale={0.25}
        arcStroke={0.2}

        labelsData={labelsData}
        labelLat={d => d.lat}
        labelLng={d => d.lng}
        labelText={d => d.name}
        labelSize={d => d.isOrigin ? 1.8 : 1.0}
        labelDotRadius={d => d.isOrigin ? 1.2 : 0.4}
        labelColor={d => d.isOrigin ? '#2cd9b0' : '#ffffff'}
        labelResolution={2}
        labelAltitude={0.01}
      />
    </div>
  );
}
