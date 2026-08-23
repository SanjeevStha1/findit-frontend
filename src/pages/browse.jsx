import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { List, Map as MapIcon, PackageSearch, Calendar, ArrowRight, Filter } from 'lucide-react';
import { getItems, getCategories } from '../api';

const defaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function StatusBadge({ type }) {
  const isLost = type === 'lost';
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
        isLost
          ? 'bg-[#FBE4DD] text-[#C83722] border-[#C83722]/20'
          : 'bg-[#D1ECE6] text-[#00875A] border-[#00875A]/20'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isLost ? 'bg-[#C83722]' : 'bg-[#00875A]'}`} />
      {type}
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
    let isMounted = true;
    getItems({ report_type: reportType, category }).then((data) => {
      if (isMounted) {
        setItems(data || []);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [reportType, category]);

  const selectClass =
    'px-4 py-2.5 rounded-xl border border-[#D5DFDA] bg-white text-xs font-semibold text-[#1C2723] focus:outline-none focus:ring-2 focus:ring-[#00875A]/20 focus:border-[#00875A] transition-all shadow-xs';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">Browse Community Reports</h1>
          <p className="text-sm text-[#52605B] mt-1">
            Search lost and discovered belongings with interactive filters and spatial pins.
          </p>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#C83722] hover:bg-[#B32F1C] transition-all shadow-xs self-start sm:self-auto"
        >
          + Post Report
        </Link>
      </div>

      {/* Filter Toolbar styled after zig.ai */}
      <div className="bg-white rounded-2xl border border-[#E3ECE8] p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 text-xs font-bold text-[#6B7280] uppercase tracking-wider pl-2 pr-1 hidden sm:flex">
            <Filter size={14} className="text-[#00875A]" />
            Filters:
          </div>

          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className={selectClass}
          >
            <option value="">All Types (Lost &amp; Found)</option>
            <option value="lost">Lost Only</option>
            <option value="found">Found Only</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={selectClass}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* View Switcher Pill */}
        <div className="flex bg-[#F4F7F6] border border-[#E3ECE8] rounded-full p-1 ml-auto">
          <button
            onClick={() => setView('list')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              view === 'list'
                ? 'bg-white text-[#111827] shadow-xs'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <List size={14} /> List
          </button>
          <button
            onClick={() => setView('map')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              view === 'map'
                ? 'bg-white text-[#111827] shadow-xs'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <MapIcon size={14} /> Map
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
          <p className="text-sm font-medium text-[#52605B]">Loading reports...</p>
        </div>
      )}

      {!loading && view === 'list' && (
        <>
          {items.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#E3ECE8] py-16 px-4 flex flex-col items-center text-center text-[#9CA3AF] shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#F4F7F6] flex items-center justify-center mb-3 text-[#6B7280]">
                <PackageSearch size={26} />
              </div>
              <p className="text-base font-bold text-[#111827]">No items found</p>
              <p className="text-xs text-[#52605B] mt-1">Try resetting your filters to view more items.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((item) => (
                <Link
                  key={item.id}
                  to={`/items/${item.id}`}
                  className="group bg-white rounded-2xl border border-[#E3ECE8] p-4 shadow-xs hover:shadow-md hover:border-[#00875A]/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    {item.images && item.images.length > 0 ? (
                      <div className="w-full h-44 rounded-xl overflow-hidden mb-3.5 bg-gray-100 relative">
                        <img
                          src={item.images[0].image_url}
                          alt=""
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-44 rounded-xl mb-3.5 bg-[#F4F7F6] border border-[#E3ECE8] flex flex-col items-center justify-center text-[#9CA3AF]">
                        <PackageSearch size={32} />
                        <span className="text-[11px] font-medium mt-1">No Image Attached</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <StatusBadge type={item.report_type} />
                      <span className="text-[11px] text-[#9CA3AF] flex items-center gap-1 font-medium">
                        <Calendar size={12} />
                        {new Date(item.item_date).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#111827] text-base group-hover:text-[#00875A] transition-colors">
                      {item.category_name}
                    </h3>
                    <p className="text-xs text-[#52605B] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3.5 mt-3.5 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#00875A]">
                    <span>View Details</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}

      {!loading && view === 'map' && (
        <div className="rounded-3xl overflow-hidden border border-[#E3ECE8] shadow-xs bg-white p-2">
          <div className="rounded-2xl overflow-hidden">
            <MapContainer center={[27.7172, 85.324]} zoom={12} style={{ height: '540px', width: '100%' }}>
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
                      <div className="p-1 space-y-1">
                        <Link to={`/items/${item.id}`} className="font-bold text-[#00875A] hover:underline block">
                          {item.report_type.toUpperCase()} — {item.category_name}
                        </Link>
                        <p className="text-xs text-[#52605B] line-clamp-2">{item.description}</p>
                      </div>
                    </Popup>
                  </Marker>
                )
              ))}
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default Browse;
