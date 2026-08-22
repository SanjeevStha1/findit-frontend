import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { List, Map as MapIcon, PackageSearch } from 'lucide-react';
import { getItems, getCategories } from '../api';

const defaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function StatusBadge({ type }) {
  const styles =
    type === 'lost'
      ? 'bg-orange-50 text-orange-600 border-orange-100'
      : 'bg-emerald-50 text-emerald-600 border-emerald-100';
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${styles}`}>
      {type.toUpperCase()}
    </span>
  );
}

function Browse() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [view, setView] = useState('list');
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

  const selectClass =
    'px-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all';

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Browse Reports</h1>
      <p className="text-gray-500 mb-6">Search lost and found items across the city.</p>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <select value={reportType} onChange={(e) => setReportType(e.target.value)} className={selectClass}>
          <option value="">All Types</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <div className="flex bg-gray-100 rounded-xl p-1 ml-auto">
          <button
            onClick={() => setView('list')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              view === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
            }`}
          >
            <List size={15} /> List
          </button>
          <button
            onClick={() => setView('map')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              view === 'map' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
            }`}
          >
            <MapIcon size={15} /> Map
          </button>
        </div>
      </div>

      {loading && <p className="text-gray-400 text-center py-16">Loading...</p>}

      {!loading && view === 'list' && (
        <>
          {items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 flex flex-col items-center text-gray-400">
              <PackageSearch size={32} />
              <p className="mt-3 text-sm">No reports match these filters.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item) => (
                <Link
                  key={item.id}
                  to={`/items/${item.id}`}
                  className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all block"
                >
                  {item.images.length > 0 ? (
                    <img
                      src={item.images[0].image_url}
                      alt=""
                      className="w-full h-36 object-cover rounded-xl mb-3"
                    />
                  ) : (
                    <div className="w-full h-36 rounded-xl mb-3 bg-gray-50 flex items-center justify-center text-gray-300">
                      <PackageSearch size={28} />
                    </div>
                  )}
                  <div className="flex items-center justify-between mb-2">
                    <StatusBadge type={item.report_type} />
                    <span className="text-xs text-gray-400">
                      {new Date(item.item_date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="font-medium text-gray-900">{item.category_name}</p>
                  <p className="text-sm text-gray-500 line-clamp-2 mt-0.5">{item.description}</p>
                </Link>
              ))}
            </div>
          )}
        </>
      )}

      {!loading && view === 'map' && (
        <div className="rounded-2xl overflow-hidden border border-gray-100">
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
                    <Link to={`/items/${item.id}`} className="font-semibold text-indigo-600">
                      {item.report_type.toUpperCase()} — {item.category_name}
                    </Link>
                    <br />
                    <span className="text-sm">{item.description}</span>
                  </Popup>
                </Marker>
              )
            ))}
          </MapContainer>
        </div>
      )}
    </div>
  );
}

export default Browse;