import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { submitClaim } from '../api';

function ClaimForm() {
  const { id } = useParams();
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await submitClaim(id, answer);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
          <CheckCircle2 size={30} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Claim submitted!</h2>
        <p className="text-gray-500 mt-1">The finder will review it shortly.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <Link to={`/items/${id}`} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6">
        <ArrowLeft size={16} /> Back to Report
      </Link>

      <div className="flex items-center gap-2 mb-1">
        <ShieldCheck size={22} className="text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-900">Claim This Item</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Describe details only the true owner would know — contents, brand,
        a scratch or mark, a serial number — to help the finder verify it's yours.
      </p>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Identifying details
          </label>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={5}
            required
            placeholder="e.g. It has a small scratch on the back and my student ID card inside..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Claim'}
        </button>
      </form>
    </div>
  );
}

export default ClaimForm;