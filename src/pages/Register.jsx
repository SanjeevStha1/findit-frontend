import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, MapPin } from 'lucide-react';
import { register, login } from '../api';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(username, email, password);
      await login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-6">
      <div className="w-full max-w-md">
        
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#00875A] text-white shadow-sm shadow-[#00875A]/20 mb-4">
            <MapPin size={26} className="stroke-[2.5]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">Create an Account</h1>
          <p className="text-[#52605B] text-sm mt-1.5">Join Kathmandu's smart recovery and reporting community</p>
        </div>

        {/* Floating Form Card */}
        <div className="bg-white rounded-3xl border border-[#E3ECE8] p-7 sm:p-9 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.04)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Choose a username"
                className="w-full px-4 py-3 rounded-xl border border-[#D5DFDA] bg-white text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00875A]/20 focus:border-[#00875A] transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
                className="w-full px-4 py-3 rounded-xl border border-[#D5DFDA] bg-white text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00875A]/20 focus:border-[#00875A] transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-[#D5DFDA] bg-white text-[#111827] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00875A]/20 focus:border-[#00875A] transition-all text-sm"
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
              className="w-full py-3.5 rounded-full font-semibold text-white bg-[#C83722] hover:bg-[#B32F1C] active:scale-[0.99] transition-all shadow-xs disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
            >
              <UserPlus size={17} />
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>

        {/* Footer Link */}
        <p className="text-center text-sm text-[#52605B] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#00875A] font-semibold hover:underline">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
