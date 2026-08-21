import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { getItem, isLoggedIn } from '../api';

const defaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getItem(id)
      .then(setItem)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p>Error: {error}</p>;
  if (!item) return <p>Loading...</p>;

  return (
    <div>
      <Link to="/browse">&larr; Back to Browse</Link>

      <h1>
        {item.report_type.toUpperCase()}: {item.category_name}
      </h1>

      <p><strong>Description:</strong> {item.description}</p>
      <p><strong>Date:</strong> {new Date(item.item_date).toLocaleString()}</p>
      <p><strong>Reported by:</strong> {item.reported_by}</p>

      {item.images.length > 0 && (
        <div>
          {item.images.map((img) => (
            <img
              key={img.id}
              src={img.image_url}
              alt="Item"
              style={{ maxWidth: '300px', display: 'block', marginBottom: '10px' }}
            />
          ))}
        </div>
      )}

      {item.display_latitude && item.display_longitude && (
        <div>
          <p><em>Approximate location (exact location shared only after claim approval):</em></p>
          <MapContainer
            center={[item.display_latitude, item.display_longitude]}
            zoom={14}
            style={{ height: '250px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[item.display_latitude, item.display_longitude]} icon={defaultIcon} />
          </MapContainer>
        </div>
      )}

      {item.report_type === 'found' && (
        isLoggedIn() ? (
          <Link to={`/items/${item.id}/claim`}>
            <button>Claim This Item</button>
          </Link>
        ) : (
          <p><Link to="/login">Log in</Link> to claim this item.</p>
        )
      )}

      {isLoggedIn() && item.reported_by && (
        <p>
            <Link to={`/items/${item.id}/matches`}>
            <button>View Possible Matches</button>
            </Link>
        </p>
       )}
    </div>
  );
}

export default ItemDetail;