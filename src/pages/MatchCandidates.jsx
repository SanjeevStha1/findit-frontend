import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMatches, getItem } from '../api';

function scoreColor(score) {
  if (score >= 0.7) return 'green';
  if (score >= 0.4) return 'orange';
  return 'gray';
}

function MatchCandidates() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getItem(id), getMatches(id)]).then(([itemData, matchData]) => {
      setItem(itemData);
      setMatches(matchData);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p>Loading matches...</p>;

  return (
    <div>
      <Link to={`/items/${id}`}>&larr; Back to Report</Link>
      <h1>Possible Matches</h1>
      {item && (
        <p>
          For your <strong>{item.report_type}</strong> report: {item.description}
        </p>
      )}

      {matches.length === 0 && (
        <p>No candidate matches found yet. Check back later as new reports come in.</p>
      )}

      <ul>
        {matches.map((m) => (
          <li key={m.match_id} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
            <p>
              <strong style={{ color: scoreColor(m.score) }}>
                Match Confidence: {Math.round(m.score * 100)}%
              </strong>
            </p>
            <p>
              <Link to={`/items/${m.other_item_id}`}>
                {m.other_item_category}: {m.other_item_description}
              </Link>
            </p>
            <details>
              <summary>Why this match?</summary>
              <ul>
                <li>Category match: {Math.round(m.score_breakdown.category * 100)}%</li>
                <li>
                  Distance: {Math.round(m.score_breakdown.distance * 100)}%
                  {' '}({m.score_breakdown.distance_km} km apart)
                </li>
                <li>Date proximity: {Math.round(m.score_breakdown.date * 100)}%</li>
                <li>Description similarity: {Math.round(m.score_breakdown.text * 100)}%</li>
              </ul>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MatchCandidates;