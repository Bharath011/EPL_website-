export default function MapMarker({ x, y }) {
  return (
    <div className="map-marker" style={{ left: x, top: y }} aria-label="Institute placeholder marker">
      <div className="map-pin" />
      <span className="map-ripple" />
    </div>
  );
}
