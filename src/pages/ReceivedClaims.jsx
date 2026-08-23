import { useState, useEffect } from 'react';
import { Inbox, Check, X, MessageSquareQuote, ShieldCheck, User } from 'lucide-react';
import { getReceivedClaims, updateClaimStatus } from '../api';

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

function ReceivedClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);
  const [handoffText, setHandoffText] = useState('');

  function loadClaims() {
    getReceivedClaims().then((data) => {
      setClaims(data);
      setLoading(false);
    });
  }

  useEffect(() => {
    loadClaims();
  }, []);

  async function handleDecision(claimId, status) {
    await updateClaimStatus(claimId, status);
    loadClaims();
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-[#52605B]">Loading received claims...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Heading */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D5DFDA] shadow-2xs text-xs font-semibold text-[#00875A] mb-3">
          <ShieldCheck size={14} />
          <span>Claim Verification Desk</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#111827] tracking-tight">Received Claims ({claims.length})</h1>
        <p className="text-sm text-[#52605B] mt-1">
          Review ownership proof submitted by community members for items you have found.
        </p>
      </div>

      {claims.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E3ECE8] py-16 px-4 flex flex-col items-center text-center text-[#9CA3AF] shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F4F7F6] flex items-center justify-center mb-3 text-[#6B7280]">
            <Inbox size={26} />
          </div>
          <p className="text-base font-bold text-[#111827]">No claims received yet</p>
          <p className="text-xs text-[#52605B] mt-1">
            When someone files an ownership claim for your found items, it will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div
              key={claim.id}
              className="bg-white rounded-2xl border border-[#E3ECE8] p-6 shadow-xs hover:shadow-md transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div>
                  <h3 className="font-bold text-base text-[#111827]">
                    {claim.item_description}
                  </h3>
                  <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
                    <User size={13} />
                    Claimed by <span className="font-semibold text-[#111827]">{claim.claimant_username}</span>
                  </p>
                </div>
                <div className="self-start sm:self-auto">
                  <StatusPill status={claim.status} />
                </div>
              </div>

              {/* Claimant's Answer */}
              <div className="bg-[#F4F7F6] rounded-xl p-4 border border-[#E3ECE8] space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#52605B]">
                  <MessageSquareQuote size={14} className="text-[#00875A]" />
                  <span>Submitted Verification Details:</span>
                </div>
                <p className="text-sm text-[#111827] italic leading-relaxed">
                  "{claim.verification_answer}"
                </p>
              </div>

              {claim.status === 'approved' && claim.claimant_email && (
                <div className="bg-[#D1ECE6] border border-[#00875A]/20 rounded-xl p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#00875A] mb-1">
                    <MessageSquareQuote size={14} />
                    <span>Claimant's contact:</span>
                  </div>
                  <p className="text-sm text-[#111827]">
                    <span className="font-semibold">{claim.claimant_username}</span> — {claim.claimant_email}
                  </p>
                </div>
              )}

              {/* Action Buttons for Pending State */}
              {claim.status === 'pending' && (
                  <>
                    {approvingId === claim.id ? (
                      <div className="mt-3 space-y-2">
                        <textarea
                          value={handoffText}
                          onChange={(e) => setHandoffText(e.target.value)}
                          placeholder="Phone number, preferred meeting spot, or other instructions..."
                          rows={2}
                          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={async () => {
                              await updateClaimStatus(claim.id, 'approved', handoffText);
                              setApprovingId(null);
                              setHandoffText('');
                              loadClaims();
                            }}
                            className="flex-1 py-2 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-all"
                          >
                            Confirm Approval
                          </button>
                          <button
                            onClick={() => setApprovingId(null)}
                            className="px-4 py-2 rounded-xl font-medium text-gray-500 border border-gray-200 hover:bg-gray-50 transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => setApprovingId(claim.id)}
                          className="flex-1 py-2.5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-all"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleDecision(claim.id, 'rejected')}
                          className="flex-1 py-2.5 rounded-xl font-semibold text-red-600 bg-white border border-red-200 hover:bg-red-50 transition-all"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </>
                )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReceivedClaims;
