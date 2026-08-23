import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin as MapPinIcon, Check, Sparkles, FileText, Lock } from 'lucide-react';
import {
  getCategories,
  createItem,
  isLoggedIn,
  uploadImageToCloudinary,
  attachImageToItem,
} from '../api';
import LocationPicker from '../components/LocationPicker';

function ReportItem() {
  const [categories, setCategories] = useState([]);
  const [reportType, setReportType] = useState('lost');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [itemDate, setItemDate] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const [privateNotes, setPrivateNotes] = useState('');

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/login');
      return;
    }
    let isMounted = true;
    getCategories().then((cats) => {
      if (isMounted && cats) {
        setCategories(cats);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setUploading(true);

    try {
      const item = await createItem({
        report_type: reportType,
        category: Number(category),
        description,
        item_date: itemDate,
        latitude: Number(latitude),
        longitude: Number(longitude),
        private_notes: privateNotes,
      });

      if (photo) {
        const imageUrl = await uploadImageToCloudinary(photo);
        await attachImageToItem(item.id, imageUrl);
      }

      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-20 bg-white rounded-3xl border border-[#E3ECE8] p-8 shadow-xs my-8">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#D1ECE6] text-[#00875A] flex items-center justify-center mb-5 shadow-xs">
          <Check size={32} className="stroke-[3]" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#111827] tracking-tight">Report Registered!</h2>
        <p className="text-[#52605B] text-sm mt-2">
          Your report is now live in Kathmandu's network. Redirecting to your dashboard...
        </p>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-[#D5DFDA] bg-white text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00875A]/20 focus:border-[#00875A] transition-all text-sm';
  const labelClass = 'block text-xs font-bold uppercase tracking-wider text-[#374151] mb-2';

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Heading */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D5DFDA] shadow-2xs text-xs font-semibold text-[#00875A] mb-3">
          <Sparkles size={13} />
          <span>Geo-tagged item reporting</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">Submit an Item Report</h1>
        <p className="text-sm text-[#52605B] mt-1">
          Provide accurate details to assist our real-time spatial and semantic matching engine.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Toggle Pill */}
        <div className="bg-white p-1.5 rounded-full border border-[#D5DFDA] shadow-xs inline-flex gap-1">
          <button
            type="button"
            onClick={() => setReportType('lost')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              reportType === 'lost'
                ? 'bg-[#C83722] text-white shadow-xs'
                : 'text-[#52605B] hover:text-[#111827]'
            }`}
          >
            I Lost Something
          </button>
          <button
            type="button"
            onClick={() => setReportType('found')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              reportType === 'found'
                ? 'bg-[#00875A] text-white shadow-xs'
                : 'text-[#52605B] hover:text-[#111827]'
            }`}
          >
            I Found Something
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-[#E3ECE8] p-6 sm:p-8 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.03)] space-y-6">
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className={inputClass}
              >
                <option value="">-- Choose Category --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                Date &amp; Time {reportType === 'lost' ? 'Lost' : 'Found'}
              </label>
              <input
                type="datetime-local"
                value={itemDate}
                onChange={(e) => setItemDate(e.target.value)}
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Public Item Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={3}
              placeholder="e.g. Midnight Blue iPhone 14 with transparent case, found on table at Himalayan Java cafe..."
              className={inputClass}
            />
          </div>

          {/* Private notes */}
          <div className="bg-[#F4F7F6] rounded-2xl p-4 sm:p-5 border border-[#E3ECE8] space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C2723]">
              <Lock size={14} className="text-[#00875A]" />
              Private Verification Details (Confidential)
            </label>
            <p className="text-xs text-[#52605B]">
              Only you will see this. It will be used to test other people's claims before you approve returns.
            </p>
            <textarea
              value={privateNotes}
              onChange={(e) => setPrivateNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Serial # endings, stickers on backside, exact card numbers or contents inside..."
              className={inputClass}
            />
          </div>

          {/* Map Location Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#374151]">
                <MapPinIcon size={14} className="text-[#00875A]" />
                Incident Location Pin
              </label>
              <span className="text-xs text-[#6B7280]">
                {latitude && longitude ? `Lat: ${Number(latitude).toFixed(4)}, Lng: ${Number(longitude).toFixed(4)}` : 'Click on map to pin'}
              </span>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D5DFDA] shadow-xs">
              <LocationPicker
                onLocationChange={(lat, lng) => {
                  setLatitude(lat);
                  setLongitude(lng);
                }}
              />
            </div>
          </div>

          {/* Photo upload container */}
          <div>
            <label className={labelClass}>Attach Photo (Optional)</label>
            <label className="flex flex-col items-center justify-center gap-2.5 border-2 border-dashed border-[#D5DFDA] rounded-2xl py-7 px-4 cursor-pointer hover:border-[#00875A] hover:bg-[#D1ECE6]/10 transition-all text-center">
              <div className="w-10 h-10 rounded-full bg-[#F4F7F6] flex items-center justify-center text-[#52605B]">
                <Upload size={18} />
              </div>
              <span className="text-xs font-medium text-[#111827]">
                {photo ? photo.name : 'Click to select or drag photo here'}
              </span>
              <span className="text-[11px] text-[#9CA3AF]">
                Supports JPG, PNG, WEBP
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>

        </div>

        {error && (
          <div className="text-xs text-[#C83722] bg-[#FBE4DD] border border-[#C83722]/20 rounded-xl px-4 py-3 font-medium">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="w-full py-4 rounded-full font-bold uppercase tracking-wider text-xs text-white bg-[#C83722] hover:bg-[#B32F1C] active:scale-[0.99] shadow-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <FileText size={16} />
          {uploading ? 'Registering & Uploading...' : 'Submit Report'}
        </button>

      </form>
    </div>
  );
}

export default ReportItem;
