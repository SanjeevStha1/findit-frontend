import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { getItems, getCategories } from '../api';
import { Link } from 'react-router-dom';

const defaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function Browse() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [view, setView] = useState('list'); // 'list' or 'map'
  const [reportType, setReportType] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    getItems({ report_type: reportType, category }).then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, [reportType, category]);

  return (
    <div>
      <h1>Browse Reports</h1>

      <div>
        <label>Type</label>
        <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
          <option value="">All</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <button onClick={() => setView('list')} disabled={view === 'list'}>
          List View
        </button>
        <button onClick={() => setView('map')} disabled={view === 'map'}>
          Map View
        </button>
      </div>

      {loading && <p>Loading...</p>}

      {!loading && view === 'list' && (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <Link to={`/items/${item.id}`}>
                <strong>{item.report_type.toUpperCase()}</strong> — {item.category_name}: {item.description}
                {' '}({new Date(item.item_date).toLocaleDateString()})
              </Link>
            </li>
          ))}
          {items.length === 0 && <p>No reports match these filters.</p>}
        </ul>
      )}

      {!loading && view === 'map' && (
        <MapContainer center={[27.7172, 85.324]} zoom={12} style={{ height: '500px', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {items.map((item) => (
            item.display_latitude && item.display_longitude && (
              <Marker
                key={item.id}
                position={[item.display_latitude, item.display_longitude]}
                icon={defaultIcon}
              >
                <Popup>
                  <Link to={`/items/${item.id}`}>
                    <strong>{item.report_type.toUpperCase()}</strong> — {item.category_name}
                  </Link>
                  <br />
                  {item.description}
                </Popup>
              </Marker>
            )
          ))}
        </MapContainer>
      )}
    </div>
  );
}

export default Browse;