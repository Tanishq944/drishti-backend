import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import "leaflet/dist/leaflet.css";

export default function MapView() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-md h-[400px]">
      <MapContainer center={[19.0760, 72.8777]} zoom={13} className="h-full w-full">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[19.0760, 72.8777]}>
          <Popup>Mumbai — Crowd hotspot detected!</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
