import { useEffect, useMemo, useState } from 'react';
import { IIT_HYD } from '../config/routes';
import { latLonToNormalized } from '../utils/geo';
import MapMarker from './MapMarker';

export default function EarthScene() {
  const [viewport, setViewport] = useState({ width: window.innerWidth, height: window.innerHeight });
  const target = useMemo(() => latLonToNormalized(IIT_HYD), []);

  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const mapWidth = viewport.width * 2.24;
  const mapHeight = mapWidth / 2;

  // Anchor IIT Hyderabad slightly right of center to match the reference composition.
  const anchor = { x: viewport.width * 0.6, y: viewport.height * 0.55 };

  const mapLeft = anchor.x - target.x * mapWidth;
  const mapTop = anchor.y - target.y * mapHeight;

  const markerX = mapLeft + target.x * mapWidth;
  const markerY = mapTop + target.y * mapHeight;

  return (
    <div className="earth-layer">
      <div
        className="earth-map"
        style={{
          width: `${mapWidth}px`,
          height: `${mapHeight}px`,
          left: `${mapLeft}px`,
          top: `${mapTop}px`
        }}
      />
      <MapMarker x={markerX} y={markerY} />
      <div className="left-overlay" />
    </div>
  );
}
