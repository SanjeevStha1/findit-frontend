import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Sparkles } from 'lucide-react';
import { getMatches, getItem } from '../api';

function ConfidenceRing({ score }) {
  const pct = Math.round(score * 100);
  const color = score >= 0.7 ? '#059669' : score >= 0.4 ? '#d97706' : '#9ca3af';
  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      <svg className="w-14 h-14 -rotate-90">
        <circle cx="28" cy="28" r="20" stroke="#f3f4f6" strokeWidth="6" fill="none" />
        <circle
          cx="28" cy="28" r="20"
          stroke={color}
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color }}>
        {pct}%
      </span>
    </div>
  );
}

function ScoreBar({ label, value }) {
  const pct = Math.round(value * 100);
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{label}</span>
        <span className="font-medium text-gray-700">{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function MatchCandidates() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    Promise.all([getItem(id), getMatches(id)]).then(([itemData, matchData]) => {
      setItem(itemData);
      setMatches(matchData);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p className="text-gray-400 text-center py-16">Finding matches...</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <Link to={`/items/${id}`} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6">
        <ArrowLeft size={16} /> Back to Report
      </Link>

      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={20} className="text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-900">Possible Matches</h1>
      </div>
      {item && (
        <p className="text-gray-500 mb-8">
          For your <strong>{item.report_type}</strong> report: {item.description}
        </p>
      )}

      {matches.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 py-16 flex flex-col items-center text-gray-400">
          <Sparkles size={28} />
          <p className="mt-3 text-sm">No candidate matches found yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {matches.map((m) => (
            <div key={m.match_id} className="bg-white rounded-2xl border border-gray-100 p-4">
              <div className="flex items-center gap-4">
                <ConfidenceRing score={m.score} />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/items/${m.other_item_id}`}
                    className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors"
                  >
                    {m.other_item_category}
                  </Link>
                  <p className="text-sm text-gray-500 truncate">{m.other_item_description}</p>
                </div>
                <button
                  onClick={() => setOpenId(openId === m.match_id ? null : m.match_id)}
                  className="p-2 rounded-full hover:bg-gray-50 text-gray-400 flex-shrink-0"
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${openId === m.match_id ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              {openId === m.match_id && (
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                  <ScoreBar label="Category" value={m.score_breakdown.category} />
                  <ScoreBar
                    label={`Distance (${m.score_breakdown.distance_km} km)`}
                    value={m.score_breakdown.distance}
                  />
                  <ScoreBar label="Date proximity" value={m.score_breakdown.date} />
                  <ScoreBar label="Description similarity" value={m.score_breakdown.text} />
                      {m.score_breakdown.image !== undefined && (
                        <ScoreBar label="Photo similarity" value={m.score_breakdown.image} />
                      )}
                </div>
              )}
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MatchCandidates;