import { useState, useEffect } from 'react';
import { getReceivedClaims, updateClaimStatus } from '../api';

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
    loadClaims(); // refresh the list after a decision
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>Claims on My Reports</h1>
      {claims.length === 0 && <p>No claims received yet.</p>}
      <ul>
        {claims.map((claim) => (
          <li key={claim.id} style={{ marginBottom: '15px' }}>
            <p><strong>Item:</strong> {claim.item_description}</p>
            <p><strong>Claimant:</strong> {claim.claimant_username}</p>
            <p><strong>Their answer:</strong> {claim.verification_answer}</p>
            <p><strong>Status:</strong> {claim.status}</p>
            {claim.status === 'pending' && (
              <>
                <button onClick={() => handleDecision(claim.id, 'approved')}>
                  Approve
                </button>
                <button onClick={() => handleDecision(claim.id, 'rejected')}>
                  Reject
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReceivedClaims;