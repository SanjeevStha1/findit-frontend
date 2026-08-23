import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, MessageSquareQuote, PhoneCall } from 'lucide-react';
import { getMyClaims } from '../api';

function StatusPill({ status }) {
  const styles = {
    pending: 'bg-[#FEF3C7] text-[#D97706] border-[#D97706]/20',
    approved: 'bg-[#D1ECE6] text-[#00875A] border-[#00875A]/20',
    rejected: 'bg-[#FBE4DD] text-[#C83722] border-[#C83722]/20',
  };
  return (
    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${styles[status] || styles.pending}`}>
      {status}
    </span>
  );
}

function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyClaims().then((data) => {
      setClaims(data || []);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-[#52605B]">Loading your claims...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">My Claims</h1>
        <p className="text-sm text-[#52605B] mt-1">Claims you've submitted on found items.</p>
      </div>

      {claims.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E3ECE8] py-16 px-4 flex flex-col items-center text-center text-[#9CA3AF] shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F4F7F6] flex items-center justify-center mb-3 text-[#6B7280]">
            <Inbox size={26} />
          </div>
          <p className="text-base font-bold text-[#111827]">No claims submitted yet</p>
          <p className="text-xs text-[#52605B] mt-1">
            When you claim a found item, its status will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div key={claim.id} className="bg-white rounded-2xl border border-[#E3ECE8] p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <Link
                  to={`/items/${claim.item}`}
                  className="font-bold text-base text-[#111827] hover:text-[#00875A] transition-colors"
                >
                  {claim.item_description}
                </Link>
                <StatusPill status={claim.status} />
              </div>

              <div className="bg-[#F4F7F6] rounded-xl p-4 border border-[#E3ECE8] space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#52605B]">
                  <MessageSquareQuote size={14} className="text-[#00875A]" />
                  <span>Your Verification Answer:</span>
                </div>
                <p className="text-sm text-[#111827] italic leading-relaxed">
                  "{claim.verification_answer}"
                </p>
              </div>

              {claim.status === 'approved' && (
                <div className="bg-[#D1ECE6] border border-[#00875A]/20 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00875A]">
                    <PhoneCall size={14} />
                    <span>Contact the finder to arrange pickup:</span>
                    </div>
                    {claim.handoff_details && (
                    <p className="text-sm text-[#111827]">{claim.handoff_details}</p>
                    )}
                    {claim.finder_email && (
                    <p className="text-sm text-[#111827]">
                        <span className="font-semibold">{claim.finder_username}</span> — {claim.finder_email}
                    </p>
                    )}
                </div>
                )}

              {claim.status === 'rejected' && (
                <p className="text-sm text-[#52605B]">This claim was not approved by the finder.</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyClaims;