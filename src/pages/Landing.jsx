import { Link } from 'react-router-dom';
import { Search, MapPin, ScanSearch, ShieldCheck, Sparkles } from 'lucide-react';

function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="text-center py-16 md:py-24">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-6">
          <Sparkles size={14} /> AI-powered matching for Kathmandu
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Lost something?
          <br />
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Let's find it together.
          </span>
        </h1>
        <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto">
          Report what you've lost or found, and let FindIt automatically
          match reports across the city — smarter and faster than a lost
          notice board.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/report"
            className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-200 transition-all hover:scale-105"
          >
            Report an Item
          </Link>
          <Link
            to="/browse"
            className="px-6 py-3 rounded-full font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 transition-all flex items-center gap-2"
          >
            <Search size={18} /> Browse Reports
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 border-t border-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          How it works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Step
            icon={<MapPin size={22} />}
            title="Report"
            desc="Describe what you lost or found — category, photo, date, and location on the map."
          />
          <Step
            icon={<ScanSearch size={22} />}
            title="Match"
            desc="Our matching engine compares reports by description, location, date, and photo similarity."
          />
          <Step
            icon={<ShieldCheck size={22} />}
            title="Reunite"
            desc="Claim an item with verification details, get approved by the finder, and arrange return safely."
          />
        </div>
      </section>
    </div>
  );
}

function Step({ icon, title, desc }) {
  return (
    <div className="text-center">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center mb-4 shadow-lg shadow-indigo-100">
        {icon}
      </div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-xs mx-auto">{desc}</p>
    </div>
  );
}

export default Landing;