export default function MapMarker({ x, y }) {
  return (
    <div className="map-marker" style={{ left: `${x}px`, top: `${y}px` }} aria-label="IIT Hyderabad marker">
      <div className="map-pin" />
      <span className="map-ripple" />
    </div>
  );
}
