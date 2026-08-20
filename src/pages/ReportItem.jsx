import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, createItem, isLoggedIn } from '../api';
import LocationPicker from '../components/LocationPicker';
import { uploadImageToCloudinary, attachImageToItem } from '../api';

function ReportItem() {
  const [categories, setCategories] = useState([]);
  const [reportType, setReportType] = useState('lost');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [itemDate, setItemDate] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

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

  if (success) return <p>Report submitted successfully! Redirecting...</p>;

  return (
    <div>
      <h1>Report an Item</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Type</label>
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>

        <div>
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="">-- Select --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Photo (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
          />
        </div>

        <div>
          <label>Date/Time {reportType === 'lost' ? 'Lost' : 'Found'}</label>
          <input
            type="datetime-local"
            value={itemDate}
            onChange={(e) => setItemDate(e.target.value)}
            required
          />
        </div>

        <div>
            <label>Location</label>
            <LocationPicker
                onLocationChange={(lat, lng) => {
                setLatitude(lat);
                setLongitude(lng);
                }}
            />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" disabled={uploading}>
          {uploading ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
}

export default ReportItem;