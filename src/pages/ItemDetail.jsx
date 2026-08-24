import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { ArrowLeft, Calendar, User, ShieldCheck, PackageSearch, Sparkles, Lock, MapPin, Tag } from 'lucide-react';
import { getItem, isLoggedIn, resolveItem } from '../api';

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
      className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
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

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState(null);
  const [resolving, setResolving] = useState(false);

  useEffect(() => {
    getItem(id).then(setItem).catch((err) => setError(err.message));
  }, [id]);

  async function handleResolve() {
    if (!window.confirm('Mark this item as returned/recovered? It will be removed from public listings.')) {
      return;
    }
    setResolving(true);
    try {
      await resolveItem(item.id);
      setItem({ ...item, status: 'resolved' });
    } catch (err) {
      alert(err.message);
    } finally {
      setResolving(false);
    }
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto text-center py-20 bg-white rounded-3xl border border-[#E3ECE8] p-8 shadow-xs">
        <p className="text-sm font-semibold text-[#C83722]">{error}</p>
        <Link
          to="/browse"
          className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#00875A] hover:underline"
        >
          <ArrowLeft size={14} /> Back to Browse
        </Link>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-[#52605B]">Loading item details...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Back Link */}
      <Link
        to="/browse"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#52605B] hover:text-[#111827] transition-colors"
      >
        <ArrowLeft size={15} /> Back to Directory
      </Link>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Visual Assets & Map */}
        <div className="lg:col-span-7 space-y-5">
          {/* Image */}
          {item.images && item.images.length > 0 ? (
            <div className="bg-white rounded-3xl border border-[#E3ECE8] p-2 shadow-xs overflow-hidden">
              <img
                src={item.images[0].image_url}
                alt=""
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
          ) : (
            <div className="w-full h-80 rounded-3xl bg-white border border-[#E3ECE8] shadow-xs flex flex-col items-center justify-center text-[#9CA3AF]">
              <PackageSearch size={48} className="stroke-[1.5]" />
              <p className="text-xs font-semibold mt-2">No photo uploaded</p>
            </div>
          )}

          {/* Location Map Preview */}
          {item.display_latitude && item.display_longitude && (
            <div className="bg-white rounded-3xl border border-[#E3ECE8] p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111827]">
                  <MapPin size={15} className="text-[#00875A]" />
                  Approximate Location
                </div>
                <span className="text-[11px] text-[#6B7280]">
                  Exact meetup location shared on approval
                </span>
              </div>
              
              <div className="rounded-2xl overflow-hidden border border-[#D5DFDA]">
                <MapContainer
                  center={[item.display_latitude, item.display_longitude]}
                  zoom={14}
                  style={{ height: '230px', width: '100%' }}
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

        {/* Right Column: Item Information & Action Buttons */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-[#E3ECE8] p-6 sm:p-8 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.03)] space-y-6">
            
            {/* Header badges */}
            <div className="flex items-center justify-between">
              <StatusBadge type={item.report_type} />
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#52605B] bg-[#F4F7F6] px-3 py-1 rounded-full border border-[#E3ECE8]">
                <Tag size={12} className="text-[#00875A]" />
                {item.category_name}
              </span>
            </div>

            {/* Confidential Notes if available */}
            {item.private_notes_display && (
              <div className="bg-[#FBE4DD]/60 border border-[#C83722]/20 rounded-2xl p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#C83722] uppercase tracking-wider">
                  <Lock size={13} />
                  <span>Private Verification Note (Only you)</span>
                </div>
                <p className="text-xs text-[#52605B] leading-relaxed">
                  {item.private_notes_display}
                </p>
              </div>
            )}

            {/* Description */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] mb-1">
                Public Description
              </h2>
              <p className="text-lg font-bold text-[#111827] leading-snug">
                {item.description}
              </p>
            </div>

            {/* Metadata Rows */}
            <div className="pt-4 border-t border-gray-100 space-y-3 text-xs text-[#52605B]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#6B7280]">
                  <Calendar size={15} /> Incident Date
                </span>
                <span className="font-semibold text-[#111827]">
                  {new Date(item.item_date).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#6B7280]">
                  <User size={15} /> Reported By
                </span>
                <span className="font-semibold text-[#111827]">
                  {item.reported_by}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              {isLoggedIn() && (
                <Link
                  to={`/items/${item.id}/matches`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#00875A] bg-[#D1ECE6] hover:bg-[#BFE5DD] transition-all shadow-xs"
                >
                  <Sparkles size={16} /> Check Candidate Matches
                </Link>
              )}

                {item.is_owner && item.status === 'active' && (
                  <button
                    onClick={handleResolve}
                    disabled={resolving}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-xs disabled:opacity-50"
                  >
                    {resolving ? 'Marking...' : `Mark as ${item.report_type === 'lost' ? 'Recovered' : 'Returned'}`}
                  </button>
                )}

                {item.status === 'resolved' && (
                  <p className="text-sm text-emerald-600 font-semibold text-center py-2">
                    ✓ This item has been {item.report_type === 'lost' ? 'recovered' : 'returned'}.
                  </p>
                )}

              {item.report_type === 'found' && (
                isLoggedIn() ? (
                  <Link
                    to={`/items/${item.id}/claim`}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#C83722] hover:bg-[#B32F1C] transition-all shadow-xs active:scale-[0.99]"
                  >
                    <ShieldCheck size={16} /> Claim This Item
                  </Link>
                ) : (
                  <div className="text-center py-3.5 px-4 bg-[#F4F7F6] rounded-2xl border border-[#E3ECE8]">
                    <p className="text-xs text-[#52605B]">
                      Is this item yours?{' '}
                      <Link to="/login" className="text-[#00875A] font-bold hover:underline">
                        Log in
                      </Link>{' '}
                      to submit a verification claim.
                    </p>
                  </div>
                )
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ItemDetail;
