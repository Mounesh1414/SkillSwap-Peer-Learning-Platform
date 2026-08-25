import { useEffect, useState } from 'react';

const apiBase = 'http://localhost:5000/api';

export default function MatchesPage() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch(`${apiBase}/matches`)
      .then((response) => response.json())
      .then((payload) => setMatches(payload.matches || []))
      .catch(() => setMatches([]));
  }, []);

  return (
    <main className="page container">
      <div className="page-header">
        <h1>Your matches</h1>
        <p>People with the strongest skill compatibility for you.</p>
      </div>

      <div className="user-list">
        {matches.map((match) => (
          <div key={match.id} className="user-item">
            <div className="user-meta">
              <h4>{match.name}</h4>
              <p>{match.profession}</p>
              <p>Can teach: {match.teaches.join(', ')}</p>
              <p>Wants to learn: {match.wants.join(', ')}</p>
            </div>
            <div className="chip">{match.match}%</div>
          </div>
        ))}
      </div>
    </main>
  );
}
