import { Link } from 'react-router-dom';
import { Search, MapPin, ScanSearch, ShieldCheck, Sparkles, Check, ArrowRight, Smartphone } from 'lucide-react';

function Landing() {
  return (
    <div className="space-y-20 md:space-y-28">
      {/* Hero Section styled after zig.ai */}
      <section className="relative pt-4 pb-12 md:py-16 overflow-hidden">
        {/* Subtle decorative background angled lines */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="20%" x2="100%" y2="80%" stroke="#D5DFDA" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="0" y1="70%" x2="100%" y2="30%" stroke="#D5DFDA" strokeWidth="1" strokeDasharray="6 6" />
          </svg>
        </div>

        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D5DFDA] shadow-xs text-xs font-semibold text-[#1C2723]">
              <Sparkles size={14} className="text-[#00875A]" />
              <span>AI-Powered Lost &amp; Found for Kathmandu</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] leading-[1.1]">
              Lose something?
              <br />
              <span className="text-[#00875A]">FindIt handles the rest.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#52605B] max-w-xl leading-relaxed">
              Your intelligent city-wide recovery network. We analyze reports, cross-match locations and photos in real time, and verify ownership securely.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to="/report"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-base font-semibold text-white bg-[#C83722] hover:bg-[#B32F1C] shadow-sm active:scale-[0.98] transition-all text-center"
              >
                Report an Item
              </Link>
              <Link
                to="/browse"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-[#1C2723] bg-white border border-[#D5DFDA] hover:border-[#1C2723] hover:bg-gray-50 active:scale-[0.98] transition-all text-center"
              >
                <Search size={18} />
                Browse Reports
              </Link>
            </div>

            {/* Trust Indicator */}
            <div className="pt-4 flex items-center gap-6 text-xs text-[#6B7280]">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00875A]" />
                <span>Geospatial Proximity Match</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00875A]" />
                <span>Private Ownership Verification</span>
              </div>
            </div>
          </div>

          {/* Right Hero: Floating Action Cards in zig.ai style */}
          <div className="lg:col-span-5 relative space-y-4">
            
            {/* Card 1: Item Reported */}
            <div className="bg-white rounded-2xl border border-[#E3ECE8] p-4 sm:p-5 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4 transition-transform hover:-translate-y-0.5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#D1ECE6] text-[#00875A] flex items-center justify-center flex-shrink-0">
                  <Smartphone size={22} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[#00875A] uppercase tracking-wider">Just Now</div>
                  <div className="text-base font-bold text-[#111827]">Found iPhone 14</div>
                  <div className="text-xs text-[#6B7280]">Cafe Coffee Day, Thamel</div>
                </div>
              </div>
              <div className="w-7 h-7 rounded-full bg-[#00875A] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <Check size={14} className="stroke-[3]" />
              </div>
            </div>

            {/* Card 2: AI Match Found */}
            <div className="bg-white rounded-2xl border border-[#E3ECE8] p-4 sm:p-5 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4 transition-transform hover:-translate-y-0.5 sm:translate-x-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#D7E8F6] text-[#1E6091] flex items-center justify-center flex-shrink-0">
                  <ScanSearch size={22} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[#1E6091] uppercase tracking-wider">98% Confidence</div>
                  <div className="text-base font-bold text-[#111827]">Candidate Match Found</div>
                  <div className="text-xs text-[#6B7280]">Matched with lost report from New Road</div>
                </div>
              </div>
              <div className="w-7 h-7 rounded-full bg-[#00875A] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <Check size={14} className="stroke-[3]" />
              </div>
            </div>

            {/* Card 3: Ownership Verified */}
            <div className="bg-white rounded-2xl border border-[#E3ECE8] p-4 sm:p-5 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4 transition-transform hover:-translate-y-0.5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#FBE4DD] text-[#C83722] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[#C83722] uppercase tracking-wider">Claim Verified</div>
                  <div className="text-base font-bold text-[#111827]">Wallet Reunited</div>
                  <div className="text-xs text-[#6B7280]">Confirmed via secret security questions</div>
                </div>
              </div>
              <div className="w-7 h-7 rounded-full bg-[#00875A] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                <Check size={14} className="stroke-[3]" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* How it works */}
      <section className="py-12 border-t border-[#E3ECE8]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight">
            How FindIt Works
          </h2>
          <p className="text-base text-[#52605B] mt-2">
            A seamless three-step pipeline engineered to bring lost belongings back to their owners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <Step
            stepNumber="01"
            icon={<MapPin size={22} />}
            iconBg="bg-[#D1ECE6] text-[#00875A]"
            title="Pin &amp; Report"
            desc="Report what was lost or discovered with accurate map coordinates, time of incident, photos, and private verification notes."
          />
          <Step
            stepNumber="02"
            icon={<ScanSearch size={22} />}
            iconBg="bg-[#D7E8F6] text-[#1E6091]"
            title="Real-Time Analysis"
            desc="Our matching engine instantly calculates geospatial distance, timestamp closeness, and semantic similarity to surface candidate matches."
          />
          <Step
            stepNumber="03"
            icon={<ShieldCheck size={22} />}
            iconBg="bg-[#FBE4DD] text-[#C83722]"
            title="Safe Claim &amp; Return"
            desc="Submit private ownership details that only the genuine owner would know. Once approved by the finder, arrange safe collection."
          />
        </div>
      </section>

      {/* Categories Banner */}
      <section className="bg-white rounded-3xl border border-[#E3ECE8] p-8 md:p-12 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#111827]">
              Ready to recover what's yours?
            </h3>
            <p className="text-sm text-[#52605B] max-w-lg">
              Explore Kathmandu's community database of electronics, wallets, IDs, keys, and accessories.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/report"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#C83722] hover:bg-[#B32F1C] transition-all"
            >
              Start a Report
            </Link>
            <Link
              to="/browse"
              className="px-6 py-3 rounded-full text-sm font-semibold text-[#1C2723] bg-[#F4F7F6] hover:bg-gray-200/80 border border-[#D5DFDA] transition-all flex items-center gap-1.5"
            >
              Search Database <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Step({ stepNumber, icon, iconBg, title, desc }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E3ECE8] p-7 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
            {icon}
          </div>
          <span className="text-xs font-bold text-[#9CA3AF] tracking-widest uppercase">
            Step {stepNumber}
          </span>
        </div>
        <h3 className="text-xl font-bold text-[#111827] mb-2">{title}</h3>
        <p className="text-sm text-[#52605B] leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

export default Landing;
