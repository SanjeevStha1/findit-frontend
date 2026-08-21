import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { submitClaim } from '../api';

function ClaimForm() {
  const { id } = useParams();
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      await submitClaim(id, answer);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.message);
    }
  }

  if (success) return <p>Claim submitted! The finder will review it.</p>;

  return (
    <div>
      <h1>Claim This Item</h1>
      <p>
        Describe details only the true owner would know (e.g., contents, brand,
        a scratch or mark, serial number) to help the finder verify it's yours.
      </p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={5}
          required
          placeholder="Describe identifying details..."
        />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Submit Claim</button>
      </form>
    </div>
  );
}

export default ClaimForm;