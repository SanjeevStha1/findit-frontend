import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useState } from 'react';
import L from 'leaflet';

// Leaflet's default marker icon references image files that don't bundle
// correctly with Vite by default — this manually fixes the icon paths.
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function LocationMarker({ position, onSelect }) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng);
    },
  });

  return position ? <Marker position={position} icon={defaultIcon} /> : null;
}

function LocationPicker({ onLocationChange }) {
  // Default center: Kathmandu
  const [position, setPosition] = useState(null);

  function handleSelect(latlng) {
    setPosition(latlng);
    onLocationChange(latlng.lat, latlng.lng);
  }

  return (
    <div>
      <p>Click on the map to set the item's location:</p>
      <MapContainer
        center={[27.7172, 85.324]}
        zoom={13}
        style={{ height: '300px', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <LocationMarker position={position} onSelect={handleSelect} />
      </MapContainer>
      {position && (
        <p>
          Selected: {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
        </p>
      )}
    </div>
  );
}

export default LocationPicker;