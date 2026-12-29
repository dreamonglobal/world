import { useEffect, useRef, useState } from 'react';
import Globe, { type GlobeMethods } from 'react-globe.gl';

import type { Place } from './GlobalImpact';

export default function MissionGlobe({
  places,
  selected,
  onSelect,
}: {
  places: Place[];
  selected: Place;
  onSelect: (place: Place) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const globe = useRef<GlobeMethods>();
  const [width, setWidth] = useState(0);
  const [supported] = useState(() => Boolean(document.createElement('canvas').getContext('webgl2')));

  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (globe.current) {
      globe.current.controls().enableZoom = false;
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
      globe.current.pointOfView({ lat: selected.lat, lng: selected.lng, altitude: 1.8 }, duration);
    }
  }, [selected, width]);

  if (!supported)
    return (
      <p role="status">This device can’t display the globe. Select a country to explore our work.</p>
    );

  return (
    <div ref={container} className="aspect-square w-full max-w-md" aria-hidden="true">
      {width > 0 && (
        <Globe
          ref={globe}
          width={width}
          height={width}
          animateIn={false}
          globeImageUrl="https://unpkg.com/three-globe@2.45.7/example/img/earth-dark.jpg"
          backgroundColor="rgba(0,0,0,0)"
          pointsData={places}
          pointLabel="name"
          pointColor={(item) => (item === selected ? '#ffffff' : '#ef4444')}
          pointRadius={1.4}
          pointAltitude={0.07}
          onPointClick={(item) => onSelect(item as Place)}
        />
      )}
    </div>
  );
}
