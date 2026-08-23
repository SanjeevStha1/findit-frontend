import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin as MapPinIcon } from 'lucide-react';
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
    getCategories().then(setCategories);
  }, []);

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
      <div className="max-w-lg mx-auto text-center py-20">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-3xl mb-4">
          ✓
        </div>
        <h2 className="text-xl font-bold text-gray-900">Report submitted!</h2>
        <p className="text-gray-500 mt-1">Redirecting to your dashboard...</p>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all';
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1.5';

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Report an Item</h1>
      <p className="text-gray-500 mb-8">Fill in as much detail as you can — it helps matching.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type toggle */}
        <div className="flex bg-gray-100 rounded-xl p-1 w-fit">
          {['lost', 'found'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setReportType(t)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                reportType === t
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t === 'lost' ? 'I Lost Something' : 'I Found Something'}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className={labelClass}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className={inputClass}
            >
              <option value="">-- Select --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              placeholder="Color, brand, distinguishing marks..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Private Verification Notes (optional, only you can see this)</label>
            <textarea
              value={privateNotes}
              onChange={(e) => setPrivateNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Exact serial number, a hidden scratch, contents only the owner would know..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Date/Time {reportType === 'lost' ? 'Lost' : 'Found'}
            </label>
            <input
              type="datetime-local"
              value={itemDate}
              onChange={(e) => setItemDate(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={`${labelClass} flex items-center gap-1.5`}>
              <MapPinIcon size={15} /> Location
            </label>
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <LocationPicker
                onLocationChange={(lat, lng) => {
                  setLatitude(lat);
                  setLongitude(lng);
                }}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Photo (optional)</label>
            <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl py-8 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all">
              <Upload size={22} className="text-gray-400" />
              <span className="text-sm text-gray-500">
                {photo ? photo.name : 'Click to upload a photo'}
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
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-50"
        >
          {uploading ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
}

export default ReportItem;