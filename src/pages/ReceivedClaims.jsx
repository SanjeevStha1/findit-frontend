import { useState, useEffect } from 'react';
import { Inbox, Check, X, MessageSquareQuote } from 'lucide-react';
import { getReceivedClaims, updateClaimStatus } from '../api';

function StatusPill({ status }) {
  const styles = {
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    approved: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    rejected: 'bg-red-50 text-red-600 border-red-100',
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${styles[status]}`}>
      {status.toUpperCase()}
    </span>
  );
}

function ReceivedClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <p className="text-gray-400 text-center py-16">Loading claims...</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Claims Inbox</h1>
      <p className="text-gray-500 mb-8">Review claims submitted on your found items.</p>

      {claims.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 py-16 flex flex-col items-center text-gray-400">
          <Inbox size={28} />
          <p className="mt-3 text-sm">No claims received yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div key={claim.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{claim.item_description}</p>
                  <p className="text-sm text-gray-500">Claimed by {claim.claimant_username}</p>
                </div>
                <StatusPill status={claim.status} />
              </div>

              <div className="flex gap-2 bg-gray-50 rounded-xl p-3 mb-4">
                <MessageSquareQuote size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600 italic">{claim.verification_answer}</p>
              </div>

              {claim.status === 'pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDecision(claim.id, 'approved')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-lg hover:shadow-emerald-100 transition-all"
                  >
                    <Check size={16} /> Approve
                  </button>
                  <button
                    onClick={() => handleDecision(claim.id, 'rejected')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-semibold text-red-600 bg-white border border-red-200 hover:bg-red-50 transition-all"
                  >
                    <X size={16} /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReceivedClaims;