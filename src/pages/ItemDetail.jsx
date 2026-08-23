import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { ArrowLeft, Calendar, User, ShieldCheck, PackageSearch, Sparkles } from 'lucide-react';
import { getItem, isLoggedIn } from '../api';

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
    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${styles}`}>
      {type.toUpperCase()}
    </span>
  );
}

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getItem(id).then(setItem).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="text-red-600 text-center py-16">{error}</p>;
  if (!item) return <p className="text-gray-400 text-center py-16">Loading...</p>;

  return (
    <div>
      <Link to="/browse" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6">
        <ArrowLeft size={16} /> Back to Browse
      </Link>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: image + map */}
        <div className="space-y-4">
          {item.images.length > 0 ? (
            <img
              src={item.images[0].image_url}
              alt=""
              className="w-full h-72 object-cover rounded-2xl border border-gray-100"
            />
          ) : (
            <div className="w-full h-72 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300">
              <PackageSearch size={40} />
            </div>
          )}

          {item.display_latitude && item.display_longitude && (
            <div>
              <p className="text-xs text-gray-400 mb-2">
                Approximate location — exact location is shared only after claim approval.
              </p>
              <div className="rounded-2xl overflow-hidden border border-gray-100">
                <MapContainer
                  center={[item.display_latitude, item.display_longitude]}
                  zoom={14}
                  style={{ height: '220px', width: '100%' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  <Marker position={[item.display_latitude, item.display_longitude]} icon={defaultIcon} />
                </MapContainer>
              </div>
            </div>
          )}
        </div>

        {/* Right: details */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <StatusBadge type={item.report_type} />
            <span className="text-sm text-gray-400">{item.category_name}</span>
          </div>

          {item.private_notes_display && (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4">
              <p className="text-xs font-semibold text-amber-700 mb-1">Private Notes (only visible to you)</p>
              <p className="text-sm text-amber-800">{item.private_notes_display}</p>
            </div>
          )}          

          <h1 className="text-2xl font-bold text-gray-900 mb-4">{item.description}</h1>

          <div className="space-y-2.5 text-sm text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-gray-400" />
              {new Date(item.item_date).toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              <User size={16} className="text-gray-400" />
              Reported by {item.reported_by}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {isLoggedIn() && (
              <Link
                to={`/items/${item.id}/matches`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-all"
              >
                <Sparkles size={18} /> View Possible Matches
              </Link>
            )}

            {item.report_type === 'found' && (
              isLoggedIn() ? (
                <Link
                  to={`/items/${item.id}/claim`}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-200 transition-all"
                >
                  <ShieldCheck size={18} /> Claim This Item
                </Link>
              ) : (
                <p className="text-sm text-gray-500 text-center py-3 bg-gray-50 rounded-xl">
                  <Link to="/login" className="text-indigo-600 font-medium hover:underline">Log in</Link>
                  {' '}to claim this item.
                </p>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;