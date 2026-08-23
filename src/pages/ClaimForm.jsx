import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';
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
      <div className="max-w-md mx-auto text-center py-20 bg-white rounded-3xl border border-[#E3ECE8] p-8 shadow-xs my-8">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#D1ECE6] text-[#00875A] flex items-center justify-center mb-5 shadow-xs">
          <CheckCircle2 size={32} className="stroke-[2.5]" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#111827] tracking-tight">Claim Submitted!</h2>
        <p className="text-[#52605B] text-sm mt-2">
          The finder will review your private verification details. Redirecting to your dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Back Link */}
      <Link
        to={`/items/${id}`}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#52605B] hover:text-[#111827] transition-colors"
      >
        <ArrowLeft size={15} /> Back to Report
      </Link>

      {/* Header card */}
      <div className="text-left space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D5DFDA] shadow-2xs text-xs font-semibold text-[#00875A]">
          <ShieldCheck size={14} />
          <span>Ownership Verification Gateway</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">Claim This Item</h1>
        <p className="text-sm text-[#52605B] leading-relaxed">
          Provide confidential details that only the true owner would know — such as exact internal contents, serial numbers, wallpapers, or marks.
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-3xl border border-[#E3ECE8] p-7 sm:p-8 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.03)]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-2 flex items-center gap-1.5">
              <Lock size={13} className="text-[#00875A]" />
              Private Verification Details
            </label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={5}
              required
              placeholder="e.g. The wallet contains my Nabil Bank card ending in 4092 and student ID with my name. There is a small scratch on the front fold."
              className="w-full px-4 py-3 rounded-xl border border-[#D5DFDA] bg-white text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00875A]/20 focus:border-[#00875A] transition-all text-sm leading-relaxed"
            />
          </div>

          {error && (
            <div className="text-xs text-[#C83722] bg-[#FBE4DD] border border-[#C83722]/20 rounded-xl px-4 py-3 font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full font-bold uppercase tracking-wider text-xs text-white bg-[#C83722] hover:bg-[#B32F1C] active:scale-[0.99] shadow-xs transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <ShieldCheck size={16} />
            {loading ? 'Submitting Claim...' : 'Send Verification Claim'}
          </button>
        </form>
      </div>

    </div>
  );
}

export default ClaimForm;
