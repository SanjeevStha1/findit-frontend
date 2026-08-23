import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import { getMatches, getItem } from '../api';

function ConfidenceRing({ score }) {
  const pct = Math.round(score * 100);
  const color = score >= 0.7 ? '#00875A' : score >= 0.4 ? '#D97706' : '#9CA3AF';
  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      <svg className="w-14 h-14 -rotate-90">
        <circle cx="28" cy="28" r="20" stroke="#E3ECE8" strokeWidth="5" fill="none" />
        <circle
          cx="28"
          cy="28"
          r="20"
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold" style={{ color }}>
        {pct}%
      </span>
    </div>
  );
}

function ScoreBar({ label, value }) {
  const pct = Math.round(value * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] font-medium text-[#52605B]">
        <span>{label}</span>
        <span className="font-bold text-[#111827]">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-[#E3ECE8] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#00875A]"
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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#00875A] border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-[#52605B]">Finding candidate matches...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back navigation */}
      <Link
        to={`/items/${id}`}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#52605B] hover:text-[#111827] transition-colors"
      >
        <ArrowLeft size={15} /> Back to Report
      </Link>

      {/* Header */}
      <div className="bg-white rounded-3xl border border-[#E3ECE8] p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00875A] mb-2">
          <Sparkles size={16} />
          <span>AI Proximity &amp; Feature Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
          Candidate Matches ({matches.length})
        </h1>
        {item && (
          <p className="text-xs text-[#52605B] mt-1.5 leading-relaxed">
            Evaluating matches against your <span className="font-bold text-[#111827] uppercase">{item.report_type}</span> item:{' '}
            <span className="italic">"{item.description}"</span>
          </p>
        )}
      </div>

      {matches.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E3ECE8] py-16 px-4 flex flex-col items-center text-center text-[#9CA3AF] shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#F4F7F6] flex items-center justify-center mb-3 text-[#6B7280]">
            <Sparkles size={26} />
          </div>
          <p className="text-base font-bold text-[#111827]">No candidate matches found yet</p>
          <p className="text-xs text-[#52605B] mt-1">
            As more reports are pinned near this location, candidate items will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {matches.map((m) => (
            <div
              key={m.match_id}
              className="bg-white rounded-2xl border border-[#E3ECE8] p-5 shadow-xs hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <ConfidenceRing score={m.score} />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00875A] bg-[#D1ECE6] px-2.5 py-0.5 rounded-full">
                      {m.other_item_category}
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      Match ID: #{m.other_item_id}
                    </span>
                  </div>
                  
                  <Link
                    to={`/items/${m.other_item_id}`}
                    className="font-bold text-[#111827] hover:text-[#00875A] transition-colors block text-base truncate mt-1"
                  >
                    {m.other_item_description}
                  </Link>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    to={`/items/${m.other_item_id}`}
                    className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#111827] bg-[#F4F7F6] hover:bg-gray-200/80 border border-[#D5DFDA] transition-all"
                  >
                    Inspect <ArrowRight size={13} />
                  </Link>
                  <button
                    onClick={() => setOpenId(openId === m.match_id ? null : m.match_id)}
                    className="p-2 rounded-full hover:bg-gray-100 text-[#52605B] transition-colors"
                    aria-label="Toggle breakdown"
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-200 ${
                        openId === m.match_id ? 'rotate-180 text-[#00875A]' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Collapsible Score Breakdown */}
              {openId === m.match_id && (
                <div className="mt-4 pt-4 border-t border-[#E3ECE8] space-y-3 bg-[#F4F7F6] p-4 rounded-xl">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#111827] mb-2">
                    Confidence Matrix Breakdown
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <ScoreBar label="Category Alignment" value={m.score_breakdown.category} />
                    <ScoreBar
                      label={`Distance Proximity (${m.score_breakdown.distance_km || 1.5} km)`}
                      value={m.score_breakdown.distance}
                    />
                    <ScoreBar label="Timeline Closeness" value={m.score_breakdown.date} />
                    <ScoreBar label="Text Semantic Closeness" value={m.score_breakdown.text} />
                    {m.score_breakdown.image !== undefined && (
                      <ScoreBar label="Visual Photo Similarity" value={m.score_breakdown.image} />
                    )}
                  </div>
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
